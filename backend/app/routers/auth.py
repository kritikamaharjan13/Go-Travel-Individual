from fastapi import Request, APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.security.limiter import limiter

from app.config import ADMIN_EMAIL
from app.security.admin_auth import admin_login
from app.security.password import verify_password
from app.security.jwt_handler import create_access_token
from app.database import get_db
from app.schemas.user_schema import UserLogin
from app.crud.user_crud import get_user_by_email

router = APIRouter(
    tags=["Authentication"]
)


# Login
@router.post("/login")
@limiter.limit("5/minute")
def login(
    request: Request,
    user: UserLogin,
    db: Session = Depends(get_db)
):
    # Admin login
    if ADMIN_EMAIL and user.email == ADMIN_EMAIL:
        return admin_login(
            user.email,
            user.password
        )

    # User Login
    db_user = get_user_by_email(
        db,
        user.email
    )

    try:
        if not db_user:
            raise HTTPException(
                status_code=404,
                detail="User not found."
            )

        if db_user.status == "Locked":
            raise HTTPException(
                status_code=403,
                detail="Your account has been locked by the administrator."
            )

        if db_user.status == "Inactive":
            raise HTTPException(
                status_code=403,
                detail="Please verify your email before logging in."
            )

        if not verify_password(
            user.password,
            db_user.password
        ):
            raise HTTPException(
                status_code=401,
                detail="Invalid password."
            )

        token = create_access_token(
            {
                "sub": db_user.email,
                "user_id": db_user.user_id,
                "role": "user"
            }
        )

        return {
            "message": "Login successful",
            "access_token": token,
            "token_type": "bearer",
            "user": {
                "id": db_user.user_id,
                "name": db_user.name,
                "email": db_user.email,
                "status": db_user.status,
                "role": "user"
            }
        }

    except HTTPException as e:
        raise e

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
