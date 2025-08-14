export interface RoleDescription {
  title: string;
  description: string;
  requirements: string[];
  level: 'junior' | 'mid' | 'senior' | 'lead';
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: string;
  expectedDuration: number; // in seconds
}

export interface VideoResponse {
  questionId: string;
  videoBlob: Blob;
  transcript: string;
  duration: number;
}

export interface SkillEvaluation {
  skill: string;
  rating: number; // 1-10
  feedback: string;
}

export interface CandidateReport {
  candidateName: string;
  roleTitle: string;
  overallScore: number;
  skillEvaluations: SkillEvaluation[];
  summary: string;
  strengths: string[];
  areasForImprovement: string[];
  recommendation: 'strong_hire' | 'hire' | 'maybe' | 'no_hire';
}

export interface InterviewState {
  role: RoleDescription | null;
  introduction: string;
  questions: InterviewQuestion[];
  currentQuestionIndex: number;
  responses: VideoResponse[];
  isRecording: boolean;
  candidateReport: CandidateReport | null;
  stage: 'setup' | 'introduction' | 'interview' | 'processing' | 'report';
}