import { VapiConfig } from '@/types/interview';
import { VapiFallback } from './vapi-fallback';

// Dynamic import for Vapi with fallback
async function getVapiClass() {
  try {
    const VapiModule = await import('@vapi-ai/web');
    return VapiModule.default || VapiModule;
  } catch (error) {
    console.warn('Vapi SDK not available, using fallback implementation');
    return VapiFallback;
  }
}

export class VapiService {
  private vapi: any = null;
  private config: VapiConfig;

  constructor() {
    this.config = {
      publicKey: typeof window !== 'undefined' ? 
        (window as any).NEXT_PUBLIC_VAPI_PUBLIC_KEY || 'demo_key' :
        'demo_key',
      assistant: {
        model: {
          provider: 'openai',
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: `You are an experienced technical interviewer conducting a professional job interview. 
              
              Guidelines:
              - Ask thoughtful, relevant questions based on the candidate's responses
              - Maintain a professional yet friendly tone
              - Focus on technical skills, problem-solving, and communication
              - Ask follow-up questions to dive deeper into topics
              - Keep responses concise and conversational
              - Adapt questions based on the candidate's experience level
              - End the interview naturally after 10-15 minutes or when you have enough information
              
              Start by greeting the candidate and asking them to introduce themselves.`
            }
          ]
        },
        voice: {
          provider: 'elevenlabs',
          voiceId: 'rachel'
        }
      }
    };
  }

  async initialize(): Promise<void> {
    if (!this.config.publicKey) {
      throw new Error('Vapi public key is required');
    }

    const VapiClass = await getVapiClass();
    this.vapi = new VapiClass(this.config.publicKey);
    
    // Set up event listeners
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    if (!this.vapi) return;

    this.vapi.on('call-start', () => {
      console.log('Interview started');
    });

    this.vapi.on('call-end', () => {
      console.log('Interview ended');
    });

    this.vapi.on('speech-start', () => {
      console.log('Speech started');
    });

    this.vapi.on('speech-end', () => {
      console.log('Speech ended');
    });

    this.vapi.on('message', (message: any) => {
      console.log('Message received:', message);
    });

    this.vapi.on('error', (error: any) => {
      console.error('Vapi error:', error);
    });
  }

  async startInterview(): Promise<void> {
    if (!this.vapi) {
      throw new Error('Vapi not initialized');
    }

    try {
      await this.vapi.start(this.config.assistant);
    } catch (error) {
      console.error('Failed to start interview:', error);
      throw error;
    }
  }

  async endInterview(): Promise<void> {
    if (!this.vapi) return;

    try {
      await this.vapi.stop();
    } catch (error) {
      console.error('Failed to end interview:', error);
      throw error;
    }
  }

  isActive(): boolean {
    return this.vapi?.isActive ?? false;
  }

  onMessage(callback: (message: any) => void): void {
    if (!this.vapi) return;
    this.vapi.on('message', callback);
  }

  onSpeechStart(callback: () => void): void {
    if (!this.vapi) return;
    this.vapi.on('speech-start', callback);
  }

  onSpeechEnd(callback: () => void): void {
    if (!this.vapi) return;
    this.vapi.on('speech-end', callback);
  }

  onCallStart(callback: () => void): void {
    if (!this.vapi) return;
    this.vapi.on('call-start', callback);
  }

  onCallEnd(callback: () => void): void {
    if (!this.vapi) return;
    this.vapi.on('call-end', callback);
  }

  onError(callback: (error: any) => void): void {
    if (!this.vapi) return;
    this.vapi.on('error', callback);
  }
}
