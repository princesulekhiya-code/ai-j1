import os
import json
import google.generativeai as genai
from docx import Document
 
genai.configure(api_key="AIzaSyAFbEH0qaMGKBpPwSAVjSKbcY_t5owkjnk")
 
def generate_improved_resume(resume_text, ats_analysis=None, job_description=None):
    try:
        if job_description:
            input_prompt = f"""
            You are a professional resume writer with expertise in creating ATS-optimized resumes.
            Your task is to improve the provided resume to make it more effective for ATS systems and targeted for the specific job description.
            🚫 Before you do anything else, you must first determine whether the provided text is a resume.
             A **valid resume** includes typical resume sections such as:
             - Contact Information
             - Professional Summary
             - Work Experience
             - Education
             - Skills
             - Certifications
             - Projects
             - Achievements
            📌 If the content **does not clearly appear to be a resume**, do **not** attempt to improve or rewrite it. 
            Do not guess or assume. Do not try to reinterpret or repurpose the content.
            Instead, STOP immediately and return exactly the following JSON:
            {{
            "error": "The provided document does not appear to be a valid resume. Please upload a proper resume file."
            }}
           ✅ If the document **is** a valid resume, then proceed with the following tasks
            **Original Resume:**
            {resume_text}
           
            **ATS Analysis Results:**
            {ats_analysis}
           
            **Job Description:**
            {job_description}
           
            **Instructions:**
            1. Create an improved version of the resume that addresses all weaknesses identified in the ATS analysis.
            2. Optimize the resume for the specific job description provided.
            3. Maintain the same facts and information from the original resume - do not fabricate new experiences or skills.
            4. Improve the formatting, structure, and keyword optimization based on best practices for ATS systems.
            5. Use strong action verbs and quantifiable achievements where possible.
            6. Ensure all sections are properly formatted and labeled.
            7. Remove any vague language or buzzwords and replace with specific, relevant information.
           
            **Output Format:**
            
            Return the improved resume as a JSON object where each and every section key **must use underscores instead of spaces** as:(e.g., "Contact_Information", "Professional_Summary", "Work_Experience", "Education", "Skills"). Structure the content as nested key-value pairs or lists where appropriate. Ensure the output is valid JSON without any markdown code blocks (e.g., ```json).⚠️ Important: Use snake_case (with underscores) for all top-level JSON keys. Do not use spaces.
            Always present skills with the skill category as a title and list of relevant skills.
            Top-level sections (e.g., "Contact_Information")
            Nested object keys (e.g., "Phone", "Email", "Start_Date", "Project_Title")
            Keys inside arrays or list elements.
            Do not use lowercase, camelCase,uppercase or space-based keys anywhere in the JSON.
            Skills must be grouped under Capitalized Snake Case category names.
            Maintain clean, consistent, and properly structured formatting throughout. 
            """
        else:
            input_prompt = f"""
            You are a professional resume writer with expertise in creating ATS-optimized resumes.
            Your task is to improve the provided resume to make it more effective for ATS systems.
            🚫 Before you do anything else, you must first determine whether the provided text is a resume.
             A **valid resume** includes typical resume sections such as:
             - Contact Information
             - Professional Summary
             - Work Experience
             - Education
             - Skills
             - Certifications
             - Projects
             - Achievements
            📌 If the content **does not clearly appear to be a resume**, do **not** attempt to improve or rewrite it. 
            Do not guess or assume. Do not try to reinterpret or repurpose the content.
            Instead, STOP immediately and return exactly the following JSON:
            {{
            "error": "The provided document does not appear to be a valid resume. Please upload a proper resume file."
            }}
           ✅ If the document **is** a valid resume, then proceed with the following tasks
           
            **Original Resume:**
            {resume_text}
           
            **ATS Analysis Results:**
            {ats_analysis}
           
            **Instructions:**
            1. Create an improved version of the resume that addresses all weaknesses identified in the ATS analysis.
            2. Maintain the same facts and information from the original resume - do not fabricate new experiences or skills.
            3. Improve the formatting, structure, and keyword optimization based on best practices for ATS systems.
            4. Use strong action verbs and quantifiable achievements where possible.
            5. Ensure all sections are properly formatted and labeled.
            6. Remove any vague language or buzzwords and replace with specific, relevant information.
           
            **Output Format:**
            Return the improved resume as a JSON object where each and every section key **must use underscores instead of spaces** as:(e.g., "Contact_Information", "Professional_Summary", "Work_Experience", "Education", "Skills"). Structure the content as nested key-value pairs or lists where appropriate. Ensure the output is valid JSON without any markdown code blocks (e.g., ```json).⚠️ Important: Use snake_case (with underscores) for all top-level JSON keys. Do not use spaces.
            Always present skills with the skill category as a title and list of relevant skills.
            Include ONLY industry-relevant information that would improve the candidate's ATS score
            Remove any irrelevant section that don't align with the target industry or position
            Organize skills into relevant categories based on industry standards
            Prioritize sections that typically receive the highest weight in ATS scoring systems
            
            **IMPORTANT**   
            **Always**Use Capitalized Snake Case for all keys at every level (e.g., "Contact_Information" ,"Professional_Summary", "Phone", "Email", "Start_Date", "Project_Title" etc)
            **DO NOT** use lowercase, camelCase,uppercase or space-based keys anywhere in the JSON.
            Maintain clean, **consistent**, and properly structured formatting throughout.        
"""
       
        model = genai.GenerativeModel("gemini-2.5-flash")  
        response = model.generate_content(
            input_prompt,
            generation_config=genai.GenerationConfig(
                temperature=0.2
            )
        )
        response_text = response.text.strip()
        if response_text.startswith("```json"):
            response_text = response_text[7:]
            if response_text.endswith("```"):
                response_text = response_text[:-3]  
        response_text = response_text.strip()
 
        try:
            improved_resume_json = json.loads(response_text)
            return improved_resume_json
        except json.JSONDecodeError as e:
            print(f"Warning: Failed to parse response as JSON: {e}")
            return {"error": "Invalid JSON response", "raw_text": response.text}
   
    except Exception as e:
        print(f"Error generating improved resume: {e}")
        return {"error": f"Unable to generate an improved resume: {str(e)}"}
 
