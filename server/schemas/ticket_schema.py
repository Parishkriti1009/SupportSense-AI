from pydantic import BaseModel
from datetime import datetime


class TicketResponse(BaseModel):

    id: int

    customer_id: int

    query: str

    status: str

    created_at: datetime

    class Config:
        from_attributes = True