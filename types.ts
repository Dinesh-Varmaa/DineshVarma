export enum Page {
  Home,
  Assessment,
  Recommendations,
  PersonalityAnalyzer,
  ResumeAnalyzer,
  AcademicAnalyzer,
  MarketTrends,
  Chatbot,
}

export interface Question {
  id: string;
  text: string;
  type: 'mcq' | 'rating';
  options?: string[];
}

export interface AssessmentAnswers {
  [questionId: string]: string | number;
}

export interface CareerRecommendation {
  careerName: string;
  compatibilityScore: number;
  justification: string;
  requiredSkills: string[];
  existingSkills: string[];
}

export interface CareerDetails {
    description: string;
    averageSalaryRange: string;
    futureScope: string;
    careerDifficulty: string;
    growthPotential: string;
}

export interface LearningStep {
    step: number;
    title: string;
    description: string;
    resources: {
        name: string;
        platform: string;
    }[];
    certifications?: string[];
}

export interface PersonalityResult {
  bigFiveTraits?: {
    Openness?: { score: number; description: string };
    Conscientiousness?: { score: number; description: string };
    Extraversion?: { score: number; description: string };
    Agreeableness?: { score: number; description: string };
    Neuroticism?: { score: number; description: string };
  };
  strengthAreas: string[];
  communicationStyle: string;
  suitableWorkEnvironments: string[];
}

export interface ResumeAnalysis {
    extractedSkills: string[];
    extractedExperience: { title: string; company: string; duration: string }[];
    keyAchievements: string[];
    suggestedImprovements: string[];
    recommendedCareers: string[];
}

export interface AcademicGrades {
    [subject: string]: string; // e.g., 'A', 'B+', '85%'
}