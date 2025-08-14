import { useState } from 'react';
import { InterviewState, RoleDescription, InterviewQuestion, VideoResponse } from '../types';
import { AIService } from '../services/aiService';

export const useInterview = () => {
  const [state, setState] = useState<InterviewState>({
    role: null,
    introduction: '',
    questions: [],
    currentQuestionIndex: 0,
    responses: [],
    isRecording: false,
    candidateReport: null,
    stage: 'setup'
  });

  const startInterview = async (role: RoleDescription) => {
    setState(prev => ({
      ...prev,
      role,
      stage: 'introduction'
    }));
  };

  const setIntroduction = (introduction: string) => {
    setState(prev => ({
      ...prev,
      introduction,
      stage: 'interview'
    }));
  };

  const loadQuestions = async (role: RoleDescription) => {
    const aiService = AIService.getInstance();
    const questions = await aiService.generateQuestions(role);
    setState(prev => ({
      ...prev,
      questions
    }));
  };

  const recordResponse = (response: VideoResponse) => {
    setState(prev => ({
      ...prev,
      responses: [...prev.responses, response]
    }));
  };

  const nextQuestion = () => {
    setState(prev => ({
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex + 1
    }));
  };

  const completeInterview = () => {
    setState(prev => ({
      ...prev,
      stage: 'processing'
    }));
  };

  const setReport = (report: any) => {
    setState(prev => ({
      ...prev,
      candidateReport: report,
      stage: 'report'
    }));
  };

  const resetInterview = () => {
    setState({
      role: null,
      introduction: '',
      questions: [],
      currentQuestionIndex: 0,
      responses: [],
      isRecording: false,
      candidateReport: null,
      stage: 'setup'
    });
  };

  return {
    state,
    startInterview,
    setIntroduction,
    loadQuestions,
    recordResponse,
    nextQuestion,
    completeInterview,
    setReport,
    resetInterview
  };
};