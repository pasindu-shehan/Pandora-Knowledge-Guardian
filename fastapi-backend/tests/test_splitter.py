# tests/test_splitter.py
import sys
import os

sys.path.append(os.path.join(os.path.dirname(__file__), ".."))

from app.rag.loader import load_document
from app.rag.splitter import split_documents

SAMPLE_DIR = os.path.join(os.path.dirname(__file__), "sample_files")

for filename in ["test.pdf", "test.txt", "test.docx"]:
    path = os.path.join(SAMPLE_DIR, filename)
    try:
        docs = load_document(path)
        chunks = split_documents(docs)
        print(f"{filename}: {len(docs)} document(s) -> {len(chunks)} chunk(s)")
        print(f"  First chunk ({len(chunks[0].page_content)} chars):")
        print(f"  {chunks[0].page_content[:100]}")
        print(f"  Metadata: {chunks[0].metadata}")
        print("---")
    except Exception as e:
        print(f"{filename}: FAILED — {e}")