import React, { useEffect, useState } from 'react';
import { RoleDescription, VideoResponse } from '../types';
import { AIService } from '../services/aiService';
import { Brain, FileText, BarChart, CheckCircle, Loader } from 'lucide-react';

interface ProcessingScreenProps {
  role: RoleDescription;
  responses: VideoResponse[];
  onComplete: (report: any) => void;
}

const ProcessingScreen: React.FC<ProcessingScreenProps> = ({ role, responses, onComplete }) => {
  const [processingSteps, setProcessingSteps] = useState([
    { text: 'Analyzing video responses', icon: FileText, completed: false },
    { text: 'Processing speech transcriptions', icon: Brain, completed: false },
    { text: 'Evaluating technical competency', icon: BarChart, completed: false },
    { text: 'Generating skill assessments', icon: BarChart, completed: false },
    { text: 'Creating comprehensive report', icon: FileText, completed: false }
  ]);
  
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    processInterview();
  }, []);

  const processInterview = async () => {
    try {
      const aiService = AIService.getInstance();
      const steps = [...processingSteps];

      // Simulate progressive processing steps
      for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 1200 + Math.random() * 800));
        steps[i].completed = true;
        setProcessingSteps([...steps]);
        setCurrentStep(i + 1);
      }

      // Generate the actual evaluation
      const questionResponsePairs = responses.map(response => {
        const question = response.questionId; // In real app, you'd look up the actual question
        return {
          question: question,
          transcript: response.transcript
        };
      });

      const report = await aiService.generateEvaluation(role, questionResponsePairs);
      onComplete(report);
    } catch (error) {
      console.error('Error processing interview:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className="bg-blue-100 rounded-full p-6 inline-block mb-4">
            <Brain className="w-12 h-12 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Processing Your Interview</h2>
          <p className="text-gray-600">
            Our AI is analyzing your responses and generating a comprehensive evaluation
          </p>
        </div>

        <div className="space-y-6">
          {processingSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep && !step.completed;
            
            return (
              <div key={index} className="flex items-center space-x-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                  step.completed 
                    ? 'bg-green-100' 
                    : isActive 
                      ? 'bg-blue-100' 
                      : 'bg-gray-100'
                }`}>
                  {step.completed ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : isActive ? (
                    <Loader className="w-6 h-6 text-blue-600 animate-spin" />
                  ) : (
                    <Icon className="w-6 h-6 text-gray-400" />
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className={`font-medium ${
                    step.completed 
                      ? 'text-green-700' 
                      : isActive 
                        ? 'text-blue-700' 
                        : 'text-gray-500'
                  }`}>
                    {step.text}
                  </h3>
                  
                  {isActive && (
                    <div className="mt-2">
                      <div className="w-full bg-blue-200 rounded-full h-1">
                        <div className="bg-blue-600 h-1 rounded-full animate-pulse w-3/4" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 bg-blue-50 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-3">What's being analyzed:</h3>
          <ul className="space-y-2 text-blue-800 text-sm">
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              Technical knowledge and problem-solving approach
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              Communication skills and clarity of explanations
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              Leadership potential and collaboration abilities
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              Cultural fit and growth mindset indicators
            </li>
          </ul>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            This usually takes 2-3 minutes to complete
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProcessingScreen;