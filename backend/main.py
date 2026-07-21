from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from bson import ObjectId

from database import users_collection
from models import User

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def user_helper(user):
    return {
        "id": str(user["_id"]),
        "username": user["username"],
        "firstName": user["firstName"],
        "lastName": user["lastName"],
        "email": user["email"],
        "role": user["role"],
        "status": user["status"],
    }


@app.get("/users")
def get_users():
    users = []
    for user in users_collection.find():
        users.append(user_helper(user))
    return users


@app.post("/users")
def add_user(user: User):
    result = users_collection.insert_one(user.dict())
    new_user = users_collection.find_one({"_id": result.inserted_id})
    return user_helper(new_user)


@app.put("/users/{id}")
def update_user(id: str, user: User):
    users_collection.update_one(
        {"_id": ObjectId(id)},
        {"$set": user.dict()}
    )
    updated_user = users_collection.find_one({"_id": ObjectId(id)})
    return user_helper(updated_user)


@app.delete("/users/{id}")
def delete_user(id: str):
    users_collection.delete_one({"_id": ObjectId(id)})
    return {"message": "User Deleted Successfully"}