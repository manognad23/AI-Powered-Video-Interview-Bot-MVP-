import React, { useState } from 'react';
import { CandidateReport, RoleDescription } from '../types';
import { 
  User, 
  Award, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Star,
  Download,
  Send,
  BarChart3,
  Target
} from 'lucide-react';

interface ReportScreenProps {
  report: CandidateReport;
  role: RoleDescription;
  onStartNew: () => void;
}

const ReportScreen: React.FC<ReportScreenProps> = ({ report, role, onStartNew }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'details'>('overview');

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'strong_hire': return 'text-green-600 bg-green-100';
      case 'hire': return 'text-blue-600 bg-blue-100';
      case 'maybe': return 'text-yellow-600 bg-yellow-100';
      case 'no_hire': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRecommendationText = (recommendation: string) => {
    switch (recommendation) {
      case 'strong_hire': return 'Strong Hire';
      case 'hire': return 'Hire';
      case 'maybe': return 'Maybe';
      case 'no_hire': return 'No Hire';
      default: return 'Pending';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 7) return 'text-blue-600';
    if (score >= 6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating / 2) 
            ? 'text-yellow-400 fill-current' 
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 rounded-full p-4">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{report.candidateName} Interview Report</h1>
                <p className="text-gray-600">Position: {report.roleTitle}</p>
                <p className="text-sm text-gray-500">Generated on {new Date().toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="text-right">
              <div className={`inline-flex items-center px-4 py-2 rounded-xl font-semibold text-lg ${getRecommendationColor(report.recommendation)}`}>
                <Award className="w-5 h-5 mr-2" />
                {getRecommendationText(report.recommendation)}
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-gray-900">
                  <span className={getScoreColor(report.overallScore)}>{report.overallScore}</span>
                  <span className="text-gray-400">/10</span>
                </span>
                <p className="text-sm text-gray-500">Overall Score</p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'skills', label: 'Skills Analysis', icon: Target },
              { id: 'details', label: 'Detailed Feedback', icon: User }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'overview' && (
              <>
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Executive Summary</h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed">{report.summary}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="bg-green-100 rounded-lg p-2">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">Key Strengths</h3>
                    </div>
                    {report.strengths.length > 0 ? (
                      <ul className="space-y-3">
                        {report.strengths.map((strength, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{strength}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-500 italic">No specific strengths identified in this evaluation.</p>
                    )}
                  </div>

                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="bg-yellow-100 rounded-lg p-2">
                        <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">Areas for Growth</h3>
                    </div>
                    {report.areasForImprovement.length > 0 ? (
                      <ul className="space-y-3">
                        {report.areasForImprovement.map((area, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{area}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-500 italic">No specific areas for improvement identified.</p>
                    )}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'skills' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Skills Evaluation</h2>
                <div className="space-y-6">
                  {report.skillEvaluations.map((skill, index) => (
                    <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-gray-900">{skill.skill}</h3>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1">
                            {renderStars(skill.rating)}
                          </div>
                          <span className="text-lg font-bold text-gray-700">{skill.rating}/10</span>
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-500 ${
                              skill.rating >= 8 ? 'bg-green-500' :
                              skill.rating >= 6 ? 'bg-blue-500' :
                              skill.rating >= 4 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${(skill.rating / 10) * 100}%` }}
                          />
                        </div>
                      </div>
                      
                      <p className="text-gray-600">{skill.feedback}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Detailed Analysis</h2>
                <div className="space-y-8">
                  {report.skillEvaluations.map((skill, index) => (
                    <div key={index} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-gray-900">{skill.skill}</h3>
                        <span className="text-2xl font-bold text-blue-600">{skill.rating}/10</span>
                      </div>
                      <div className="prose prose-gray max-w-none">
                        <p className="text-gray-700">{skill.feedback}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-3 rounded-xl hover:bg-blue-700 transition-colors">
                  <Download className="w-4 h-4" />
                  <span>Download Report</span>
                </button>
                <button className="w-full flex items-center justify-center space-x-2 border-2 border-gray-300 text-gray-700 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <Send className="w-4 h-4" />
                  <span>Share Report</span>
                </button>
                <button 
                  onClick={onStartNew}
                  className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-3 rounded-xl hover:bg-green-700 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>New Interview</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Interview Metrics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Questions Answered</span>
                  <span className="font-semibold text-gray-900">{report.skillEvaluations.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Overall Score</span>
                  <span className={`font-semibold ${getScoreColor(report.overallScore)}`}>
                    {report.overallScore}/10
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Recommendation</span>
                  <span className={`font-semibold px-2 py-1 rounded-full text-xs ${getRecommendationColor(report.recommendation)}`}>
                    {getRecommendationText(report.recommendation)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Role Information</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Position</span>
                  <p className="font-semibold text-gray-900">{role.title}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Level</span>
                  <p className="font-semibold text-gray-900 capitalize">{role.level}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Requirements</span>
                  <p className="text-sm text-gray-700">{role.requirements.length} key requirements evaluated</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportScreen;