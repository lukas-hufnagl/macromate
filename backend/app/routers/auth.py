"""
MacroMate – Auth Router
Endpoints für Registrierung und Login.
"""

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.auth import hash_password, verify_password, create_access_token, get_current_user
from app.limiter import limiter
from app.models.user import User
from app.models.household import Household
from app.schemas.user import (
    AccountDelete,
    PasswordChange,
    check_password_strength,
    TokenResponse,
    UserCreate,
    UserLogin,
    UserResponse,
)

router = APIRouter(prefix="/api/auth", tags=["Auth"])


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
def register(request: Request, data: UserCreate, db: Session = Depends(get_db)):
    """
    Neuen Benutzer registrieren.
    - Prüft ob Username/Email bereits existieren
    - Hasht das Passwort mit bcrypt
    - Erstellt JWT-Token für sofortigen Login
    """
    # Prüfe ob Username bereits vergeben
    if db.query(User).filter(User.username == data.username).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Dieser Benutzername ist leider schon vergeben. Probier einen anderen!",
        )

    # Prüfe ob Email bereits vergeben
    if db.query(User).filter(User.email == data.email).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Diese E-Mail-Adresse ist bereits registriert. Versuch dich einzuloggen!",
        )

    # User erstellen mit gehashtem Passwort
    user = User(
        username=data.username,
        email=data.email,
        password_hash=hash_password(data.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    # Sofort Token erstellen (User ist nach Registrierung eingeloggt)
    token = create_access_token(data={"sub": str(user.id)})

    return TokenResponse(
        access_token=token,
        user=UserResponse.model_validate(user),
    )


@router.post("/login", response_model=TokenResponse)
@limiter.limit("10/minute")
def login(request: Request, data: UserLogin, db: Session = Depends(get_db)):
    """
    Benutzer einloggen.
    - Validiert Username + Passwort
    - Gibt JWT-Token zurück
    """
    user = db.query(User).filter(User.username == data.username).first()

    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Ungültige Anmeldedaten",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = create_access_token(data={"sub": str(user.id)})

    return TokenResponse(
        access_token=token,
        user=UserResponse.model_validate(user),
    )


@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    """Gibt die Daten des aktuell eingeloggten Users zurück."""
    return current_user


@router.post("/change-password")
@limiter.limit("5/minute")
def change_password(
    request: Request,
    data: PasswordChange,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Passwort ändern (altes + neues Passwort erforderlich, gleiche Regeln wie bei der Registrierung)."""
    if not verify_password(data.old_password, current_user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Altes Passwort ist falsch",
        )

    try:
        check_password_strength(data.new_password)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

    current_user.password_hash = hash_password(data.new_password)
    db.commit()

    return {"message": "Passwort erfolgreich geändert"}


@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
@limiter.limit("5/minute")
def delete_account(
    request: Request,
    data: AccountDelete,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Eigenes Konto endgültig löschen (DSGVO Art. 17).
    Löscht Rezepte, Pläne, Favoriten und Abo-Daten des Users.
    Ein Haushalt ohne verbleibende Mitglieder wird mitgelöscht.
    """
    if not verify_password(data.password, current_user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Passwort ist falsch",
        )

    household_id = current_user.household_id
    db.delete(current_user)
    db.flush()

    if household_id is not None:
        remaining = db.query(User).filter(User.household_id == household_id).count()
        if remaining == 0:
            household = db.get(Household, household_id)
            if household:
                db.delete(household)

    db.commit()
