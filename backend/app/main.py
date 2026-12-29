
import json
import redis
import strawberry

from fastapi import FastAPI
from strawberry.fastapi import GraphQLRouter
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import User, Issue
from app.redis_client import redis_client
from app.elasticsearch_client import es
from app.kafka_producer import publish_issue_created


@strawberry.type
class UserType:
    id: int
    name: str
    email: str
    role: str


@strawberry.type
class IssueType:
    id: int
    title: str
    description: str
    category: str
    building: str
    location: str | None
    priority: str
    status: str


@strawberry.type
class Query:

    @strawberry.field
    def hello(self) -> str:
        return "Welcome to CampusPulse!"

    @strawberry.field
    def users(self) -> list[UserType]:
        db: Session = SessionLocal()

        try:
            return [
                UserType(
                    id=u.id,
                    name=u.name,
                    email=u.email,
                    role=u.role
                )
                for u in db.query(User).all()
            ]
        finally:
            db.close()

    @strawberry.field
    def issues(self) -> list[IssueType]:
        cache_key = "campuspulse:issues"

        # Check Redis cache first
        try:
            cached_data = redis_client.get(cache_key)

            if cached_data:
                return [
                    IssueType(**item)
                    for item in json.loads(cached_data)
                ]

        except redis.RedisError:
            pass

        # Fetch from PostgreSQL if cache is empty
        db: Session = SessionLocal()

        try:
            issues = db.query(Issue).all()

            result = [
                IssueType(
                    id=i.id,
                    title=i.title,
                    description=i.description,
                    category=i.category,
                    building=i.building,
                    location=i.location,
                    priority=i.priority,
                    status=i.status
                )
                for i in issues
            ]

            # Store results in Redis for 60 seconds
            try:
                redis_client.setex(
                    cache_key,
                    60,
                    json.dumps([
                        {
                            "id": i.id,
                            "title": i.title,
                            "description": i.description,
                            "category": i.category,
                            "building": i.building,
                            "location": i.location,
                            "priority": i.priority,
                            "status": i.status
                        }
                        for i in result
                    ])
                )

            except redis.RedisError:
                pass

            return result

        finally:
            db.close()

    # Search issues using Elasticsearch
    @strawberry.field
    def search_issues(
        self,
        search_text: str
    ) -> list[IssueType]:

        response = es.search(
            index="campuspulse-issues",
            query={
                "multi_match": {
                    "query": search_text,
                    "fields": ["title", "description"]
                }
            }
        )

        results = []

        for hit in response["hits"]["hits"]:
            item = hit["_source"]

            results.append(
                IssueType(
                    id=int(hit["_id"]),
                    title=item["title"],
                    description=item["description"],
                    category=item["category"],
                    building=item["building"],
                    location=item.get("location"),
                    priority=item["priority"],
                    status=item["status"]
                )
            )

        return results


@strawberry.type
class Mutation:

    @strawberry.mutation
    def create_issue(
        self,
        title: str,
        description: str,
        category: str,
        building: str,
        reporter_name: str,
        reporter_email: str,
        location: str | None = None,
        priority: str = "medium",
    ) -> IssueType:

        db: Session = SessionLocal()

        try:
            # Find existing reporter
            user = db.query(User).filter(
                User.email == reporter_email
            ).first()

            # Create reporter if not found
            if not user:
                user = User(
                    name=reporter_name,
                    email=reporter_email,
                    password_hash="demo-no-login",
                    role="student"
                )

                db.add(user)
                db.flush()

            # Create new issue in PostgreSQL
            issue = Issue(
                title=title,
                description=description,
                category=category,
                building=building,
                location=location,
                priority=priority,
                status="reported",
                reporter_id=user.id
            )

            db.add(issue)
            db.commit()
            db.refresh(issue)

            # Index issue in Elasticsearch
            es.index(
                index="campuspulse-issues",
                id=issue.id,
                document={
                    "title": issue.title,
                    "description": issue.description,
                    "category": issue.category,
                    "building": issue.building,
                    "location": issue.location,
                    "priority": issue.priority,
                    "status": issue.status
                }
            )

            # Publish issue-created event to Kafka
            publish_issue_created(issue)

            # Clear Redis cache
            try:
                redis_client.delete("campuspulse:issues")
            except redis.RedisError:
                pass

            return IssueType(
                id=issue.id,
                title=issue.title,
                description=issue.description,
                category=issue.category,
                building=issue.building,
                location=issue.location,
                priority=issue.priority,
                status=issue.status
            )

        except Exception:
            db.rollback()
            raise

        finally:
            db.close()


# Create GraphQL schema
schema = strawberry.Schema(
    query=Query,
    mutation=Mutation
)

graphql_app = GraphQLRouter(schema)


# Create FastAPI application
app = FastAPI(
    title="CampusPulse API",
    description="Smart Campus Issue Reporting and Management System",
    version="1.0.0"
)


# Configure frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(graphql_app, prefix="/graphql")


@app.get("/")
def root():
    return {
        "message": "Welcome to CampusPulse Backend",
        "graphql": "/graphql"
    }
