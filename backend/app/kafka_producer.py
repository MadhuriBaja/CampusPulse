
import json
from kafka import KafkaProducer

producer = KafkaProducer(
    bootstrap_servers=["127.0.0.1:9092"],
    value_serializer=lambda value: json.dumps(value).encode("utf-8"),
    request_timeout_ms=10000
)


def publish_issue_created(issue):
    event = {
        "event": "issue_created",
        "issue_id": issue.id,
        "title": issue.title,
        "category": issue.category,
        "building": issue.building,
        "priority": issue.priority
    }

    future = producer.send(
        "campuspulse-events",
        value=event
    )

    future.get(timeout=10)
    print("Kafka event published:", event)
