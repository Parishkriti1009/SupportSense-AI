from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship

from database.database import Base


class AIAnalysis(Base):

    __tablename__ = "ai_analysis"

    id = Column(Integer, primary_key=True, index=True)

    ticket_id = Column(Integer, ForeignKey("tickets.id"))

    category = Column(String)

    sentiment = Column(String)

    priority = Column(String)

    summary = Column(String)

    suggested_reply = Column(String)

    ticket = relationship(
        "Ticket",
        back_populates="analysis"
    )