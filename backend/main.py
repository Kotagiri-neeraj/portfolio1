from fastapi import FastAPI, HTTPException, Depends, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List
import json
import os
import shutil
import uuid

app = FastAPI(title="Neeraj Portfolio API")

# File paths for persistent storage (absolute to backend directory)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECTS_FILE = os.path.join(BASE_DIR, "projects.json")
PROFILE_FILE = os.path.join(BASE_DIR, "profile.json")
CONTENT_FILE = os.path.join(BASE_DIR, "content.json")
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")

# Ensure upload directory exists
os.makedirs(UPLOAD_DIR, exist_ok=True)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount uploads directory for serving images
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# Ensure upload directory exists
os.makedirs(UPLOAD_DIR, exist_ok=True)


class Project(BaseModel):
    id: int
    title: str
    tagline: str | None = None
    description: str
    extra: str | None = None
    technologies: List[str]
    link: str | None = None
    imageUrl: str | None = None
    visible: bool = True


class ProjectCreate(BaseModel):
    title: str
    tagline: str | None = None
    description: str
    extra: str | None = None
    technologies: List[str]
    link: str | None = None
    imageUrl: str | None = None
    visible: bool = True


class Profile(BaseModel):
    name: str
    location: str
    email: str
    phone: str
    role: str
    about: str | None = None


class LoginPayload(BaseModel):
    password: str


ADMIN_PASSWORD = "admin123"  # for demo only – move to env variable in production
ADMIN_TOKEN = "neeraj-admin-token"

security = HTTPBearer()

# In-memory storage (synced with JSON files)
projects_store: list[Project] = []
next_project_id = 1
current_profile: Profile | None = None
content_store: dict = {}


def require_admin(credentials: HTTPAuthorizationCredentials = Depends(security)) -> None:
    if credentials.scheme.lower() != "bearer" or credentials.credentials != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Invalid admin token")


def load_projects():
    """Load projects from JSON file"""
    global projects_store, next_project_id
    if os.path.exists(PROJECTS_FILE):
        try:
            with open(PROJECTS_FILE, 'r') as f:
                data = json.load(f)
                projects_store = [Project(**p) for p in data.get("projects", [])]
                next_project_id = data.get("next_id", len(projects_store) + 1)
        except Exception as e:
            print(f"Error loading projects: {e}")
            projects_store = []
            next_project_id = 1


def save_projects():
    """Save projects to JSON file"""
    try:
        with open(PROJECTS_FILE, 'w') as f:
            json.dump({
                "projects": [p.model_dump() for p in projects_store],
                "next_id": next_project_id
            }, f, indent=2)
    except Exception as e:
        print(f"Error saving projects: {e}")


def load_profile():
    """Load profile from JSON file"""
    global current_profile
    if os.path.exists(PROFILE_FILE):
        try:
            with open(PROFILE_FILE, 'r') as f:
                data = json.load(f)
                current_profile = Profile(**data)
        except Exception as e:
            print(f"Error loading profile: {e}")
            current_profile = None

def load_content():
    """Load site content from JSON file"""
    global content_store
    if os.path.exists(CONTENT_FILE):
        try:
            with open(CONTENT_FILE, 'r') as f:
                content_store = json.load(f)
        except Exception as e:
            print(f"Error loading content: {e}")
            content_store = {}


def save_profile():
    """Save profile to JSON file"""
    if current_profile:
        try:
            with open(PROFILE_FILE, 'w') as f:
                json.dump(current_profile.model_dump(), f, indent=2)
        except Exception as e:
            print(f"Error saving profile: {e}")

def save_content():
    """Save site content to JSON file"""
    try:
        with open(CONTENT_FILE, 'w') as f:
            json.dump(content_store, f, indent=2)
    except Exception as e:
        print(f"Error saving content: {e}")


@app.on_event("startup")
async def startup_event():
    """Load data from files on startup"""
    load_projects()
    load_profile()
    load_content()


@app.get("/api/health")
async def health_check():
    return {"status": "ok", "service": "portfolio-backend"}


@app.get("/api/profile")
async def profile():
    if current_profile:
        return current_profile.model_dump()
    return {
        "name": "Neeraj Kotagiri",
        "location": "Hyderabad, India",
        "role": "Full Stack Developer | AI/ML Enthusiast",
        "email": "neerajkotagiri3284@gmail.com",
        "phone": "+91 9705225493",
        "about": None,
    }


@app.put("/api/profile", dependencies=[Depends(require_admin)])
async def update_profile(data: Profile):
    global current_profile
    current_profile = data
    save_profile()
    return current_profile


@app.post("/api/admin/login")
async def admin_login(payload: LoginPayload):
    if payload.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Invalid password")
    return {"token": ADMIN_TOKEN}


@app.get("/api/projects", response_model=list[Project])
async def list_projects() -> list[Project]:
    return projects_store


# generic site content (arbitrary JSON)
@app.get("/api/content")
async def get_content():
    return content_store


@app.put("/api/content", dependencies=[Depends(require_admin)])
async def update_content(data: dict):
    global content_store
    content_store = data
    save_content()
    return content_store


@app.post("/api/projects", response_model=Project, dependencies=[Depends(require_admin)])
async def create_project(data: ProjectCreate) -> Project:
    global next_project_id
    project = Project(id=next_project_id, **data.model_dump())
    projects_store.append(project)
    next_project_id += 1
    save_projects()
    return project


@app.put("/api/projects/{project_id}", response_model=Project, dependencies=[Depends(require_admin)])
async def update_project(project_id: int, data: ProjectCreate) -> Project:
    for idx, project in enumerate(projects_store):
        if project.id == project_id:
            updated = project.model_copy(update=data.model_dump())
            projects_store[idx] = updated
            save_projects()
            return updated
    raise HTTPException(status_code=404, detail="Project not found")


@app.delete("/api/projects/{project_id}", dependencies=[Depends(require_admin)])
async def delete_project(project_id: int):
    for idx, project in enumerate(projects_store):
        if project.id == project_id:
            projects_store.pop(idx)
            save_projects()
            return {"status": "deleted"}
    raise HTTPException(status_code=404, detail="Project not found")


@app.post("/api/upload-image", dependencies=[Depends(require_admin)])
async def upload_image(file: UploadFile = File(...)):
    # Validate file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    # Generate unique filename
    file_extension = os.path.splitext(file.filename)[1]
    unique_filename = f"{uuid.uuid4()}{file_extension}"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)

    # Save file
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")

    # Return the URL
    image_url = f"http://localhost:8000/uploads/{unique_filename}"
    return {"imageUrl": image_url}


# Run with: uvicorn main:app --reload --port 8000

