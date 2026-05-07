from pymongo import MongoClient
import os
from dotenv import load_dotenv
load_dotenv()
client = MongoClient(os.getenv("MONGO_URL"))
db = client["nyayapradata"]
users_collection = db["users"]
cases_collection = db["cases"]
directives_collection = db["directives"]
