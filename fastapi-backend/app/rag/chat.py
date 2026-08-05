from langchain_ollama import OllamaLLM
from app.config import OLLAMA_MODEL
from app.rag.retriever import get_retriever
from app.rag.prompt import prompt


llm = OllamaLLM(
    model=OLLAMA_MODEL
)


def ask_question(question):

    retriever = get_retriever()

    docs = retriever.invoke(question)


    context = "\n".join(
        doc.page_content
        for doc in docs
    )


    final_prompt = prompt.format(
        context=context,
        question=question
    )


    return llm.invoke(final_prompt)