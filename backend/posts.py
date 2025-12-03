from datetime import datetime
from pymongo import MongoClient

import uuid
import validations

client = MongoClient("mongodb://mongo:27017/ongdb")
db = client["ongdb"]

POSTS = "posts"

REQUIRED_FIELDS = [
    "title",
    "body",
    "tags"
]

def insert(params):
    missing_fields = validations.validate_required_fields(params, REQUIRED_FIELDS)

    if missing_fields:
        return {
            "status": "invalid_params",
            "details": {
                "missing_fields": missing_fields
            }
        }

    post_id = str(uuid.uuid4())
    insertedAt = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    params["_id"] = post_id
    params["insertedAt"] = insertedAt
    params["updatedAt"] = insertedAt

    db[POSTS].insert_one(params)

    return db[POSTS].find_one({"_id": post_id})

def get(id):
    result = db[POSTS].find_one({"_id": id})

    if not result:
        return {
            "status": "not_found",
            "details": f"post with id {id} was not found"
        }
    else:
        return {
            "status": "ok",
            "data": result
        }

_list = list

def list(filter={}):
    query = {}

    if "title" in filter:
        query["title"] = {"$regex": filter["title"], "$options": "i"}
    if "tags" in filter:
        query["tags"] = {"$regex": filter["tags"], "$options": "i"}

    return _list(db[POSTS].find(query).sort("insertedAt", -1))

def update(params, id):
    has_invalid_fields = validations.validate_possible_fields(params, REQUIRED_FIELDS)

    if has_invalid_fields:
        return {
            "status": "invalid_params",
            "details": {
                "invald_fields_to_update": has_invalid_fields
            }
        }

    params["updatedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    result = db[POSTS].update_one({"_id": id}, {"$set": params})

    if result.matched_count == 0:
        return {
            "status": "not_found",
            "details": f"post with id {id} was not found"
        }
    elif result.modified_count == 0:
        return {
            "status": "ok",
            "details": "no changes were made to post"
        }
    else:
        return {
            "status": "ok",
            "details": "post updated successfully"
        }

def delete(id):
    result = db[POSTS].delete_one({"_id": id})

    if result.deleted_count > 0:
        return {
            "status": "ok",
            "details": f"post with id {id} successfully deleted"
        }
    else:
        return {
            "status": "not_found",
            "details": f"post with id {id} was not found"
        }
