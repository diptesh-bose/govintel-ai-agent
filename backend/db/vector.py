import chromadb
from chromadb.config import Settings
import os

class GovIntelVectorDB:
    def __init__(self, persist_directory="./chroma_db"):
        self.client = chromadb.PersistentClient(path=persist_directory)
        self.collection = self.client.get_or_create_collection(name="govintel_policies")

    def add_documents(self, documents: list[str], metadatas: list[dict], ids: list[str]):
        """Adds documents to the vector database."""
        self.collection.add(
            documents=documents,
            metadatas=metadatas,
            ids=ids
        )

    def query_similar(self, query_text: str, n_results: int = 5):
        """Queries the vector database for similar documents."""
        results = self.collection.query(
            query_texts=[query_text],
            n_results=n_results
        )
        return results

# Singleton instance
vector_db = GovIntelVectorDB()
