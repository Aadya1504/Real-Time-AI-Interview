import { useState, useEffect, useCallback } from 'react';
import { VapiService } from '@/lib/vapi';
import { AIService } from '@/lib/ai';
import { InterviewSession, TranscriptMessage, InterviewEvaluation } from '@/types/interview';
import { v4 as uuidv4 } from 'uuid';

export const useInterview = () => {
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const vapiService = new VapiService();
  const aiService = new AIService();

  const initializeSession = useCallback((candidateName?: string, position?: string) => {
    const newSession: InterviewSession = {
      id: uuidv4(),
      startTime: new Date(),
      transcript: [],
      status: 'waiting',
      candidateName,
      position,
    };
    setSession(newSession);
    return newSession;
  }, []);

  const addToTranscript = useCallback((speaker: 'interviewer' | 'candidate', message: string) => {
    const newMessage: TranscriptMessage = {
      id: uuidv4(),
      speaker,
      message,
      timestamp: new Date(),
    };

    setSession(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        transcript: [...prev.transcript, newMessage],
      };
    });
  }, []);

  const startInterview = useCallback(async () => {
    if (!session) return;

    setIsConnecting(true);
    setError(null);

    try {
      await vapiService.initialize();
      
      // Set up event listeners
      vapiService.onCallStart(() => {
        setIsActive(true);
        setIsConnecting(false);
        setSession(prev => prev ? { ...prev, status: 'active' } : null);
      });

      vapiService.onCallEnd(() => {
        setIsActive(false);
        setIsSpeaking(false);
        setSession(prev => prev ? { ...prev, status: 'completed', endTime: new Date() } : null);
      });

      vapiService.onSpeechStart(() => {
        setIsSpeaking(true);
      });

      vapiService.onSpeechEnd(() => {
        setIsSpeaking(false);
      });

      vapiService.onMessage((message: any) => {
        if (message.type === 'transcript' && message.transcript) {
          const speaker = message.role === 'assistant' ? 'interviewer' : 'candidate';
          addToTranscript(speaker, message.transcript);
        }
      });

      vapiService.onError((error: any) => {
        setError(error.message || 'An error occurred during the interview');
        setIsConnecting(false);
        setIsActive(false);
      });

      await vapiService.startInterview();
    } catch (err: any) {
      setError(err.message || 'Failed to start interview');
      setIsConnecting(false);
    }
  }, [session, addToTranscript]);

  const endInterview = useCallback(async () => {
    try {
      await vapiService.endInterview();
      
      // Generate evaluation if we have transcript data
      if (session && session.transcript.length > 0) {
        const eval_result = await aiService.evaluateInterview(
          session.transcript,
          session.position || 'Software Developer'
        );
        eval_result.sessionId = session.id;
        setEvaluation(eval_result);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to end interview');
    }
  }, [session]);

  const resetInterview = useCallback(() => {
    setSession(null);
    setIsActive(false);
    setIsConnecting(false);
    setIsSpeaking(false);
    setEvaluation(null);
    setError(null);
  }, []);

  return {
    session,
    isConnecting,
    isActive,
    isSpeaking,
    evaluation,
    error,
    initializeSession,
    startInterview,
    endInterview,
    resetInterview,
    addToTranscript,
  };
};
