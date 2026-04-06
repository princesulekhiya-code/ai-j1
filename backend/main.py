from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
from fastapi.staticfiles import StaticFiles

import os
import tempfile
import shutil
from typing import Optional
import uvicorn
import uuid
import time

from config import (
    extract_text_from_file,
    is_valid_resume,
    get_available_roles,
    process_resume_general,
    process_resume_with_role,
    process_resume_with_jd,
    process_improve_resume,
    load_job_descriptions
)

app = FastAPI(title="ATS Resume Analyzer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"],  
)

# Mount the static folder to serve the index.html and other static files
app.mount("/static", StaticFiles(directory="static"), name="static")

analysis_cache = {}

# Function to clean old entries from the cache periodically
def cleanup_cache():
    current_time = time.time()
    expired_keys = []
    for key, data in analysis_cache.items():
        if current_time - data.get("timestamp", 0) > 1800:
            expired_keys.append(key)
    
    for key in expired_keys:
        del analysis_cache[key]

@app.get("/")
async def root():
    # Serve the index.html file from the static directory
    return FileResponse("static/index.html")

@app.get("/roles")
async def get_job_roles():
    return get_available_roles()

@app.post("/analyze/general")
async def analyze_resume_general(
    resume: UploadFile = File(...)
):
    temp_file_path = None
    try:
        cleanup_cache()
        
        with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(resume.filename)[1]) as temp_file:
            shutil.copyfileobj(resume.file, temp_file)
            temp_file_path = temp_file.name
        
        resume_text = extract_text_from_file(temp_file_path)
        
        ats_result = process_resume_general(resume_text)
        
        if isinstance(ats_result, dict) and "error" in ats_result:
            return JSONResponse(
                status_code=422,
                content={"error": ats_result["error"]}
            )
        
        if not is_valid_resume(ats_result):
            return JSONResponse(
                status_code=422,
                content={"error": "The uploaded document does not appear to be a resume."}
            )
        
        analysis_id = str(uuid.uuid4())
        
        # Store in cache
        analysis_cache[analysis_id] = {
            "resume_text": resume_text,
            "ats_result": ats_result,
            "job_description": None,
            "analysis_type": "general",
            "timestamp": time.time()
        }
        
        return {
            "analysis": ats_result, 
            "analysis_id": analysis_id,
            "can_improve": True,
            "improvement_link": f"/direct-improve/{analysis_id}"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing resume: {str(e)}")
    finally:
        if temp_file_path and os.path.exists(temp_file_path):
            os.unlink(temp_file_path)

@app.post("/analyze/with-role")
async def analyze_resume_with_job_role(
    resume: UploadFile = File(...),
    role_id: int = Form(...)
):
    temp_file_path = None
    try:
        cleanup_cache()
        
        with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(resume.filename)[1]) as temp_file:
            shutil.copyfileobj(resume.file, temp_file)
            temp_file_path = temp_file.name

        resume_text = extract_text_from_file(temp_file_path)
        
        ats_result, job_title = process_resume_with_role(resume_text, role_id)
        
        if isinstance(ats_result, dict) and "error" in ats_result:
            return JSONResponse(
                status_code=422,
                content={"error": ats_result["error"]}
            )
        
        if not is_valid_resume(ats_result):
            return JSONResponse(
                status_code=422,
                content={"error": "The uploaded document does not appear to be a resume."}
            )

        roles = load_job_descriptions()
        selected_role = roles[role_id]

        job_description = f"""
        **Role:** {selected_role['job_title']}
        **Responsibilities:** {', '.join(selected_role['responsibilities'])}
        **Skills:** {', '.join(selected_role['skills_required'])}
        """

        analysis_id = str(uuid.uuid4())
        
        analysis_cache[analysis_id] = {
            "resume_text": resume_text,
            "ats_result": ats_result,
            "job_description": job_description,
            "job_title": job_title,
            "analysis_type": "role",
            "timestamp": time.time()
        }

        return {
            "analysis": ats_result,
            "job_role": job_title,
            "analysis_id": analysis_id,
            "improvement_link": f"/direct-improve/{analysis_id}"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing resume: {str(e)}")
    finally:
        if temp_file_path and os.path.exists(temp_file_path):
            os.unlink(temp_file_path)

@app.post("/analyze/with-jd")
async def analyze_resume_with_job_description(
    resume: UploadFile = File(...),
    job_description: str = Form(...)
):
    temp_file_path = None
    try:

        cleanup_cache()
        
        with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(resume.filename)[1]) as temp_file:
            shutil.copyfileobj(resume.file, temp_file)
            temp_file_path = temp_file.name

        resume_text = extract_text_from_file(temp_file_path)

        ats_result = process_resume_with_jd(resume_text, job_description)
        
        if isinstance(ats_result, dict) and "error" in ats_result:
            return JSONResponse(
                status_code=422,
                content={"error": ats_result["error"]}
            )
        
        if not is_valid_resume(ats_result):
            return JSONResponse(
                status_code=422,
                content={"error": "The uploaded document does not appear to be a resume."}
            )

        analysis_id = str(uuid.uuid4())
        
        analysis_cache[analysis_id] = {
            "resume_text": resume_text,
            "ats_result": ats_result,
            "job_description": job_description,
            "analysis_type": "jd",
            "timestamp": time.time()
        }

        return {
            "analysis": ats_result,
            "analysis_id": analysis_id,
            "improvement_link": f"/direct-improve/{analysis_id}"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing resume: {str(e)}")
    finally:
        if temp_file_path and os.path.exists(temp_file_path):
            os.unlink(temp_file_path)

@app.get("/direct-improve/{analysis_id}")
async def direct_improve_resume(analysis_id: str):
    """
    Endpoint for directly improving a resume based on a previous analysis.
    """
    try:
        cleanup_cache()
        if analysis_id not in analysis_cache:
            return JSONResponse(
                status_code=404,
                content={"error": "Analysis not found. The analysis may have expired."}
            )
        stored_data = analysis_cache[analysis_id]
        resume_text = stored_data["resume_text"]
        ats_result = stored_data["ats_result"]
        job_description = stored_data["job_description"]
        
        improved_resume = process_improve_resume(resume_text, ats_result, job_description)
        
        return {"improved_resume": improved_resume}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error improving resume: {str(e)}")

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)