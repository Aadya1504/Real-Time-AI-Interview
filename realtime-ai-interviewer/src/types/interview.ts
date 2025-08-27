export interface TranscriptMessage {
  id: string;
  speaker: 'interviewer' | 'candidate';
  message: string;
  timestamp: Date;
}

export interface InterviewSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  transcript: TranscriptMessage[];
  status: 'waiting' | 'active' | 'completed';
  candidateName?: string;
  position?: string;
}

export interface InterviewEvaluation {
  sessionId: string;
  overallScore: number;
  technicalSkills: number;
  communication: number;
  problemSolving: number;
  summary: string;
  strengths: string[];
  improvements: string[];
}

export interface VapiConfig {
  publicKey: string;
  assistant: {
    model: {
      provider: string;
      model: string;
      messages: Array<{
        role: string;
        content: string;
      }>;
    };
    voice: {
      provider: string;
      voiceId: string;
    };
  };
}
