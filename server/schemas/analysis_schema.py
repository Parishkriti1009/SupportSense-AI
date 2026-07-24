from pydantic import BaseModel


class AnalysisResponse(BaseModel):

    category: str

    sentiment: str

    priority: str

    summary: str

    suggested_reply: str

    class Config:
        from_attributes = True