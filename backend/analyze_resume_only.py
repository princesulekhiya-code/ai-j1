import os
import google.generativeai as genai
import json



genai.configure(api_key=os.environ.get("GEMINI_API_KEY", ""))




def get_ats_analysis(input_prompt, retries=2):
    for attempt in range(retries + 1):
        try:
            model = genai.GenerativeModel("gemini-2.5-flash")  
            response = model.generate_content(
                input_prompt,
                generation_config=genai.GenerationConfig(
                    temperature=0.2
                )
            )




            response_text = response.text.strip()
            if not response_text:
                if attempt < retries:
                    import time
                    time.sleep(2)
                    continue
                return {"error": "AI service returned empty response. API quota may be exhausted. Please try again later."}

        
            
            if response_text.startswith("```json"):
                response_text = response_text[7:]
                if response_text.endswith("```"):
                    response_text = response_text[:-3]
            response_text = response_text.strip()





     
            try:
                return json.loads(response_text)
            except json.JSONDecodeError as e:
                print(f"Warning: Failed to parse ATS response as JSON: {e}")
                if attempt < retries:
                    import time
                    time.sleep(2)
                    continue
                return {"error": "AI returned invalid response. Please try again."}
        except Exception as e:
            error_str = str(e).lower()
            if "429" in error_str or "quota" in error_str or "rate" in error_str:
                return {"error": "API quota exceeded. Please wait a minute and try again."}
            print(f"Error generating ATS response: {e}")
            if attempt < retries:
                import time
                time.sleep(2)
                continue
            return {"error": f"Unable to generate ATS analysis: {str(e)}"}




 

def analyze_resume_only(resume_text):
    input_prompt = f"""
       You are an advanced AI trained to classify documents and analyze resumes with strict scoring criteria. If the document is not a resume then do not give any ATS score.
       You are a precision-focused ATS system that always provides consistent analysis results for the same inputs. Follow scoring guidelines exactly and format 
       output in a structured, deterministic manner. Keep section headings uniform and use concrete, measurable criteria when calculating scores.

        **Resume Detection**
        - You are an expert resume analyzer with extensive knowledge of what resumes look like
        - A resume **typically includes** sections like **Experience, Education, Skills, Certifications, and Projects**.
        - If the document contains **at least three of these sections**, it is a **resume**.
        - If it **does not** match a resume structure, return only:
          **"This document does not appear to be a resume. No ATS score will be generated."**
        - **If it is a resume**, proceed with ATS evaluation.
        - Do not analyze or score documents that are project descriptions, articles, reports, or other non-resume formats
        - Only proceed with ATS analysis if you confidently determine the document follows standard resume formatting with appropriate sections
        
        **Instructions for Analysis:**
        1. Calculate the ATS score based solely on the **quality of the resume** without any Job Description (JD).
        2. The score must be based on an **objective, factual analysis** of:
           - Resume alignment and formatting (clear sections, proper headings, well-structured content).
           - **Keyword Optimization**: Extracts job-specific keywords, compares with resume content, identifies missing terms, and severely penalizes keyword stuffing.
           - **ATS-Friendly Formatting**: Verifies section headers, ensures readable fonts, and heavily deducts points for tables, images, or complex layouts.
           - **Relevant Skills & Achievements**: Rewards quantified achievements and strong action verbs while harshly penalizing generic job descriptions.
           - **Contact Information**: Ensures Mobile Number, Email, and LinkedIn are present; deducts points for missing details.
           - **If the document is a resume**, proceed with ATS scoring.  
        🔹 - **If it is NOT a resume**, return only the detected document type and stop processing.
           - **Dates Format Check**: Strictly evaluate date formatting. Deduct points for inconsistent date formats, missing months/years, or date gaps between positions.
           - **Repetition Analysis**: Heavily penalize repetitive action verbs, phrases, and descriptions across different roles/projects. Count how many times common verbs are repeated.
           - **Buzzword & Weak Language Check**: Detect vague or overused words (e.g., "hardworking", "team player", "detail-oriented", "passionate") and suggest stronger alternatives. Severely penalize generic buzzwords.
           - **Action Word Analysis**: Ensure the use of industry-relevant action verbs (e.g., "developed", "optimized", "implemented") and improve weak or passive wording.  
           - **Grammar & Readability Scoring**: Analyze grammar, sentence clarity, professionalism, and readability, providing improvement suggestions.
        4. **Strictly calculate the ATS score** based on these criteria. The score should be **consistent** and based only on the **resume quality**.
        5. Do **not** infer any information, make subjective judgments.
        6. Provide a **numerical ATS score** out of 100 and a **concise summary** of the resume quality.
        7. Strictly evaluate resume quality and penalize even minor issues to avoid repeated scores; never default to common values (e.g., 78 ,75), and distribute scores across the full range (0–90) based on detailed, unique criteria per resume.
        8. **Score Breakdown (percentages):**
           - **FORMAT** (resume structure, sections, layout): __/100
           - **SKILLS** (relevant skills mentioned in resume): __/100
           - **EXPERIENCE** (relevant Experience mentioned in resume): __/100
           - **EDUCATION** (Relevant Education mentioned in resume): __/100

        **Output Format**
        *Return the analysis as a JSON object*
        1. **ATS_Score** (out of 100) based on formatting, keyword optimization, structure, and readability.
        2. **Summary:** Concise, factual analysis of the resume's strengths and weaknesses.It should be in bullet points.
        3. **Suggestions_for_Improvement:** Provide actionable feedback on formatting, missing sections, or weak content.It should be in bullet points.
        4. **Score_Breakdown** (each category out of 100 in percentage):only show the score percentage
            - **FORMAT**: Structural clarity, section headers, layout.only return score with percentage.
            - **SKILLS**: Alignment of resume skills.only return score with percentage.
            - **EXPERIENCE**: Relevance of past roles/projects.only return score with percentage.
            - **EDUCATION**: Educational background.only return score with percentage.
        5. **Missing_Keywords**: Tech Stack Detection: Analyze the resume to infer the primary tech stack or domain (e.g., Python, Java, Oracle, AWS for software; SIPREC, OCCAS for telecom). Show missing keywords as:("SUMMARY": "You have X missing keywords in SUMMARY Section", "SKILLS": "You have Y missing keywords in SKILLS Section", "EXPERIENCE": "You have Z missing keywords in EXPERIENCE Section","PROJECTS":"You have S missing keywords in PROJECTS Section" ).**DO not show the section which have 0 missing keywords**.
        6. **Achievements_or_Certifications**:Mention any achievements or certifications from the resume **Ignore any achievement directly tied to project output or job role deliverables.Only include awards, honors, recognitions, or certifications from reputed institutions.**.
        7. **Resume_Strength**:Mention the strength from resume in  3 or 4 points.
        8. **Key_Skills**:Extract only the most relevant key skills from the resume based on context and role.Only retun 10 to 15 Key_Skills.
           **return output in the json format or key value pairs.**
        
        **Resume Text:**
        {resume_text}
        """



    return get_ats_analysis(input_prompt)