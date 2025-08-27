'use client';

import { useState } from 'react';
import { VapiFallback } from '@/lib/vapi-fallback';

export default function DemoButton() {
  const [isDemo, setIsDemo] = useState(false);
  const [demoVapi, setDemoVapi] = useState<VapiFallback | null>(null);

  const startDemo = () => {
    const demo = new VapiFallback('demo_key');
    setDemoVapi(demo);
    setIsDemo(true);

    // Simulate user responses after delays
    setTimeout(() => {
      demo.simulateUserSpeech("Hi, I'm John Doe. I'm a software developer with 5 years of experience in React and Node.js.");
    }, 3000);

    setTimeout(() => {
      demo.simulateUserSpeech("I've worked on several full-stack applications and enjoy solving complex problems.");
    }, 8000);

    setTimeout(() => {
      demo.simulateUserSpeech("I use Git for version control and follow agile methodologies in my development process.");
    }, 13000);
  };

  const stopDemo = () => {
    if (demoVapi) {
      demoVapi.stop();
    }
    setIsDemo(false);
    setDemoVapi(null);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isDemo ? (
        <button
          onClick={startDemo}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-purple-700 transition-colors"
        >
          🎮 Try Demo
        </button>
      ) : (
        <button
          onClick={stopDemo}
          className="bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-red-700 transition-colors"
        >
          ⏹️ Stop Demo
        </button>
      )}
    </div>
  );
}