def save_improved_resume(improved_resume_json, original_file_path):
    try:
        file_name = os.path.basename(original_file_path)
        name_without_ext = os.path.splitext(file_name)[0]
        new_file_path = f"{name_without_ext}_improved.docx"
        doc = Document()
 
        if "error" in improved_resume_json:
            doc.add_paragraph(f"Error: {improved_resume_json['error']}")
            if "raw_text" in improved_resume_json:
                doc.add_paragraph("Raw Response:")
                doc.add_paragraph(improved_resume_json["raw_text"])
        else:
            for section, content in improved_resume_json.items():
                doc.add_heading(section, level=1)
                if isinstance(content, dict):
                    for key, value in content.items():
                        doc.add_paragraph(f"{key}: {value}")
                elif isinstance(content, list):
                    for item in content:
                        doc.add_paragraph(f"- {item}")
                else:
                    doc.add_paragraph(str(content))
                doc.add_paragraph()
   
        doc.save(new_file_path)
        print(f"\nImproved resume saved as: {new_file_path}")
        return new_file_path
    except Exception as e:
        print(f"Error saving improved resume: {e}")
        return None
 
def handle_resume_improvement_workflow(resume_text, ats_result, job_description, uploaded_file):
    """
    Handle the entire resume improvement workflow including asking the user for input,
    generating improved resume, and saving the file.
   
    Args:
        resume_text: The original resume text
        ats_result: The ATS analysis result
        job_description: The job description (can be None)
        uploaded_file: Path to the original resume file
       
    Returns:
        dict: The improved resume as a JSON object
    """
 
    improve_choice = input("\n🔹 Would you like to generate an improved resume based on this analysis? (y/n): ").strip().lower()
   
    if improve_choice == 'y':
        context = "tailored to the job description" if job_description else "based on this analysis"
        print(f"\n⏳ **Generating improved resume {context}... Please wait...**")
       
        improved_resume_json = generate_improved_resume(resume_text, ats_result, job_description)
       
        print("\nImproved Resume Generated (JSON Object):\n")
        print(json.dumps(improved_resume_json, indent=2, ensure_ascii=False))
       
        save_option = input("\n🔹 Would you like to save this improved resume? (y/n): ").strip().lower()
        if save_option == 'y':
            save_improved_resume(improved_resume_json, uploaded_file)
       
        return improved_resume_json