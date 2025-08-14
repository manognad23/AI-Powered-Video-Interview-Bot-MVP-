import React, { useEffect } from 'react';
import { useInterview } from './hooks/useInterview';
import RoleSetup from './components/RoleSetup';
import IntroductionScreen from './components/IntroductionScreen';
import InterviewRecording from './components/InterviewRecording';
import ProcessingScreen from './components/ProcessingScreen';
import ReportScreen from './components/ReportScreen';

function App() {
  const {
    state,
    startInterview,
    setIntroduction,
    loadQuestions,
    recordResponse,
    nextQuestion,
    completeInterview,
    setReport,
    resetInterview
  } = useInterview();

  // Load questions when we have a role and are in interview stage
  useEffect(() => {
    if (state.role && state.stage === 'interview' && state.questions.length === 0) {
      loadQuestions(state.role);
    }
  }, [state.role, state.stage]);

  const handleIntroductionContinue = (introduction: string) => {
    setIntroduction(introduction);
  };

  const handleResponseRecorded = (response: any) => {
    recordResponse(response);
  };

  const handleNextQuestion = () => {
    nextQuestion();
  };

  const handleInterviewComplete = () => {
    completeInterview();
  };

  const handleProcessingComplete = (report: any) => {
    setReport(report);
  };

  const handleStartNew = () => {
    resetInterview();
  };

  // Render based on current stage
  switch (state.stage) {
    case 'setup':
      return <RoleSetup onRoleSelected={startInterview} />;
    
    case 'introduction':
      return (
        <IntroductionScreen 
          role={state.role!} 
          onContinue={handleIntroductionContinue}
        />
      );
    
    case 'interview':
      if (state.questions.length === 0) {
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading interview questions...</p>
            </div>
          </div>
        );
      }
      
      return (
        <InterviewRecording
          questions={state.questions}
          currentQuestionIndex={state.currentQuestionIndex}
          onResponseRecorded={handleResponseRecorded}
          onNextQuestion={handleNextQuestion}
          onComplete={handleInterviewComplete}
        />
      );
    
    case 'processing':
      return (
        <ProcessingScreen
          role={state.role!}
          responses={state.responses}
          onComplete={handleProcessingComplete}
        />
      );
    
    case 'report':
      return (
        <ReportScreen
          report={state.candidateReport!}
          role={state.role!}
          onStartNew={handleStartNew}
        />
      );
    
    default:
      return <RoleSetup onRoleSelected={startInterview} />;
  }
}

export default App;