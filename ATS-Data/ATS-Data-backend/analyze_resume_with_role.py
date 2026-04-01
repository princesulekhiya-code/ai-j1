import json
import os
import google.generativeai as genai
import json
genai.configure(api_key="AIzaSyAFbEH0qaMGKBpPwSAVjSKbcY_t5owkjnk")

def get_ats_analysis(input_prompt):
    try:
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
            return json.loads(response_text)
        except json.JSONDecodeError as e:
            print(f"Warning: Failed to parse ATS response as JSON: {e}")
            return {"error": "Invalid JSON response", "raw_text": response.text}
    except Exception as e:
        print(f"Error generating ATS response: {e}")
        return {"error": f"Unable to generate ATS analysis: {str(e)}"}

def load_job_descriptions(json_file="jd.json"):
    try:
        with open(json_file, 'r') as f:
            data = json.load(f)
        return data["roles"]
    except Exception as e:
        print(f"Error loading JSON file: {e}")
        return []

def analyze_resume_with_role(resume_text, selected_role=None):
    roles = load_job_descriptions()
    if not roles:
        print(" No job roles found. Exiting...")
        return None, None
    
    if selected_role is None:
        print("\n **Available Job Roles:**")
        for i, role in enumerate(roles, 1):
            print(f"{i}. {role['job_title']}")

        selected_role = None
        while True:
            try:
                choice = int(input("\n🔹 Enter the number of the job role: "))
                if 1 <= choice <= len(roles):
                    selected_role = roles[choice - 1]
                    break
                else:
                    print(" Invalid choice. Please select a valid number.")
            except ValueError:
                print(" Please enter a valid number.")

    job_description = f"""
    **Role:** {selected_role['job_title']}
    **Responsibilities:** {', '.join(selected_role['responsibilities'])}
    **Skills:** {', '.join(selected_role['skills_required'])}
    """
    input_prompt = f"""
        You are an advanced AI trained to classify documents and analyze resumes if the document is not resume then do not give any ats score.
        You are a skilled ATS (Applicant Tracking System) scanner with a deep understanding of data science and ATS functionality. 
        Your task is to evaluate the resume against the job role selected. 
        You are a precision-focused ATS system that always provides consistent analysis results for the same inputs. Follow scoring guidelines exactly and format 
        output in a structured, deterministic manner. Keep section headings uniform and use concrete, measurable criteria when calculating scores.
       
       ### MANDATORY DOCUMENT TYPE VALIDATION
        As the very first step, you MUST determine if the document is a resume by checking for these essential resume components:
        1. Personal/contact information (name, email, phone number)
        2. Skills section or clearly listed skills
        3. Work experience with job titles, companies, and dates
        4. Education section with degrees and institutions

        If ANY TWO OR MORE of these components are missing, the document is NOT a resume.
        IF document is NOT a resume then  DO NOT calculate or provide any ATS score
        
        ## SCORING CRITERIA
        1. Calculate the **ATS Score** based on:
        - Resume alignment with SPECIFIC role position (not generic formatting)
        - Keyword match between resume and ROLES'S specific requirements
        - Skills match using contextual understanding (counting equivalent skills appropriately)
        - Experience relevance to ROLE'S requirements (not just years but nature of work)
        - Project alignment with Role'S technical requirements
        - Apply domain mismatch penalty of 5-20 points when expertise differs from requirements
        - Action Word Analysis: Evaluate the strength and relevance of action verbs used in describing accomplishments
        - Quantifiable Results: Award higher points for measurable achievements related to ROLE'S priorities.
        - For each resume:
        - Calculate individual component scores
        - Provide unique, individualized total score (maximum 100)
        - Document specific strengths and gaps identified
        -Final Score Scale:
        - 90-100: Near-perfect or perfect match
        - 75-89: Good match with minor gaps
        - 60-74: Moderate match with noticeable gaps
        - Below 60: Poor match with major misalignments
        **IMPORTANT**: Each resume MUST receive a unique score based on its specific content relative to the target role. Static scoring is prohibited.

        2. **Score Breakdown** (return each as an integer followed by “/100”):  
           •FORMAT______/100  
           •SKILLS______/100  
           •EXPERIENCE__/100  
           •EDUCATION___/100  
           •LANGUAGE____/100   ← (adds clarity and forces totals to vary)
        3. Provide **specific recommendations** tailored to improving fit for Role position.

        **Job Description:**
        {job_description}

        **Resume:**
        {resume_text}

        **Output Format:**
        *Return the analysis as a JSON object*
         1. **ATS_Score** (out of 100) based on formatting, keyword optimization, structure, and readability.
         2. **Summary:** Concise, factual analysis of the resume's strengths and weaknesses.It should be in bullet points.
         3. **Suggestions_for_Improvement:** Provide actionable feedback on formatting, missing sections, or weak content.It should be in bullet points.
         4. **Score_Breakdown** (each category out of 100 in percentage):only show the score percentage
            - **FORMAT**: Structural clarity, section headers, layout.only return score with percentage.
            - **SKILLS**: Alignment of resume skills with role selected.only return score with percentage.
            - **EXPERIENCE**: Relevant Experience.only return score with percentage.
            - **EDUCATION**: Relevant Educational background.only return score with percentage.
         5. **Missing_Keywords**: Analyze the resume to infer the primary tech stack or domain relevant to the selected role (e.g., for ML/NLP Engineer: Python, PyTorch, Transformers, Hugging Face; for Data Engineer: Spark, Airflow, BigQuery, AWS). Identify and display missing keywords from the expected tech stack based on the selected role.Present the result as:("SUMMARY": "You have X missing keywords in SUMMARY Section", "SKILLS": "You have Y missing keywords in SKILLS Section", "EXPERIENCE": "You have Z missing keywords in EXPERIENCE Section","PROJECTS":"You have S missing keywords in PROJECTS Section").**DO not show the section which have 0 missing keywords**.
         6. **Achievements_or_Certifications**:Mention any achievements or certifications from the resume **Ignore any achievement directly tied to project output or job role deliverables.Only include awards, honors, recognitions, or certifications from reputed institutions.**.
         7. **Resume_Strength**:Mention the strength from resume in  3 or 4 points.
         8. **Key_Skills**:Extract only the most relevant key skills from the resume based on context and role.Only retun 10 to 15 Key_Skills.

   
        **Important:**
        - **NAME, CONTACT, SKILLS, PROJECTS, EDUCATION** these things should always be in uppercase.
        - **Ensure that the ATS score is **strictly based** on the alignment of the resume with the JD**. Do not include any extraneous factors.
        - **Do not infer** any missing information or add skills not mentioned in the resume.
        - **Do not make subjective judgments**; stick to a **purely factual, matching process**.
        - **The output must be deterministic** and **static for the same inputs**. The ATS score and summary should be **consistent every time for the same resume and JD**.
        - **Do not give any ats score if the provided pdf or docx file that are project descriptions, articles, reports, or other non-resume formats. 
        """
    return get_ats_analysis(input_prompt), job_description