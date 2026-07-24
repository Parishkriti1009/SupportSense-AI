from sqlalchemy.orm import Session
from models.user import User
from schemas.user_schema import UserCreate, UserLogin
from utils.hashing import hash_password, verify_password
from utils.jwt import create_access_token


def register_user(user: UserCreate, db: Session):

    existing_user = db.query(User).filter(User.email == user.email).first()

    if existing_user:
        return {"error": "Email already registered"}

    new_user = User(
        name=user.name,
        email=user.email,
        password=hash_password(user.password),
        role=user.role
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User registered successfully"}


def login_user(user: UserLogin, db: Session):

    existing_user = db.query(User).filter(User.email == user.email).first()

    if not existing_user:
        return {"error": "Invalid email or password"}

    if not verify_password(user.password, existing_user.password):
        return {"error": "Invalid email or password"}

    token = create_access_token(
        {
            "sub": existing_user.email,
            "role": existing_user.role
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }