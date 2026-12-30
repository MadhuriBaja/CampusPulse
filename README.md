# CampusPulse

**Smart Campus Issue Reporting and Management System**

CampusPulse is a web-based campus issue reporting and management platform designed to help students report problems, search existing issues, and track their progress.

The application provides a centralized platform for reporting common campus problems such as water leakage, electrical issues, broken classroom equipment, Wi-Fi connectivity problems, cleanliness concerns, and safety-related issues.

The project combines modern frontend and backend technologies, including GraphQL, Redis, Elasticsearch, and Apache Kafka, to demonstrate efficient data retrieval, caching, searching, and event messaging.

---

## 🚀 Live Demo

**Production Application**

https://campus-pulse-nu-two.vercel.app/

**GitHub Repository**

https://github.com/MadhuriBaja/CampusPulse

---

## 🎥 Project Demo Video

This video demonstrates the CampusPulse application, its dashboard, issue reporting workflow, issue searching functionality, and the four backend technologies used in the project.

**Watch the CampusPulse Demo:**

https://youtu.be/ZoGbsHPAy2I

---

## 📌 Problem

In colleges and universities, students frequently face different campus-related problems, such as:

- Broken classroom equipment
- Water leakage and plumbing problems
- Electrical issues
- Poor Wi-Fi connectivity
- Cleanliness and maintenance problems
- Safety and security concerns

In many cases, reporting these problems and tracking their progress can be difficult because information is distributed across different departments and communication channels.

Students may not know where to report an issue or whether it has already been reported.

CampusPulse aims to simplify this process by providing a centralized platform where students can report, search, and track campus issues.

---

## 💡 Solution

CampusPulse provides a centralized issue management platform where students can:

- Report new campus issues.
- Select an issue category and urgency level.
- Provide descriptions and optional photos.
- Submit anonymous reports.
- Search and explore reported issues.
- View issue status and priority.
- Upvote issues that affect them.
- View campus issue statistics through a dashboard.

The application uses:

- Next.js for the frontend.
- FastAPI for the backend.
- Strawberry GraphQL for API communication.
- PostgreSQL for persistent relational storage.
- Redis for caching.
- Elasticsearch for searching.
- Apache Kafka for event messaging.
- Vercel for frontend deployment.
- Render for backend deployment.

---

## ✨ Features

### 1. Interactive Dashboard

The dashboard provides an overview of campus issues.

It displays:

- Open issues
- Issues in progress
- Resolved issues
- Average resolution time

**Campus Pulse**

Displays active issues across different campus buildings, helping users understand which locations have reported problems.

**Live Activity**

Displays recent campus issue reports and their updates.

**Most Reported Issues**

Highlights frequently reported problems along with their ticket IDs, priority, category, location, and upvotes.

**Issues by Category**

Displays the distribution of campus issues across different categories.

### 2. Report a Campus Issue

Students can submit new problems using a simple reporting form.

Users can provide:

- Issue category
- Issue description
- Urgency level
- Optional photo attachment

Supported issue categories include:

- Electrical
- Plumbing & Water
- IT & Network
- Furniture
- Cleanliness
- Safety & Security
- Infrastructure
- Other

**Priority Levels**

- Low – Minor inconvenience
- Medium – Affects daily use
- High – Blocks classes or work
- Critical – Safety risk

### 3. Anonymous Reporting

Students can choose to report an issue anonymously.

This option hides their name from other students while allowing administrators to contact them when necessary.

### 4. Campus Issues

The Campus Issues page displays reported problems across the campus.

Each issue includes:

- Unique ticket ID
- Issue title
- Description
- Category
- Priority
- Building location
- Current status
- Upvote count
- Reported time

### 5. Search and Filtering

Users can search for campus problems using:

- Issue title
- Description
- Ticket ID
- Room details

Elasticsearch supports keyword-based searching through indexed issue information in the backend.

### 6. Issue Tracking

Issues can have different statuses:

- Open
- In Progress
- Resolved
- Closed

This helps users understand the current progress of reported campus problems.

### 7. Upvoting

Students can upvote issues that affect them.

This helps highlight commonly reported problems and indicates which issues need more attention.

---

## 🏗️ Architecture

CampusPulse uses a frontend and backend architecture with four supporting technologies.

```text
                    ┌──────────────────────┐
                    │       STUDENT        │
                    │  Report Campus Issue │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │      Next.js         │
                    │    Frontend UI       │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │      FastAPI         │
                    │   Backend Server     │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │   Strawberry         │
                    │     GraphQL          │
                    └──────────┬───────────┘
                               │
             ┌─────────────────┼─────────────────┐
             │                 │                 │
             ▼                 ▼                 ▼
      ┌────────────┐    ┌──────────────┐   ┌──────────────┐
      │ PostgreSQL │    │    Redis     │   │Elasticsearch │
      │  Database  │    │   Caching    │   │   Searching  │
      └────────────┘    └──────────────┘   └──────────────┘
                              
                               │
                               ▼
                       ┌──────────────┐
                       │ Apache Kafka │
                       │Event Messaging│
                       └──────────────┘
```

