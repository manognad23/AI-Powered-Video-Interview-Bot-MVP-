import React, { useEffect, useState } from 'react';
import { RoleDescription } from '../types';
import { AIService } from '../services/aiService';
import { Bot, Loader, CheckCircle, Mic, Video, Wifi, Clock } from 'lucide-react';

interface IntroductionScreenProps {
  role: RoleDescription;
  onContinue: (introduction: string) => void;
}

const IntroductionScreen: React.FC<IntroductionScreenProps> = ({ role, onContinue }) => {
  const [introduction, setIntroduction] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [loadingSteps, setLoadingSteps] = useState([
    { text: 'Analyzing role requirements', completed: false },
    { text: 'Generating personalized introduction', completed: false },
    { text: 'Preparing interview questions', completed: false }
  ]);

  useEffect(() => {
    generateIntroduction();
  }, [role]);

  const generateIntroduction = async () => {
    try {
      // Simulate progressive loading steps
      const steps = [...loadingSteps];
      
      await new Promise(resolve => setTimeout(resolve, 800));
      steps[0].completed = true;
      setLoadingSteps([...steps]);
      
      await new Promise(resolve => setTimeout(resolve, 600));
      steps[1].completed = true;
      setLoadingSteps([...steps]);
      
      const aiService = AIService.getInstance();
      const intro = await aiService.generateIntroduction(role);
      
      await new Promise(resolve => setTimeout(resolve, 400));
      steps[2].completed = true;
      setLoadingSteps([...steps]);
      
      setIntroduction(intro);
      setIsLoading(false);
    } catch (error) {
      console.error('Error generating introduction:', error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center px-4 animate-fadeIn">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-2xl w-full transform transition-all duration-300 hover:shadow-3xl">
          <div className="text-center mb-10">
            <div className="relative inline-block mb-6">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-lg opacity-20 animate-pulse"></div>
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-full p-6 inline-block relative">
                <Bot className="w-12 h-12 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              Crafting Your Interview Experience
            </h2>
            <p className="text-gray-600 text-lg">
              Tailoring questions for <span className="font-semibold text-purple-600">{role.title}</span> position
            </p>
          </div>
          
          <div className="space-y-5">
            {loadingSteps.map((step, index) => (
              <div 
                key={index} 
                className={`flex items-center p-4 rounded-xl transition-all duration-300 ${step.completed ? 'bg-green-50 border border-green-100' : 'bg-gray-50'}`}
              >
                <div className="relative mr-4">
                  {step.completed ? (
                    <div className="bg-green-100 p-2 rounded-full">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-75"></div>
                      <div className="relative bg-blue-100 p-2 rounded-full">
                        <Loader className="w-6 h-6 text-blue-600 animate-spin" />
                      </div>
                    </>
                  )}
                </div>
                <span className={`text-lg font-medium ${step.completed ? 'text-green-700' : 'text-gray-700'}`}>
                  {step.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center px-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-4xl w-full transform transition-all duration-300 hover:shadow-3xl">
        <div className="text-center mb-10">
          <div className="relative inline-block mb-6">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-lg opacity-20"></div>
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-full p-6 inline-block relative">
              <Bot className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome to Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">AI Interview</span>
          </h1>
          <p className="text-lg text-gray-600">
            Position: <span className="font-bold text-purple-600">{role.title}</span>
          </p>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 mb-10 border border-indigo-100 shadow-inner">
          <div className="prose prose-lg max-w-none">
            {introduction.split('\n').map((paragraph, index) => (
              <p 
                key={index} 
                className="text-gray-700 leading-relaxed mb-5 animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100 transform transition-all duration-300 hover:scale-[1.02]">
            <h3 className="font-semibold text-green-800 mb-4 flex items-center">
              <div className="bg-green-100 p-2 rounded-full mr-3">
                <Wifi className="w-5 h-5 text-green-600" />
              </div>
              Preparation Checklist
            </h3>
            <ul className="space-y-3">
              {[
                { icon: <Wifi className="w-5 h-5" />, text: "Stable internet connection" },
                { icon: <Video className="w-5 h-5" />, text: "Working camera setup" },
                { icon: <Mic className="w-5 h-5" />, text: "Clear microphone audio" },
                { icon: <Clock className="w-5 h-5" />, text: "Quiet, well-lit space" }
              ].map((item, index) => (
                <li 
                  key={index} 
                  className="flex items-start group"
                >
                  <span className="bg-green-100 text-green-600 p-1.5 rounded-full mr-3 group-hover:bg-green-200 transition-colors">
                    {item.icon}
                  </span>
                  <span className="text-green-700 group-hover:text-green-900 transition-colors">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100 transform transition-all duration-300 hover:scale-[1.02]">
            <h3 className="font-semibold text-blue-800 mb-4 flex items-center">
              <div className="bg-blue-100 p-2 rounded-full mr-3">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              Interview Tips
            </h3>
            <ul className="space-y-3">
              {[
                "Take a moment to think before answering",
                "Speak clearly and confidently",
                "Use specific examples from your experience",
                "Maintain good posture and eye contact",
                "Be concise but thorough in responses"
              ].map((tip, index) => (
                <li 
                  key={index} 
                  className="flex items-start group"
                >
                  <span className="text-blue-500 mr-3 mt-1 group-hover:text-blue-600 transition-colors">•</span>
                  <span className="text-blue-700 group-hover:text-blue-900 transition-colors">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => onContinue(introduction)}
            className="relative px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <span>Begin Interview</span>
              <svg className="w-5 h-5 animate-bounce-horizontal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </span>
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 hover:opacity-100 transition-opacity duration-300"></span>
          </button>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
      </div>
    </div>
  );
};

export default IntroductionScreen;