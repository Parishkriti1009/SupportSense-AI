from services.gemini_service import (
    can_ai_answer,
    classify_ticket,
    analyze_sentiment,
    assign_priority,
    generate_summary,
    generate_suggested_reply,
)

from models.ticket import Ticket
from models.ai_analysis import AIAnalysis


def process_customer_query(customer_id, query, db):

    # Step 1: Decide whether AI can solve the issue
    decision = can_ai_answer(query)

    # Step 2: AI solves it directly
    if decision.strip().upper() == "YES":

        reply = generate_suggested_reply(query)

        return {
            "status": "resolved",
            "reply": reply
        }

    # Step 3: Escalate to human support
    else:

        # AI Analysis
        category = classify_ticket(query)
        sentiment = analyze_sentiment(query)
        priority = assign_priority(query)
        summary = generate_summary(query)
        suggested_reply = generate_suggested_reply(query)

        # Create Ticket
        ticket = Ticket(
            customer_id=customer_id,
            query=query,
            status="Open"
        )

        db.add(ticket)
        db.commit()
        db.refresh(ticket)

        # Save AI Analysis
        analysis = AIAnalysis(
            ticket_id=ticket.id,
            category=category,
            sentiment=sentiment,
            priority=priority,
            summary=summary,
            suggested_reply=suggested_reply
        )

        db.add(analysis)
        db.commit()

        return {
            "status": "escalated",
            "ticket_id": ticket.id,
            "message": "Your issue has been escalated to a human support agent.",
            "category": category,
            "sentiment": sentiment,
            "priority": priority,
            "summary": summary,
            "suggested_reply": suggested_reply
        }