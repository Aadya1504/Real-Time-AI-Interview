import { NextRequest, NextResponse } from 'next/server';
import { AIService } from '@/lib/ai';
import { TranscriptMessage } from '@/types/interview';

export async function POST(request: NextRequest) {
  try {
    const { transcript, position } = await request.json();

    if (!transcript || !Array.isArray(transcript)) {
      return NextResponse.json(
        { error: 'Invalid transcript data' },
        { status: 400 }
      );
    }

    const aiService = new AIService();
    const evaluation = await aiService.evaluateInterview(
      transcript as TranscriptMessage[],
      position || 'Software Developer'
    );

    return NextResponse.json(evaluation);
  } catch (error) {
    console.error('Error evaluating interview:', error);
    return NextResponse.json(
      { error: 'Failed to evaluate interview' },
      { status: 500 }
    );
  }
}
