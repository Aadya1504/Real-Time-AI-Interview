'use client';

import { useState } from 'react';
import { useInterview } from '@/hooks/useInterview';
import { Mic, MicOff, Play, Square, User, Clock, MessageSquare } from 'lucide-react';
import DemoButton from './DemoButton';

export default function InterviewDashboard() {
  const [candidateName, setCandidateName] = useState('');
  const [position, setPosition] = useState('');
  const [showSetup, setShowSetup] = useState(true);

  const {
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
  } = useInterview();

  const handleStartSetup = () => {
    if (candidateName.trim()) {
      initializeSession(candidateName, position || 'Software Developer');
      setShowSetup(false);
    }
  };

  const handleStartInterview = async () => {
    await startInterview();
  };

  const handleEndInterview = async () => {
    await endInterview();
  };

  const handleReset = () => {
    resetInterview();
    setShowSetup(true);
    setCandidateName('');
    setPosition('');
  };

  if (showSetup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              AI Interview Setup
            </h1>
            <p className="text-gray-600">
              Prepare for your real-time AI interview experience
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Candidate Name *
              </label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Position (Optional)
              </label>
              <input
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Software Developer, Data Scientist"
              />
            </div>

            <button
              onClick={handleStartSetup}
              disabled={!candidateName.trim()}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Start Interview Setup
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <User className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  AI Interview Dashboard
                </h1>
                <p className="text-sm text-gray-500">
                  {session?.candidateName} - {session?.position}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {session?.startTime && (
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="h-4 w-4 mr-1" />
                  Started: {session.startTime.toLocaleTimeString()}
                </div>
              )}
              
              <button
                onClick={handleReset}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Interview Controls */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Interview Controls
              </h2>

              {/* Status Indicator */}
              <div className="mb-6">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    isActive ? 'bg-green-500' : 
                    isConnecting ? 'bg-yellow-500' : 
                    'bg-gray-300'
                  }`} />
                  <span className="text-sm font-medium text-gray-700">
                    {isActive ? 'Interview Active' : 
                     isConnecting ? 'Connecting...' : 
                     'Ready to Start'}
                  </span>
                </div>
                
                {isSpeaking && (
                  <div className="mt-2 flex items-center space-x-2">
                    <Mic className="h-4 w-4 text-red-500 animate-pulse" />
                    <span className="text-sm text-red-600">Speaking...</span>
                  </div>
                )}
              </div>

              {/* Control Buttons */}
              <div className="space-y-3">
                {!isActive && !isConnecting && (
                  <button
                    onClick={handleStartInterview}
                    className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Play className="h-5 w-5" />
                    <span>Start Interview</span>
                  </button>
                )}

                {isConnecting && (
                  <button
                    disabled
                    className="w-full bg-yellow-500 text-white py-3 px-4 rounded-lg font-medium cursor-not-allowed"
                  >
                    Connecting...
                  </button>
                )}

                {isActive && (
                  <button
                    onClick={handleEndInterview}
                    className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Square className="h-5 w-5" />
                    <span>End Interview</span>
                  </button>
                )}
              </div>

              {/* Error Display */}
              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              {/* Instructions */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-sm font-medium text-blue-900 mb-2">
                  Instructions:
                </h3>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Ensure your microphone is working</li>
                  <li>• Speak clearly and at normal pace</li>
                  <li>• Wait for the AI to finish speaking</li>
                  <li>• The interview will last 10-15 minutes</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Live Transcript */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center space-x-2 mb-6">
                <MessageSquare className="h-5 w-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">
                  Live Transcript
                </h2>
              </div>

              <div className="h-96 overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50">
                {session?.transcript && session.transcript.length > 0 ? (
                  <div className="space-y-4">
                    {session.transcript.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.speaker === 'interviewer' ? 'justify-start' : 'justify-end'
                        }`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.speaker === 'interviewer'
                              ? 'bg-blue-100 text-blue-900'
                              : 'bg-green-100 text-green-900'
                          }`}
                        >
                          <div className="text-xs font-medium mb-1">
                            {message.speaker === 'interviewer' ? 'AI Interviewer' : 'You'}
                          </div>
                          <div className="text-sm">{message.message}</div>
                          <div className="text-xs text-gray-500 mt-1">
                            {message.timestamp.toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    <div className="text-center">
                      <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Transcript will appear here during the interview</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Evaluation Results */}
            {evaluation && (
              <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">
                  Interview Evaluation
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {evaluation.overallScore}/10
                    </div>
                    <div className="text-sm text-blue-700">Overall</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {evaluation.technicalSkills}/10
                    </div>
                    <div className="text-sm text-green-700">Technical</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {evaluation.communication}/10
                    </div>
                    <div className="text-sm text-purple-700">Communication</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">
                      {evaluation.problemSolving}/10
                    </div>
                    <div className="text-sm text-orange-700">Problem Solving</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Strengths</h3>
                    <ul className="space-y-2">
                      {evaluation.strengths.map((strength, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Areas for Improvement</h3>
                    <ul className="space-y-2">
                      {evaluation.improvements.map((improvement, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-medium text-gray-900 mb-3">Summary</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {evaluation.summary}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Demo Button */}
      <DemoButton />
    </div>
  );
}
