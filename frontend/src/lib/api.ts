const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface ScoreBreakdown {
  FORMAT: string;
  SKILLS: string;
  EXPERIENCE: string;
  EDUCATION: string;
}

export interface MissingKeywords {
  SUMMARY?: string;
  SKILLS?: string;
  EXPERIENCE?: string;
  PROJECTS?: string;
}

export interface ATSAnalysis {
  ATS_Score: number;
  Summary: string | string[];
  Suggestions_for_Improvement: string | string[];
  Score_Breakdown: ScoreBreakdown;
  Missing_Keywords: MissingKeywords;
  Achievements_or_Certifications: string | string[];
  Resume_Strength: string | string[];
  Key_Skills: string[];
}

export interface AnalysisResponse {
  analysis: ATSAnalysis;
  analysis_id: string;
  can_improve?: boolean;
  improvement_link?: string;
  job_role?: string;
}

export interface RoleItem {
  id: number;
  title: string;
}

export interface RolesResponse {
  roles: RoleItem[];
}

export interface ImprovedResumeResponse {
  improved_resume: Record<string, unknown>;
}

export async function fetchRoles(): Promise<RolesResponse> {
  const res = await fetch(`${API_BASE}/roles`);
  if (!res.ok) throw new Error("Failed to fetch roles");
  return res.json();
}

export async function analyzeGeneral(file: File): Promise<AnalysisResponse> {
  const formData = new FormData();
  formData.append("resume", file);
  const res = await fetch(`${API_BASE}/analyze/general`, { method: "POST", body: formData });
  if (res.status === 422) {
    const data = await res.json();
    throw new Error(data.error || "Not a valid resume");
  }
  if (!res.ok) throw new Error("Analysis failed");
  const data = await res.json();
  return normalizeAnalysis(data);
}

function normalizeAnalysis(data: AnalysisResponse): AnalysisResponse {
  if (Array.isArray(data.analysis)) {
    data.analysis = data.analysis[0];
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const analysis = data.analysis as any;
  if (analysis?.error) {
    throw new Error(analysis.error);
  }
  if (!analysis?.ATS_Score && analysis?.ATS_Score !== 0) {
    throw new Error("Analysis failed — invalid response from server");
  }
  return data;
}

export async function analyzeWithRole(file: File, roleId: number): Promise<AnalysisResponse> {
  const formData = new FormData();
  formData.append("resume", file);
  formData.append("role_id", roleId.toString());
  const res = await fetch(`${API_BASE}/analyze/with-role`, { method: "POST", body: formData });
  if (res.status === 422) {
    const data = await res.json();
    throw new Error(data.error || "Not a valid resume");
  }
  if (!res.ok) throw new Error("Analysis failed");
  const data = await res.json();
  return normalizeAnalysis(data);
}

export async function analyzeWithJD(file: File, jobDescription: string): Promise<AnalysisResponse> {
  const formData = new FormData();
  formData.append("resume", file);
  formData.append("job_description", jobDescription);
  const res = await fetch(`${API_BASE}/analyze/with-jd`, { method: "POST", body: formData });
  if (res.status === 422) {
    const data = await res.json();
    throw new Error(data.error || "Not a valid resume");
  }
  if (!res.ok) throw new Error("Analysis failed");
  const data = await res.json();
  return normalizeAnalysis(data);
}

export async function improveResume(analysisId: string): Promise<ImprovedResumeResponse> {
  const res = await fetch(`${API_BASE}/direct-improve/${analysisId}`);
  if (res.status === 404) throw new Error("Analysis expired");
  if (!res.ok) throw new Error("Improvement failed");
  return res.json();
}

export function parseScore(scoreStr: string): number {
  const match = scoreStr?.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

export function toArray(val: string | string[] | undefined): string[] {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  return [val];
}
