from tavily import TavilyClient

import os

from dotenv import load_dotenv

from google import genai

from google.genai import types

from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel




load_dotenv()

tavily=TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))

def web_search(query:str)->str:
    """
    Search the internet for information.
    """
    results = tavily.search(
        query=query,
        max_results=5
    )
# retrieves up to five search results
    return str(results)


client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)



# Gemini read the function name, description, and parameters. It decides whether to call the function.

chat = client.chats.create(
        model="gemini-3.5-flash-lite",
        
    config=types.GenerateContentConfig(
            tools=[web_search]
        )
    )



app= FastAPI()



app.add_middleware(

    CORSMiddleware,

    allow_origins=["http://localhost:5173",
                  "http://127.0.0.1:5173"],

    allow_methods=["*"],

    allow_headers=["*"],

)

# def ask_agent(question: str):
#     response= chat.send_message(question)
#     return response.text






# while True:
#     question = input("\nYou: ")
#     if question.lower() == "exit":
#         break
#     answer = ask_agent(question)
#     print("\nAI Agent:", answer)


@app.get("/")
def root():
    return {"message": "Hello, World!"}

class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
def chat_with_agent(request: ChatRequest):
    response = chat.send_message(request.message)
    return {
        "response": response.text
    }


