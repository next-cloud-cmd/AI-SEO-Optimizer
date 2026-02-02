
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisReport, FeedbackData, Recommendation, LearningData, EntityType } from "../types";

export interface PlatformTrend {
  id: string;
  headline: string;
  impact: 'High' | 'Medium';
  category: 'Algorithm' | 'Trend' | 'Policy';
  description: string;
}

const getLearningData = (): LearningData => {
  const data = localStorage.getItem('ai_seo_learning');
  return data ? JSON.parse(data) : { 
    successfulPatterns: [], 
    lastImprovement: "", 
    strategyScores: { A: 10, B: 10 } 
  };
};

export const fetchPlatformTrends = async (platform: EntityType, lang: string = 'en'): Promise<PlatformTrend[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 3 current, realistic algorithmic alerts or trending content topics for ${platform}. 
    Focus on recent shifts in reach, new features, or viral content patterns.
    Language: ${lang}.
    Return a JSON array of objects with keys: id, headline, impact (High or Medium), category (Algorithm, Trend, or Policy), description.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            headline: { type: Type.STRING },
            impact: { type: Type.STRING },
            category: { type: Type.STRING },
            description: { type: Type.STRING }
          },
          required: ["id", "headline", "impact", "category", "description"]
        }
      }
    }
  });

  return JSON.parse(response.text?.trim() || "[]");
};

