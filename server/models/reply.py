from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime

from database.database import Base


class Reply(Base):

    __tablename__ = "replies"

    id = Column(Integer, primary_key=True, index=True)

    ticket_id = Column(Integer, ForeignKey("tickets.id"))

    sender = Column(String)

    message = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)

    ticket = relationship(
        "Ticket",
        back_populates="replies"
    )