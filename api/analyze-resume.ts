import { GoogleGenAI, Type, Schema } from '@google/genai';
import type { VercelRequest, VercelResponse } from '@vercel/node';

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    executiveSummary: {
      type: Type.STRING,
      description: "2-4 professional sentences summarizing the candidate profile. Recruiter-friendly tone."
    },
    strengths: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING }
        },
        required: ["title", "description"]
      },
      description: "3-5 strengths of the candidate."
    },
    areasForImprovement: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING }
        },
        required: ["title", "description"]
      },
      description: "3-5 realistic weaknesses or areas for improvement."
    },
    recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          priority: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
          message: { type: Type.STRING }
        },
        required: ["priority", "message"]
      },
      description: "Actionable recommendations to improve the resume."
    },
    quickInsights: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, enum: ["positive", "negative", "neutral"] },
          text: { type: Type.STRING }
        },
        required: ["type", "text"]
      },
      description: "Concise bullet points for quick insights."
    }
  },
  required: ["executiveSummary", "strengths", "areasForImprovement", "recommendations", "quickInsights"]
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY environment variable is missing.');
    }

    const { resumeText, atsResults, jobDescription } = req.body;

    if (!resumeText || !atsResults) {
      return res.status(400).json({ error: 'Missing resumeText or atsResults in request body.' });
    }

    const prompt = `
      You are an expert technical recruiter and ATS specialist.
      Please analyze the following resume and its automated ATS results.
      
      ATS Results:
      Score: ${atsResults.atsScore}/100
      Health: ${atsResults.resumeHealth}
      Found Skills: ${JSON.stringify(atsResults.skills)}
      Missing Keywords: ${JSON.stringify(atsResults.missingKeywords)}
      Breakdown: ${JSON.stringify(atsResults.breakdown)}
${jobDescription ? `\n      Target Job Description:\n      ${jobDescription.substring(0, 3000)}\n      (Tailor your analysis, missing keywords, and recommendations to this specific job description.)\n` : ''}
      Extracted Resume Text:
      ${resumeText.substring(0, 5000)} // Truncated for safety if extremely long
      
      Provide a highly professional analysis conforming EXACTLY to the specified JSON schema.
      Focus on actionable advice and recruiter-friendly tone.
    `;

    let response;
    let retries = 2;
    
    while (retries >= 0) {
      try {
        response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: responseSchema,
          }
        });
        break; // Success
      } catch (apiError: unknown) {
        if (apiError instanceof Error && (apiError as any).status === 503 && retries > 0) {
          await new Promise(resolve => setTimeout(resolve, 2000));
          retries--;
        } else {
          throw apiError;
        }
      }
    }

    if (!response || !response.text) {
      throw new Error("Empty response from Gemini API");
    }

    let result;
    try {
      result = JSON.parse(response.text);
    } catch (parseError) {
      throw new Error("Gemini returned invalid JSON: " + response.text);
    }

    // Safety check for missing arrays or null values
    const safeResult = {
      executiveSummary: result.executiveSummary || "AI analysis completed, but the summary is unavailable.",
      strengths: Array.isArray(result.strengths) ? result.strengths : [],
      areasForImprovement: Array.isArray(result.areasForImprovement) ? result.areasForImprovement : [],
      recommendations: Array.isArray(result.recommendations) ? result.recommendations : [],
      quickInsights: Array.isArray(result.quickInsights) ? result.quickInsights : []
    };

    return res.status(200).json(safeResult);

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return res.status(500).json({ 
      error: 'Failed to generate AI insights', 
      details: errorMessage 
    });
  }
}
