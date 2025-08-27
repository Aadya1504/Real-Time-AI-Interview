// Fallback Vapi implementation for development/testing
export class VapiFallback {
  private isConnected = false;
  private listeners: { [key: string]: Function[] } = {};

  constructor(publicKey: string) {
    console.log('VapiFallback initialized with key:', publicKey ? 'PROVIDED' : 'MISSING');
  }

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  emit(event: string, data?: any) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }

  async start(config: any) {
    console.log('Starting fallback voice session...');
    this.isConnected = true;
    
    // Simulate connection
    setTimeout(() => {
      this.emit('call-start');
      
      // Simulate AI greeting after 1 second
      setTimeout(() => {
        this.emit('message', {
          type: 'transcript',
          transcript: 'Hello! I\'m your AI interviewer. Please introduce yourself and tell me about your background.',
          role: 'assistant'
        });
      }, 1000);
    }, 500);
  }

  async stop() {
    console.log('Stopping fallback voice session...');
    this.isConnected = false;
    this.emit('call-end');
  }

  get isActive() {
    return this.isConnected;
  }

  // Simulate user speaking
  simulateUserSpeech(text: string) {
    if (this.isConnected) {
      this.emit('speech-start');
      setTimeout(() => {
        this.emit('message', {
          type: 'transcript',
          transcript: text,
          role: 'user'
        });
        this.emit('speech-end');
        
        // Simulate AI response
        setTimeout(() => {
          const responses = [
            "That's interesting. Can you tell me more about your experience with that technology?",
            "Great! How do you approach problem-solving in your work?",
            "What challenges have you faced in your previous projects?",
            "How do you stay updated with the latest industry trends?",
            "Can you walk me through your development process?"
          ];
          const response = responses[Math.floor(Math.random() * responses.length)];
          
          this.emit('message', {
            type: 'transcript',
            transcript: response,
            role: 'assistant'
          });
        }, 1500);
      }, 500);
    }
  }
}