export const analyzeEntity = async (
  input: { url?: string; videoBase64?: string; mimeType?: string },
  type: EntityType,
  context?: string
): Promise<AnalysisReport> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const learningData = getLearningData();
  const totalScore = learningData.strategyScores.A + learningData.strategyScores.B;
  const threshold = (learningData.strategyScores.A / totalScore);
  const selectedStrategy = Math.random() < threshold ? 'A' : 'B';

  const getSystemInstruction = (entityType: EntityType) => {
    let base = `You are a high-level professional ${entityType} Growth Architect and Technical Auditor at AI Optimus Pro. `;
    
    const platformStrategies: Record<string, string> = {
      'website': 'You are performing a Launch Readiness Audit. Critically analyze Search Engine Visibility (SEO), Core Web Vitals, Semantic HTML, OpenGraph/Twitter Cards, and conversion architecture. If the context mentions "launch", focus on 100% production readiness.',
      'video_seo': 'Focus exclusively on Video Search Optimization. Analyze Metadata (Titles, Descriptions, Tags), Transcript Keyword Optimization, Closed Captioning strategies, and Platform Discoverability (e.g., YouTube Search, Google Video Snippets, Video Object Schema). Evaluate the transcript for "keyword prominence" and "semantic richness".',
      'video_file': 'You are a Hook Master and Pacing Architect. Perform an intensive audit of the first 3-5 seconds and a full-timeline pacing review. \n\n' +
        'CRITICAL TASKS:\n' +
        '1. Hook: Analyze 0-5s Hook Strength.\n' +
        '2. Pacing Timeline: Identify at least 4-5 key segments across the video. For each, provide numeric startTime and endTime in seconds. Rate the "intensity" (0-100, where 100 is high energy/fast pacing). If intensity drops below 60, identify the "issue" and "fix".\n' +
        '3. Engagement: For each pattern, provide a descriptive "pattern", a "explanation" of why it happens, and actionable "advice" on how to leverage or mitigate it.\n' +
        '4. Niche Intelligence: Identify the specific "niche" of the video content. Suggest at least 3 trending audio styles/sounds and 3 visual aesthetic themes currently popular in that specific niche.',
      'youtube': 'Master YouTube Strategist focus. Prioritize: "Video Views" (reach), "Subscriber Growth Rate" (conversion), and "Audience Retention Percentage".',
      'instagram': 'Focus on Visual Aesthetic consistency, Reels hook strength, and Explore page SEO.',
      'tiktok': 'Analyze for high-velocity engagement. 1-second visual hooks and trending sound synergy.',
      'linkedin': 'Audit for Professional Authority, readability for mobile scrolls, and B2B amplification.',
      'twitter': 'Analyze thread structure and real-time trend capitalization.',
      'facebook': 'Focus on community shareability and long-form video storytelling.',
      'other': 'Develop cross-platform synergy and general visibility optimization.'
    };

    base += platformStrategies[entityType] || platformStrategies['other'];
    base += `\nOutput must be professional and enterprise-grade. Strategy: ${selectedStrategy === 'A' ? 'Data-Driven' : 'Strategic-Creative'}.`;
    base += `\nCRITICAL: Support ALL languages. Use the language of the user's input for the entire report.`;
    base += `\nReference these successful patterns: ${learningData.successfulPatterns.slice(-5).join(', ')}`;
    
    return base;
  };

  const parts: any[] = [];
  if (input.videoBase64) {
    parts.push({
      inlineData: {
        data: input.videoBase64,
        mimeType: input.mimeType || 'video/mp4'
      }
    });
  }
  
  parts.push({ 
    text: `Perform a deep algorithmic audit for this ${type}. 
    ${input.url ? `Target Handle/URL/Transcript Source: ${input.url}` : ''} 
    Context/Transcripts: ${context || 'Analyze for professional visibility and discoverability.'}
    
    Structure the JSON response:
    - overallScore (0-100)
    - aiSummary (Executive narrative)
    - metrics: Provide exactly 5 metrics.
    - recommendations (Actionable steps)
    - contentIdeas (3 concepts)
    - videoData (required for video_file): Include trendingAudioPotential, nicheIdentified, visualThemes, trendingAudioSuggestions, engagementPatterns (array of { pattern, explanation, advice }), pacingScore, hookStrength, hookBreakdown (visualHook, audioCues, pacingDynamics, hookType), and pacingBreakdown (array of { segment, startTime, endTime, intensity, issue, fix }).` 
  });

  const response = await ai.models.generateContent({
    model: (type === 'website' || type === 'video_seo' || type === 'video_file') ? 'gemini-3-pro-preview' : 'gemini-3-flash-preview',
    contents: { parts },
    config: {
      systemInstruction: getSystemInstruction(type),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallScore: { type: Type.NUMBER },
          aiSummary: { type: Type.STRING },
          metrics: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                score: { type: Type.NUMBER },
                description: { type: Type.STRING }
              }
            }
          },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                impact: { type: Type.STRING },
                details: { type: Type.STRING },
                category: { type: Type.STRING }
              }
            }
          },
          contentIdeas: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          videoData: {
            type: Type.OBJECT,
            properties: {
              trendingAudioPotential: { type: Type.NUMBER },
              nicheIdentified: { type: Type.STRING },
              visualThemes: { type: Type.ARRAY, items: { type: Type.STRING } },
              trendingAudioSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
              engagementPatterns: { 
                type: Type.ARRAY, 
                items: { 
                  type: Type.OBJECT,
                  properties: {
                    pattern: { type: Type.STRING },
                    explanation: { type: Type.STRING },
                    advice: { type: Type.STRING }
                  }
                } 
              },
              pacingScore: { type: Type.NUMBER },
              hookStrength: { type: Type.NUMBER },
              hookBreakdown: {
                type: Type.OBJECT,
                properties: {
                  visualHook: { type: Type.STRING },
                  audioCues: { type: Type.STRING },
                  pacingDynamics: { type: Type.STRING },
                  hookType: { type: Type.STRING }
                }
              },
              pacingBreakdown: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    segment: { type: Type.STRING },
                    startTime: { type: Type.NUMBER },
                    endTime: { type: Type.NUMBER },
                    intensity: { type: Type.NUMBER },
                    issue: { type: Type.STRING },
                    fix: { type: Type.STRING }
                  }
                }
              }
            }
          }
        },
        required: ["overallScore", "metrics", "recommendations", "aiSummary"]
      }
    }
  });

  const textOutput = response.text?.trim() || "{}";
  const parsedResponse = JSON.parse(textOutput);
  
  return { 
    ...parsedResponse, 
    url: input.url,
    strategy: selectedStrategy, 
    entityType: type,
    timestamp: new Date().toISOString()
  };
};

export const processFeedbackAndLearn = async (feedback: FeedbackData, report: AnalysisReport): Promise<void> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const learningData = getLearningData();
  
  if (feedback.useful) {
    learningData.strategyScores[report.strategy] += feedback.rating;
  } else {
    learningData.strategyScores[report.strategy] = Math.max(1, learningData.strategyScores[report.strategy] - 1);
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user rated the ${report.entityType} analysis as ${feedback.rating}/5. Provide a 1-sentence growth heuristic for this platform in professional tone.`
  });

  const newPattern = response.text?.trim();
  if (feedback.useful && feedback.rating >= 4 && newPattern) {
    learningData.successfulPatterns.push(newPattern);
    if (learningData.successfulPatterns.length > 50) learningData.successfulPatterns.shift();
  }
  
  localStorage.setItem('ai_seo_learning', JSON.stringify(learningData));
};
