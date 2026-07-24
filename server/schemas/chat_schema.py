from pydantic import BaseModel


class ChatRequest(BaseModel):
    customer_id: int
    query: str


class ChatResponse(BaseModel):
    status: str
    message: str | None = None
    reply: str | None = None
    ticket_id: int | None = None
    category: str | None = None
    sentiment: str | None = None
    priority: str | None = None
    summary: str | None = None
    suggested_reply: str | None = None