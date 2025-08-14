import React, { useState, useEffect, useRef } from 'react';
import { InterviewQuestion, VideoResponse } from '../types';
import { RecordingService } from '../services/recordingService';
import { AIService } from '../services/aiService';
import { Play, Square, RotateCcw, CheckCircle, Camera, Mic, Clock } from 'lucide-react';

interface InterviewRecordingProps {
  questions: InterviewQuestion[];
  currentQuestionIndex: number;
  onResponseRecorded: (response: VideoResponse) => void;
  onNextQuestion: () => void;
  onComplete: () => void;
}

const InterviewRecording: React.FC<InterviewRecordingProps> = ({
  questions,
  currentQuestionIndex,
  onResponseRecorded,
  onNextQuestion,
  onComplete
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasPermissions, setHasPermissions] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const recordingService = useRef(new RecordingService());
  const timerRef = useRef<NodeJS.Timeout>();

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  useEffect(() => {
    checkPermissions();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const checkPermissions = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setHasPermissions(true);
    } catch (error) {
      console.error('Permission denied:', error);
      alert('Please allow camera and microphone access to continue with the interview.');
    }
  };

  const startRecording = async () => {
    try {
      await recordingService.current.startRecording();
      setIsRecording(true);
      setRecordingTime(0);
      
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      const stream = recordingService.current.getStream();
      if (videoRef.current && stream) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Failed to start recording. Please check your camera and microphone.');
    }
  };

  const stopRecording = async () => {
    try {
      const blob = await recordingService.current.stopRecording();
      setIsRecording(false);
      setRecordedBlob(blob);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      if (videoRef.current) {
        videoRef.current.srcObject = null;
        videoRef.current.src = URL.createObjectURL(blob);
      }
    } catch (error) {
      console.error('Error stopping recording:', error);
    }
  };

  const retakeRecording = () => {
    setRecordedBlob(null);
    setRecordingTime(0);
    checkPermissions();
  };

  const submitResponse = async () => {
    if (!recordedBlob) return;

    setIsTranscribing(true);
    
    try {
      const aiService = AIService.getInstance();
      const transcript = await aiService.transcribeAudio(recordedBlob);
      
      const response: VideoResponse = {
        questionId: currentQuestion.id,
        videoBlob: recordedBlob,
        transcript,
        duration: recordingTime
      };

      onResponseRecorded(response);
      
      if (isLastQuestion) {
        onComplete();
      } else {
        onNextQuestion();
        setRecordedBlob(null);
        setRecordingTime(0);
        checkPermissions();
      }
    } catch (error) {
      console.error('Error transcribing response:', error);
      alert('Error processing your response. Please try again.');
    } finally {
      setIsTranscribing(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!hasPermissions) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center px-4 animate-fadeIn">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-2xl w-full text-center transform transition-all duration-500 hover:scale-[1.02]">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-red-500 to-pink-500 rounded-full p-4 mb-6 shadow-lg">
            <Camera className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            Camera & Microphone Access Required
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Please allow access to your camera and microphone to continue with the interview.
          </p>
          <button
            onClick={checkPermissions}
            className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 font-medium text-lg"
          >
            Grant Access
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-8 px-4 animate-fadeIn">
      <div className="max-w-6xl mx-auto">
        {/* Progress Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 transform transition-all duration-300 hover:shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-sm bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-3 py-1 rounded-full font-medium">
              {currentQuestion.category}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Question Panel */}
          <div className="bg-white rounded-3xl shadow-xl p-8 transform transition-all duration-300 hover:shadow-2xl">
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full p-2 shadow-inner">
                  <span className="text-blue-600 font-bold text-lg">Q{currentQuestionIndex + 1}</span>
                </div>
                <span className="text-sm text-purple-800 bg-purple-100 px-4 py-1.5 rounded-full font-medium">
                  {currentQuestion.category}
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-6 leading-tight">
                {currentQuestion.question}
              </h2>
              
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100 shadow-inner">
                <div className="flex items-center space-x-3 text-blue-700">
                  <Clock className="w-5 h-5" />
                  <span className="text-sm font-medium">
                    Suggested time: ~{Math.floor(currentQuestion.expectedDuration / 60)} minutes
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <h3 className="font-semibold text-gray-800 text-lg flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
                Tips for your response:
              </h3>
              <ul className="space-y-3 text-gray-700">
                {[
                  "Take a moment to think before you start recording",
                  "Speak clearly and maintain eye contact with the camera",
                  "Provide specific examples when possible",
                  "You can retake your recording if needed"
                ].map((tip, index) => (
                  <li key={index} className="flex items-start group">
                    <span className="text-blue-500 mr-3 mt-1 group-hover:scale-125 transition-transform">•</span>
                    <span className="group-hover:text-gray-900 transition-colors">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Video Recording Panel */}
          <div className="bg-white rounded-3xl shadow-xl p-8 transform transition-all duration-300 hover:shadow-2xl">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="w-3 h-3 bg-purple-500 rounded-full mr-2 animate-pulse"></span>
                Your Response
              </h3>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className={`p-1.5 rounded-full ${hasPermissions ? 'bg-green-100' : 'bg-red-100'}`}>
                    <Camera className={`w-5 h-5 ${hasPermissions ? 'text-green-600' : 'text-red-600'}`} />
                  </div>
                  <span className={`text-sm font-medium ${hasPermissions ? 'text-green-700' : 'text-red-700'}`}>
                    {hasPermissions ? 'Camera Ready' : 'Camera Not Available'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`p-1.5 rounded-full ${hasPermissions ? 'bg-green-100' : 'bg-red-100'}`}>
                    <Mic className={`w-5 h-5 ${hasPermissions ? 'text-green-600' : 'text-red-600'}`} />
                  </div>
                  <span className={`text-sm font-medium ${hasPermissions ? 'text-green-700' : 'text-red-700'}`}>
                    {hasPermissions ? 'Microphone Ready' : 'Microphone Not Available'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden aspect-video shadow-lg transform transition-transform duration-500 hover:scale-[1.01]">
                <video
                  ref={videoRef}
                  autoPlay
                  muted={!recordedBlob}
                  controls={!!recordedBlob}
                  className="w-full h-full object-cover"
                />
                {isRecording && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-1.5 rounded-full text-sm font-medium flex items-center space-x-2 animate-pulse">
                    <div className="w-2.5 h-2.5 bg-white rounded-full" />
                    <span>REC {formatTime(recordingTime)}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-5">
              {!recordedBlob ? (
                <div className="flex space-x-4">
                  {!isRecording ? (
                    <button
                      onClick={startRecording}
                      className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-4 rounded-xl font-semibold hover:from-red-600 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3 transform hover:-translate-y-1"
                    >
                      <div className="bg-white/20 p-1.5 rounded-full">
                        <Play className="w-5 h-5" />
                      </div>
                      <span className="text-lg">Start Recording</span>
                    </button>
                  ) : (
                    <button
                      onClick={stopRecording}
                      className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 text-white px-6 py-4 rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3 transform hover:-translate-y-1"
                    >
                      <div className="bg-white/20 p-1.5 rounded-full">
                        <Square className="w-5 h-5" />
                      </div>
                      <span className="text-lg">Stop Recording</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-3 bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-100">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <span className="font-medium text-green-700 text-lg">
                      Recording complete ({formatTime(recordingTime)})
                    </span>
                  </div>
                  
                  <div className="flex space-x-4">
                    <button
                      onClick={retakeRecording}
                      className="flex-1 border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 transform hover:-translate-y-0.5"
                    >
                      <RotateCcw className="w-5 h-5" />
                      <span>Retake</span>
                    </button>
                    <button
                      onClick={submitResponse}
                      disabled={isTranscribing}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-md"
                    >
                      {isTranscribing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-5 h-5" />
                          <span>{isLastQuestion ? 'Complete Interview' : 'Next Question'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add some animated background elements for visual interest */}
      <div className="fixed -bottom-20 -left-20 w-64 h-64 rounded-full bg-blue-200 opacity-10 blur-3xl -z-10 animate-float"></div>
      <div className="fixed -top-20 -right-20 w-72 h-72 rounded-full bg-purple-200 opacity-10 blur-3xl -z-10 animate-float-delayed"></div>
    </div>
  );
};

export default InterviewRecording;