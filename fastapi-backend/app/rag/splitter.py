# app/rag/splitter.py

from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.schema import Document

from app.config import CHUNK_SIZE, CHUNK_OVERLAP


def split_documents(documents: list[Document]) -> list[Document]:
    """
    Splits a list of LangChain Document objects into smaller chunks.
    Preserves metadata (source, page, etc.) on each chunk.
    """
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=CHUNK_SIZE,
        chunk_overlap=CHUNK_OVERLAP,
        length_function=len,
    )

    chunks = splitter.split_documents(documents)
    return chunks