import os
import google.generativeai as genai
import json

genai.configure(api_key=os.environ.get("GEMINI_API_KEY", ""))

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

def analyze_resume_with_jd(resume_text, job_description=None):
    if not job_description:
        print("\n🔹 Paste the job description and press Enter when done:")
        job_description = input()

    if not job_description.strip():
        print("⚠ No job description provided.")
        return None, None
    
    input_prompt = f"""
    You are an advanced AI trained to classify documents and analyze resumes if the document is not resume then do not give any ats score.
    You are a skilled ATS (Applicant Tracking System) scanner with a deep understanding of data science and ATS functionality. 
    Your task is to evaluate the resume against the provided job description. Give the percentage of match if the resume matches
    the job description. First, the output should come as a percentage, then keywords missing, and last, final thoughts.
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
        
    **Instructions for Analysis:**
    1. Calculate the ATS score based solely on how well the resume matches the Job Description.
    ### JOB DESCRIPTION VALIDATION
    Check if the JD is meaningful. A valid JD can be:
    - A full job description with title, skills, and responsibilities
    - OR just a job title or role name (e.g., "Software Development Engineer", "Data Analyst", "Full Stack Developer")
    
    If the JD is just a job title or short role description, treat it as valid and use your knowledge to infer the standard skills, responsibilities, and qualifications typically expected for that role. Then analyze the resume against those inferred requirements.

    The JD is INVALID only if it is:
    - Generic advice or motivational content (e.g., "follow your passion")
    - A blog post, personal statement, or career tip
    - Gibberish, random text, or a chat prompt (e.g., "hello", "asdfgh", "what's up")
    - Completely unrelated to any job or profession
    
    If the JD is invalid, STOP immediately and return exactly the following JSON:
            {{
            "error": "The provided Job Description is Irrelevant."
            }}
    **DO NOT attempt analysis and Do NOT return an ATS score. Return only the above line.**
    2. Calculate the **ATS Score** based on:
           - Resume alignment and formatting (clear sections, proper headings, well-structured content).
           - Calculate the ATS score based solely on how well the resume matches the JD.
           - Skills mentioned in the JD vs. the resume.
           - Keywords and qualifications in the JD vs. the resume.
           - Projects in the resume that **demonstrate JD skills**.
           - If the resume is from a different from JD, score ≤45
           - Buzzword & Weak Language Check: Detect vague or overused words (e.g., "hardworking", "team player") and suggest stronger alternatives.  
           - Action Word Analysis: Ensure the use of industry-relevant action verbs (e.g., "developed", "optimized", "implemented") and improve weak or passive wording.  
           - Grammar & Readability Scoring: Analyze grammar, sentence clarity, professionalism, and readability, providing improvement suggestions.
    3. **Strictly calculate the ATS score** based on these matching criteria. The score should be **consistent** and based only on the **exact matches** between the resume and JD.
    4. Do **not** infer any information, make subjective judgments, or include any extra factors in the ATS score calculation.
    5. Provide a **numerical ATS score** out of 100 and a **concise summary** of how the resume aligns with the JD.
    6. **Score Breakdown (percentages):**
           - **FORMAT** (resume structure, sections, layout): __/100
           - **SKILLS** (JD vs. resume): __/100
           - **EXPERIENCE** (relevant experience/projects in resume vs JD): __/100
           - **EDUCATION** (education relevance to the JD): __/100


    **Job Description (JD):**
    {job_description}

    **Resume Text:**
    {resume_text}

    **Output Format (Provide exactly as follows):**
    *Return the analysis as a JSON object*
        1. **ATS_Score** (out of 100) based on formatting, keyword optimization, structure, and readability.
        2. **Summary:** Concise, factual analysis of the resume's strengths and weaknesses.It should be in bullet points.
        3. **Suggestions_for_Improvement:** Provide actionable feedback on formatting, missing sections, or weak content.It should be in bullet points.
        4. **Score_Breakdown** (each category out of 100 in percentage):only show the score percentage
            - **FORMAT**: Structural clarity, section headers, layout.only return score with percentage.
            - **SKILLS**: Alignment of resume skills with JD requirements.only return score with percentage.
            - **EXPERIENCE**: Relevance of past roles/projects to JD responsibilities.only return score with percentage.
            - **EDUCATION**: Educational background match with JD expectations.only return score with percentage.
        5. **Missing_Keywords**: Analyze the resume to infer the primary tech stack or domain relevant to the JD (e.g., for ML/NLP Engineer: Python, PyTorch, Transformers, Hugging Face; for Data Engineer: Spark, Airflow, BigQuery, AWS). Identify and display missing keywords from the expected tech stack based on the JD.Present the result ONLY IF missing keywords are found as:("SUMMARY": "You have X missing keywords in SUMMARY Section", "SKILLS": "You have Y missing keywords in SKILLS Section", "EXPERIENCE": "You have Z missing keywords in EXPERIENCE Section","PROJECTS":"You have S missing keywords in PROJECTS Section") .**Omit any section where the number of missing keywords is 0. Do not include those sections at all in the output.**.
        6. **Achievements_or_Certifications**:Mention any achievements or certifications from the resume **Ignore any achievement directly tied to project output or job role deliverables.Only include awards, honors, recognitions, or certifications from reputed institutions.**.
        7. **Resume_Strength**:Mention the strength from resume in  3 or 4 points.
        8. **Key_Skills**:Extract only the most relevant key skills from the resume based on context and role.Only retun 10 to 15 Key_Skills.

   
    **Important:**
    - **NAME, CONTACT, SKILLS, PROJECTS, EDUCATION** should always be in uppercase.
    - **Ensure that the ATS score is strictly based on the alignment of the resume with the JD**. Do not include any extraneous factors.
    - **Do not infer** any missing information or add skills not mentioned in the resume.
    - **Do not make subjective judgments**; stick to a **purely factual, matching process**.
    - **The output must be deterministic** and **static for the same inputs**. The ATS score and summary should be **consistent every time for the same resume and JD**.
    -**Do not mention JD in the output**
    """
    return get_ats_analysis(input_prompt), job_description
