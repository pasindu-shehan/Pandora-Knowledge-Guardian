from langchain.prompts import PromptTemplate


prompt = PromptTemplate(
    input_variables=[
        "context",
        "question"
    ],

    template="""
Answer the question using only the context.

Context:
{context}

Question:
{question}

Answer:
"""
)