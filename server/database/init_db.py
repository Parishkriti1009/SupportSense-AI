from database.database import Base, engine

from models.user import User
from models.ticket import Ticket
from models.ai_analysis import AIAnalysis
from models.reply import Reply

Base.metadata.create_all(bind=engine)

print("Database initialized successfully!")