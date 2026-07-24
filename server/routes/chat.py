from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from schemas.chat_schema import ChatRequest
from services.ticket_service import process_customer_query

router = APIRouter(
    prefix="/chat",
    tags=["Chat"]
)

@router.post("/")
def chat(
    request: ChatRequest,
    db: Session = Depends(get_db)
):

    return process_customer_query(
        customer_id=request.customer_id,
        query=request.query,
        db=db
    )