
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { AssessmentAnswers, AcademicGrades } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const analyzeAssessment = async (answers: AssessmentAnswers) => {
  const prompt = `You are an expert career counselor AI. A user has completed a skills and interests assessment. Their answers are: ${JSON.stringify(answers)}. 
  Analyze these answers to recommend the top 3 most suitable careers. For each career, provide: careerName, compatibilityScore (an integer from 0 to 100), a brief justification, a list of requiredSkills, and a list of the user's existingSkills that match this career.`;
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    careerName: { type: Type.STRING },
                    compatibilityScore: { type: Type.NUMBER },
                    justification: { type: Type.STRING },
                    requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                    existingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                }
            }
        }
    }
  });
  return JSON.parse(response.text);
};

export const getCareerDetails = async (careerName: string) => {
    const prompt = `You are a career database AI. Provide detailed information about the career: "${careerName}".`;
    const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    description: { type: Type.STRING },
                    averageSalaryRange: { type: Type.STRING, description: "e.g., '$80,000 - $120,000'" },
                    futureScope: { type: Type.STRING, description: "A paragraph about future trends." },
                    careerDifficulty: { type: Type.STRING, description: "e.g., 'Medium', 'High'" },
                    growthPotential: { type: Type.STRING, description: "e.g., 'High', 'Moderate'" },
                }
            }
        }
    });
    return JSON.parse(response.text);
};


export const getLearningPathway = async (careerName: string) => {
    const prompt = `You are a learning and development AI. Generate a step-by-step learning roadmap for someone starting in "${careerName}". Include key concepts, recommended skills, and suggest specific (but generic, not real links) courses from platforms like Coursera, Udemy, or edX, plus relevant certifications. The roadmap should have 5-7 steps.`;
    const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        step: { type: Type.NUMBER },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        resources: { 
                            type: Type.ARRAY, 
                            items: { 
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    platform: { type: Type.STRING }
                                } 
                            } 
                        },
                        certifications: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                }
            }
        }
    });
    return JSON.parse(response.text);
}

export const analyzePersonality = async (text: string) => {
    const prompt = `You are an AI psychologist specializing in workplace personality assessment. Analyze the following text: "${text}". Provide a personality analysis based on the Big Five model.`;
    const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    bigFiveTraits: {
                        type: Type.OBJECT,
                        properties: {
                            Openness: { type: Type.OBJECT, properties: { score: {type: Type.NUMBER}, description: {type: Type.STRING}} },
                            Conscientiousness: { type: Type.OBJECT, properties: { score: {type: Type.NUMBER}, description: {type: Type.STRING}} },
                            Extraversion: { type: Type.OBJECT, properties: { score: {type: Type.NUMBER}, description: {type: Type.STRING}} },
                            Agreeableness: { type: Type.OBJECT, properties: { score: {type: Type.NUMBER}, description: {type: Type.STRING}} },
                            Neuroticism: { type: Type.OBJECT, properties: { score: {type: Type.NUMBER}, description: {type: Type.STRING}} },
                        }
                    },
                    strengthAreas: { type: Type.ARRAY, items: { type: Type.STRING } },
                    communicationStyle: { type: Type.STRING },
                    suitableWorkEnvironments: { type: Type.ARRAY, items: { type: Type.STRING } },
                }
            }
        }
    });
    return JSON.parse(response.text);
};


export const analyzeResume = async (text: string) => {
    const prompt = `You are an expert AI resume reviewer. Analyze this resume text: "${text}". Extract skills, experience, achievements. Provide suggested improvements and recommend 3 career titles.`;
    const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    extractedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                    extractedExperience: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { title: {type: Type.STRING}, company: {type: Type.STRING}, duration: {type: Type.STRING} } } },
                    keyAchievements: { type: Type.ARRAY, items: { type: Type.STRING } },
                    suggestedImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
                    recommendedCareers: { type: Type.ARRAY, items: { type: Type.STRING } },
                }
            }
        }
    });
    return JSON.parse(response.text);
};

export const analyzeAcademics = async (grades: AcademicGrades) => {
    const prompt = `You are an academic career advisor AI. A student has provided their recent grades: ${JSON.stringify(grades)}. Based on their strongest subjects, suggest 3 potential career paths and explain why each is a good fit.`;
     const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents: prompt,
    });
    return response.text;
}

export const getMarketTrends = async () => {
    const prompt = "Provide a summary of current job market trends. Include a list of 5 trending careers, 5 high-demand skills, and a brief analysis of salary trends.";
     const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            tools: [{googleSearch: {}}],
        }
    });
    let text = response.text;

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
        uri: chunk.web.uri,
        title: chunk.web.title,
    })) || [];
    
    return { text, sources };
};

export const createChat = (): Chat => {
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'You are a helpful and friendly AI career advisor. You can answer questions about career paths, salary expectations, job roles, required skills, and academic guidance. Be encouraging and provide actionable advice.',
        }
    });
};
