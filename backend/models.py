from pydantic import BaseModel

class User(BaseModel):
    username: str
    firstName: str
    lastName: str
    email: str
    role: str
    status: str