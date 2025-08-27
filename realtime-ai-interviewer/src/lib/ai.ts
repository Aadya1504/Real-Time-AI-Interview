import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { InterviewEvaluation, TranscriptMessage } from '@/types/interview';

export class AIService {
  private openai: OpenAI | null = null;
  private gemini: GoogleGenerativeAI | null = null;
  private useGemini: boolean = false;

  constructor() {
    // Initialize OpenAI if API key is available
    if (process.env.OPENAI_API_KEY) {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    }

    // Initialize Gemini if API key is available
    if (process.env.GEMINI_API_KEY) {
      this.gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      this.useGemini = !this.openai; // Use Gemini as fallback if OpenAI not available
    }

    if (!this.openai && !this.gemini) {
      console.warn('No AI service configured. Please set OPENAI_API_KEY or GEMINI_API_KEY');
    }
  }

  async generateInterviewQuestions(position: string, experience: string): Promise<string[]> {
    const prompt = `Generate 10 relevant interview questions for a ${position} position with ${experience} experience level. 
    Focus on technical skills, problem-solving, and behavioral questions. Return as a JSON array of strings.`;

    try {
      if (this.openai && !this.useGemini) {
        const response = await this.openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
        });

        const content = response.choices[0]?.message?.content;
        return content ? JSON.parse(content) : [];
      } else if (this.gemini) {
        const model = this.gemini.getGenerativeModel({ model: 'gemini-pro' });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const content = response.text();
        
        // Extract JSON from response
        const jsonMatch = content.match(/\[[\s\S]*\]/);
        return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
      }
    } catch (error) {
      console.error('Error generating interview questions:', error);
    }

    // Fallback questions
    return [
      "Can you tell me about yourself and your background?",
      "What interests you about this position?",
      "Describe a challenging project you've worked on recently.",
      "How do you approach problem-solving?",
      "What are your greatest strengths and weaknesses?"
    ];
  }

  async evaluateInterview(transcript: TranscriptMessage[], position: string): Promise<InterviewEvaluation> {
    const transcriptText = transcript
      .map(msg => `${msg.speaker}: ${msg.message}`)
      .join('\n');

    const prompt = `Analyze this interview transcript for a ${position} position and provide a comprehensive evaluation.

Transcript:
${transcriptText}

Please evaluate the candidate on:
1. Technical Skills (1-10)
2. Communication (1-10) 
3. Problem Solving (1-10)
4. Overall Score (1-10)

Also provide:
- A brief summary of the interview
- 3 key strengths
- 3 areas for improvement

Return the response as JSON with this structure:
{
  "overallScore": number,
  "technicalSkills": number,
  "communication": number,
  "problemSolving": number,
  "summary": "string",
  "strengths": ["string1", "string2", "string3"],
  "improvements": ["string1", "string2", "string3"]
}`;

    try {
      if (this.openai && !this.useGemini) {
        const response = await this.openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3,
        });

        const content = response.choices[0]?.message?.content;
        if (content) {
          const evaluation = JSON.parse(content);
          return {
            sessionId: '',
            ...evaluation
          };
        }
      } else if (this.gemini) {
        const model = this.gemini.getGenerativeModel({ model: 'gemini-pro' });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const content = response.text();
        
        // Extract JSON from response
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const evaluation = JSON.parse(jsonMatch[0]);
          return {
            sessionId: '',
            ...evaluation
          };
        }
      }
    } catch (error) {
      console.error('Error evaluating interview:', error);
    }

    // Fallback evaluation
    return {
      sessionId: '',
      overallScore: 7,
      technicalSkills: 7,
      communication: 7,
      problemSolving: 7,
      summary: 'Interview evaluation could not be completed automatically. Please review the transcript manually.',
      strengths: ['Participated in the interview', 'Responded to questions', 'Showed engagement'],
      improvements: ['Technical evaluation needed', 'Communication assessment required', 'Problem-solving skills to be reviewed']
    };
  }

  async generateFollowUpQuestion(transcript: TranscriptMessage[], context: string): Promise<string> {
    const recentMessages = transcript.slice(-5)
      .map(msg => `${msg.speaker}: ${msg.message}`)
      .join('\n');

    const prompt = `Based on this recent conversation in an interview, generate a thoughtful follow-up question:

Recent conversation:
${recentMessages}

Context: ${context}

Generate a single follow-up question that digs deeper into the candidate's response or explores a related topic. Keep it professional and relevant.`;

    try {
      if (this.openai && !this.useGemini) {
        const response = await this.openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
          max_tokens: 100,
        });

        return response.choices[0]?.message?.content || 'Can you elaborate on that?';
      } else if (this.gemini) {
        const model = this.gemini.getGenerativeModel({ model: 'gemini-pro' });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text() || 'Can you elaborate on that?';
      }
    } catch (error) {
      console.error('Error generating follow-up question:', error);
    }

    return 'Can you tell me more about that?';
  }
}
