from fastapi import HTTPException
from PyPDF2 import PdfReader
from docx import Document
import os
import google.generativeai as genai

from analyze_resume_only import analyze_resume_only
from analyze_resume_with_role import analyze_resume_with_role, load_job_descriptions
from analyze_resume_with_jd import analyze_resume_with_jd
from corrected_resume import generate_improved_resume

genai.configure(api_key="AIzaSyAFbEH0qaMGKBpPwSAVjSKbcY_t5owkjnk")

def extract_text_pdf(pdf_path):
    try:
        text = ""
        with open(pdf_path, "rb") as f:
            reader = PdfReader(f)
            for page in reader.pages:
                text += page.extract_text() + "\n"
        return text.strip()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading PDF file: {str(e)}")

def extract_text_docx(docx_path):
    try:
        text = ""
        doc = Document(docx_path)
        for paragraph in doc.paragraphs:
            text += paragraph.text + "\n"
        return text.strip()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading DOCX file: {str(e)}")

def extract_text_from_file(file_path):
    if file_path.endswith('.pdf'):
        return extract_text_pdf(file_path)
    elif file_path.endswith('.docx'):
        return extract_text_docx(file_path)
    else:
        raise HTTPException(status_code=400, detail="Unsupported file type. Only PDF or DOCX files are accepted.")

def is_valid_resume(ats_result):
    not_resume_msg = "This document does not appear to be a resume. No ATS score will be generated."
    if isinstance(ats_result, dict):
        return not_resume_msg not in str(ats_result.values())
    return not_resume_msg not in str(ats_result)

def get_available_roles():
    try:
        roles = load_job_descriptions()
        return {"roles": [{"id": i, "title": role['job_title']} for i, role in enumerate(roles)]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error loading job roles: {str(e)}")

def process_resume_general(resume_text):
    ats_result = analyze_resume_only(resume_text)
    return ats_result

def process_resume_with_role(resume_text, role_id):
    roles = load_job_descriptions()
    if role_id < 0 or role_id >= len(roles):
        raise HTTPException(status_code=400, detail="Invalid role ID")
    
    selected_role = roles[role_id]
    result = analyze_resume_with_role(resume_text, selected_role)
    ats_result = result[0] if isinstance(result, tuple) else result
    
    return ats_result, selected_role['job_title']

def process_resume_with_jd(resume_text, job_description):
    result = analyze_resume_with_jd(resume_text, job_description)
    ats_result = result[0] if isinstance(result, tuple) else result
    return ats_result

def process_improve_resume(resume_text, ats_analysis, job_description):
    improved_resume = generate_improved_resume(resume_text, ats_analysis, job_description)
    return improved_resume