### Architecture Components

**Next.js**

Provides the user interface and frontend application.

**FastAPI**

Handles backend requests and application logic.

**Strawberry GraphQL**

Provides GraphQL queries and mutations for retrieving and creating campus issues.

**PostgreSQL**

Stores application data in relational database tables.

**Redis**

Caches frequently requested issue-list data.

**Elasticsearch**

Indexes issue information and supports keyword-based searching.

**Apache Kafka**

Handles event messaging when new issues are created.

---

## 🗄️ PostgreSQL Database

PostgreSQL is used as the relational database for CampusPulse.

It stores application information, including users, campus issues, comments, upvotes, and issue status history.

### Database Tables

**1. users**

Stores user information.

**2. issues**

Stores campus issue reports.

Important fields include:

- id
- title
- description
- category
- building
- location
- priority
- status
- reporter_id
- assigned_to
- created_at
- updated_at

**3. comments**

Stores comments associated with campus issues.

**4. upvotes**

Stores upvote records associated with issues.

**5. issue_status_history**

Maintains the history of issue status changes.

### Database Relationship

```text
              users
                │
                ▼
              issues
                │
       ┌────────┼───────────┐
       │        │           │
       ▼        ▼           ▼
   comments  upvotes  issue_status_history
```

---

## 🔄 How the Backend Workflow Works

CampusPulse uses the four backend technologies for different operations.

### 1. GraphQL Workflow

GraphQL handles communication with the backend.

```text
User Request
     ↓
FastAPI Backend
     ↓
Strawberry GraphQL
     ↓
PostgreSQL
     ↓
Issue Information Returned
```

The GraphQL API supports operations such as retrieving issues, searching issues, and creating new issues.

### 2. Redis Caching Workflow

Redis stores frequently requested issue-list data temporarily.

```text
User Requests Issues
        ↓
   Redis Cache
        ↓
   Cache Available?
      /       \
    Yes        No
     ↓          ↓
Return Data  PostgreSQL
                ↓
           Store in Redis
                ↓
           Return Data
```

The issue-list cache uses a 60-second expiration period.

### 3. Elasticsearch Search Workflow

Elasticsearch indexes campus issue information.

```text
Campus Issue
      ↓
Elasticsearch Index
      ↓
User Search Keyword
      ↓
Search Matching Information
      ↓
Display Matching Issues
```

The application supports searching issue titles and descriptions using keywords.

### 4. Apache Kafka Event Workflow

Kafka handles issue-created events.

```text
New Issue Created
        ↓
   FastAPI Backend
        ↓
  Kafka Producer
        ↓
  Kafka Topic
        ↓
  Kafka Consumer
        ↓
 Receive Issue Event
```

The backend publishes an event containing information about the newly created issue.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend application |
| React | User interface |
| TypeScript | Frontend development |
| Tailwind CSS | Styling |
| Python | Backend development |
| FastAPI | Backend framework |
| Strawberry GraphQL | GraphQL API |
| PostgreSQL | Relational database |
| Redis | Caching |
| Elasticsearch | Search functionality |
| Apache Kafka | Event messaging |
| Docker | Running backend services locally |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| GitHub | Source code management |

---

## 📂 Project Structure

```text
CampusPulse/
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── issues/
│   │   ├── report/
│   │   └── admin/
│   │
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   │   ├── api/
│   │   └── graphql/
│   │
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── database.py
│   │   ├── elasticsearch_client.py
│   │   ├── kafka_producer.py
│   │   ├── main.py
│   │   ├── models.py
│   │   └── redis_client.py
│   │
│   └── requirements.txt
│
├── infrastructure/
│
├── docs/
│
├── .gitignore
└── README.md
```

---

## 🔌 GraphQL API

The backend exposes the GraphQL endpoint at:

```text
http://127.0.0.1:8000/graphql
```

### Supported Operations

**Query: hello**

Checks whether the GraphQL API is responding.

```graphql
query {
  hello
}
```

**Query: issues**

Retrieves campus issue information.

```graphql
query {
  issues {
    id
    title
  }
}
```

**Query: searchIssues**

Searches campus issues using a keyword.

```graphql
query {
  searchIssues(searchText: "Water Leakage") {
    id
    title
  }
}
```

**Mutation: createIssue**

Creates a new campus issue through the GraphQL API. The mutation accepts the issue details through its defined arguments.

---

## 💻 Getting Started

### Prerequisites

Make sure you have installed:

- Python 3.12
- Node.js
- npm
- PostgreSQL
- Docker Desktop
- Git

### Clone the Repository

```bash
git clone https://github.com/MadhuriBaja/CampusPulse.git
```

Move into the project directory:

```bash
cd CampusPulse
```

### Backend Setup

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install backend dependencies:

```bash
pip install -r backend/requirements.txt
```

### Environment Variables

