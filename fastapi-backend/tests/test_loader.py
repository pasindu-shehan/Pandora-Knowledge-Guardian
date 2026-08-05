# tests/test_loader.py
import sys
import os

# allow importing from app/ when running this script directly
sys.path.append(os.path.join(os.path.dirname(__file__), ".."))

from app.rag.loader import load_document

SAMPLE_DIR = os.path.join(os.path.dirname(__file__), "sample_files")

for filename in ["test.pdf", "test.txt", "test.docx"]:
    path = os.path.join(SAMPLE_DIR, filename)
    try:
        docs = load_document(path)
        print(f"{filename}: loaded {len(docs)} document(s)")
        print(docs[0].page_content[:100])
        print("---")
    except Exception as e:
        print(f"{filename}: FAILED — {e}")