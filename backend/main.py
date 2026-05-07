from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from bson import ObjectId
from db import (
    users_collection,
    cases_collection,
    directives_collection,
)
from ai_extractor import extract_directives
from auth import hash_password, verify_password
import uuid
import datetime
from fastapi import HTTPException, Body
import fitz
import os
from pdf_utils import extract_text_from_pdf

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/create-user")
def create_user(data: dict = Body(...)):

    password = str(data["password"])[:72]

    user = {
        "name": data["name"],
        "email": data["email"],
        "password": hash_password(password),
        "role": data["role"],
    }

    users_collection.insert_one(user)

    return {
        "message": "User created"
    }

@app.post("/login")
def login(data: dict = Body(...)):

    user = users_collection.find_one({
        "email": data["email"]
    })

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    password = str(data["password"])[:72]

    if not verify_password(password, user["password"]):
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
    }

@app.get("/users")
def get_users():

    users = list(users_collection.find())

    result = []

    for u in users:

        result.append({
            "id": str(u["_id"]),
            "name": u["name"],
            "email": u["email"],
            "role": u["role"],
        })

    return result

@app.post("/upload")
async def upload_file(
    user_id: str = Form(...),
    file: UploadFile = File(...)
):

    try:

        upload_folder = "uploads"

        os.makedirs(
            upload_folder,
            exist_ok=True
        )

        file_path = os.path.join(
            upload_folder,
            file.filename
        )

        # SAVE FILE

        with open(file_path, "wb") as f:
            f.write(await file.read())


        text = extract_text_from_pdf(
            file_path
        )

        # GEMINI EXTRACTION

        directives = extract_directives(
            text
        )

        # SAVE CASE

        case_data = {
            "file_name": file.filename,
            "user_id": user_id,
            "text": text,
            "directive_count": len(directives),
        }

        case_result = cases_collection.insert_one(
            case_data
        )

        case_id = str(
            case_result.inserted_id
        )

        inserted_directives = []

        for d in directives:

            directive_data = {

                "case_id": case_id,

                "user_id": user_id,

                "action":
                    d.get("action", ""),

                "deadline":
                    d.get("deadline", ""),

                "responsible_party":
                    d.get(
                        "responsible_party",
                        ""
                    ),

                "confidence":
                    d.get(
                        "confidence",
                        0
                    ),

                "source_text":
                    d.get(
                        "source_text",
                        ""
                    ),

                "status": "pending",
            }

            result = directives_collection.insert_one(
                directive_data
            )

            inserted_directives.append({

                "id": str(result.inserted_id),

                "case_id": case_id,

                "user_id": user_id,

                "action": directive_data["action"],

                "deadline": directive_data["deadline"],

                "responsible_party":
                    directive_data[
                        "responsible_party"
                    ],

                "confidence":
                    directive_data[
                        "confidence"
                    ],

                "source_text":
                    directive_data[
                        "source_text"
                    ],

                "status":
                    directive_data[
                        "status"
                    ],
            })
        return {

            "message":
                "Processed successfully",

            "case_id":
                case_id,

            "directives":
                inserted_directives,
        }

    except Exception as e:

        print(e)

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

@app.get("/cases")
def get_cases():
    cases = list(cases_collection.find({}, {"_id": 0}))
    for case in cases:
        directives = list(
            directives_collection.find(
                {"case_id": case["case_id"]}
            )
        )
        for d in directives:
            d["id"] = str(d["_id"])
            del d["_id"]
        case["directives"] = directives
    return cases

@app.post("/update-directive")
def update_directive(data: dict):
    directives_collection.update_one(
        {"_id": ObjectId(data["id"])},
        {"$set": {"status": data["status"]}},
    )
    return {"message": "Updated"}

@app.get("/directives")
def get_all_directives():

    directives = list(directives_collection.find())

    result = []

    for d in directives:

        user = users_collection.find_one({
            "_id": ObjectId(d["user_id"])
        })

        result.append({

            "id": str(d["_id"]),

            "action": d.get("action", ""),

            "deadline": d.get("deadline", ""),

            "responsible_party": d.get(
                "responsible_party",
                ""
            ),

            "status": d.get("status", "pending"),

            "userName": user["name"]
            if user else "Unknown",
        })

    return result

@app.get("/user-directives/{user_id}")
def get_user_directives(user_id: str):

    directives = list(
        directives_collection.find({
            "user_id": user_id
        })
    )

    result = []

    for d in directives:

        result.append({

            "id": str(d["_id"]),

            "action": d.get("action", ""),

            "deadline": d.get("deadline", ""),

            "responsible_party": d.get(
                "responsible_party",
                ""
            ),

            "status": d.get("status", "pending"),
        })

    return result

@app.put("/directive/{directive_id}")
def update_directive(
    directive_id: str,
    data: dict = Body(...)
):

    directives_collection.update_one(
        {
            "_id": ObjectId(directive_id)
        },
        {
            "$set": {
                "status": data["status"]
            }
        }
    )

    return {
        "message": "Directive updated"
    }
