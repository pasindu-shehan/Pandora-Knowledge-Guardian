from app.rag.vector_store import get_vector_store
from app.config import TOP_K


def get_retriever():

    db = get_vector_store()

    return db.as_retriever(
        search_kwargs={
            "k": TOP_K
        }
    )