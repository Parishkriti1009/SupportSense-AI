from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime

from database.database import Base


class Ticket(Base):

    __tablename__ = "tickets"

    id = Column(Integer, primary_key=True, index=True)

    customer_id = Column(Integer, ForeignKey("users.id"))

    query = Column(String, nullable=False)

    status = Column(String, default="Open")

    created_at = Column(DateTime, default=datetime.utcnow)

    customer = relationship("User")

    analysis = relationship(
        "AIAnalysis",
        back_populates="ticket",
        uselist=False
    )

    replies = relationship(
        "Reply",
        back_populates="ticket"
    )