Create a `.env` file in the project root.

Add the following configuration using your own local PostgreSQL credentials:

```env
DATABASE_URL=postgresql+psycopg2://campuspulse_user:your_password@127.0.0.1:5432/campuspulse

KAFKA_BOOTSTRAP_SERVERS=127.0.0.1:9092
```

Make sure PostgreSQL is running and the required database tables are available.

Redis and Elasticsearch use their local Docker service addresses in the current backend configuration.

Never commit database passwords or other secret keys to GitHub.

### Start the Backend

Run:

```bash
python -m uvicorn app.main:app --reload --app-dir backend
```

Open the GraphQL interface:

```text
http://127.0.0.1:8000/graphql
```

### Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🐳 Running Supporting Technologies

CampusPulse uses Docker containers for local Redis, Elasticsearch, and Kafka demonstrations.

### Redis

Run the Redis container:

```bash
docker run -d --name campuspulse-redis -p 6379:6379 redis:7
```

Open Redis CLI:

```bash
docker exec -it campuspulse-redis redis-cli
```

Check the connection:

```redis
PING
```

### Elasticsearch

Run Elasticsearch:

```bash
docker run -d --name campuspulse-elasticsearch -p 9200:9200 -e "discovery.type=single-node" -e "xpack.security.enabled=false" -e "ES_JAVA_OPTS=-Xms512m -Xmx512m" docker.elastic.co/elasticsearch/elasticsearch:8.17.0
```

Verify the service:

```text
http://localhost:9200
```

Check the CampusPulse issue index:

```text
http://localhost:9200/_cat/indices?v
```

### Apache Kafka

CampusPulse uses a local single-node Apache Kafka broker for event messaging demonstrations.

The Kafka broker is configured with:

```text
Bootstrap Server: localhost:9092
Topic: campuspulse-events
```

A Kafka consumer can read issue-created events from the topic.

---

## 🚀 Deployment

### Frontend Deployment

The Next.js frontend is deployed using Vercel.

**Production Application:**

https://campus-pulse-nu-two.vercel.app/

### Backend Deployment

The FastAPI backend is deployed using Render.

**Backend Service:**

https://campuspulse-backend-img4.onrender.com/

GraphQL endpoint:

https://campuspulse-backend-img4.onrender.com/graphql

The backend uses PostgreSQL configuration supplied through environment variables.

**Development Note:** The current deployed frontend uses demo/mock data. The local backend demonstrations of GraphQL, Redis, Elasticsearch, and Kafka are shown separately. Full integration of the deployed frontend with the cloud backend and supporting services remains a future improvement.

---

## 🎥 Technology Demonstrations

The CampusPulse project demonstration includes the following:

**GraphQL Demonstration**

Shows Strawberry GraphQL queries retrieving issue records from PostgreSQL.

**Redis Demonstration**

Shows the Redis connection, cached issue-list data, and cache expiration.

**Elasticsearch Demonstration**

Shows the CampusPulse issue index and keyword-based issue searching.

**Apache Kafka Demonstration**

Shows the Kafka consumer receiving an issue-created event.

**Watch the complete demonstration:**

https://youtu.be/ZoGbsHPAy2I

---

## 🔐 Security and Configuration

- Environment variables are used for database configuration.
- Database credentials are not included in the source repository.
- The `.gitignore` file excludes local environment files and virtual environments.
- The deployed frontend uses public configuration values only where required.
- Database credentials and other sensitive values must remain server-side.

---

## 📚 What I Learned

Building CampusPulse helped me understand:

- Developing a frontend application using Next.js.
- Building backend APIs using Python FastAPI.
- Creating and querying GraphQL APIs using Strawberry.
- Designing relational database tables using PostgreSQL.
- Implementing caching using Redis.
- Indexing and searching data using Elasticsearch.
- Publishing and consuming events using Apache Kafka.
- Running backend services using Docker.
- Connecting frontend and backend components.
- Deploying applications using Vercel and Render.
- Managing source code using Git and GitHub.

---

## 🔮 Future Improvements

Possible future improvements include:

- Complete integration of the deployed frontend with the cloud backend.
- Student authentication and role-based access.
- Real-time issue status updates.
- Admin dashboard for maintenance teams.
- Assignment of issues to relevant departments.
- Push notifications for issue updates.
- Advanced issue analytics and reporting.
- Cloud deployment of Redis, Elasticsearch, and Kafka.
- Improved search and filtering capabilities.

---

## 🔗 Project Links

**Live Demo**

https://campus-pulse-nu-two.vercel.app/

**GitHub Repository**

https://github.com/MadhuriBaja/CampusPulse

**Project Demonstration Video**

https://youtu.be/ZoGbsHPAy2I

---

## 👩‍💻 Author

**Madhuri Baja**

B.Tech Computer Science and Engineering Student

**GitHub:**

https://github.com/MadhuriBaja

---

⭐ If you find this project interesting, feel free to explore the repository and try the live demonstration.

