
import json
import os

from kafka import KafkaProducer


def publish_issue_created(issue):
    bootstrap_servers = os.getenv("KAFKA_BOOTSTRAP_SERVERS")

    # Kafka is optional when deploying without a cloud broker.
    if not bootstrap_servers:
        print("Kafka is not configured. Skipping event publication.")
        return

    event = {
        "event": "issue_created",
        "issue_id": issue.id,
        "title": issue.title,
        "category": issue.category,
        "building": issue.building,
        "priority": issue.priority,
    }

    producer = None

    try:
        producer = KafkaProducer(
            bootstrap_servers=bootstrap_servers.split(","),
            value_serializer=lambda value: json.dumps(value).encode("utf-8"),
            request_timeout_ms=10000,
            api_version_auto_timeout_ms=10000,
        )

        producer.send(
            "campuspulse-events",
            value=event,
        ).get(timeout=10)

        print("Kafka event published:", event)

    except Exception as error:
        print("Kafka event could not be published:", error)

    finally:
        if producer is not None:
            producer.close(timeout=5)
