from pydantic import BaseModel


class ReplyRequest(BaseModel):

    ticket_id: int

    sender: str

    message: str


class ReplyResponse(BaseModel):

    ticket_id: int

    sender: str

    message: str

    class Config:
        from_attributes = True