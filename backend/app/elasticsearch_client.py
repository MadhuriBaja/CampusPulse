
from elasticsearch import Elasticsearch

es = Elasticsearch(
    "http://localhost:9200",
    request_timeout=10
)


def check_elasticsearch():
    try:
        return es.ping()
    except Exception:
        return False
