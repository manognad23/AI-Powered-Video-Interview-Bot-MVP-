import React, { useState } from 'react';
import { RoleDescription } from '../types';
import { mockRoles } from '../data/mockRoles';
import { Briefcase, Users, Award, Rocket, Plus, X, ChevronRight, Zap, Cpu, Code, Database } from 'lucide-react';

interface RoleSetupProps {
  onRoleSelected: (role: RoleDescription) => void;
}

const RoleSetup: React.FC<RoleSetupProps> = ({ onRoleSelected }) => {
  const [selectedRole, setSelectedRole] = useState<RoleDescription | null>(null);
  const [customRole, setCustomRole] = useState<RoleDescription>({
    title: '',
    description: '',
    requirements: [],
    level: 'mid'
  });
  const [useCustomRole, setUseCustomRole] = useState(false);
  const [newRequirement, setNewRequirement] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const handleStartInterview = () => {
    const role = useCustomRole ? customRole : selectedRole;
    if (role && role.title && role.description) {
      setIsAnimating(true);
      setTimeout(() => onRoleSelected(role), 500);
    }
  };

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setCustomRole(prev => ({
        ...prev,
        requirements: [...prev.requirements, newRequirement.trim()]
      }));
      setNewRequirement('');
    }
  };

  const removeRequirement = (index: number) => {
    setCustomRole(prev => ({
      ...prev,
      requirements: prev.requirements.filter((_, i) => i !== index)
    }));
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'junior': return <Users className="w-5 h-5" />;
      case 'mid': return <Briefcase className="w-5 h-5" />;
      case 'senior': return <Award className="w-5 h-5" />;
      case 'lead': return <Rocket className="w-5 h-5" />;
      default: return <Briefcase className="w-5 h-5" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'junior': return 'bg-emerald-500/10 text-emerald-400 border-emerald-400/30';
      case 'mid': return 'bg-blue-500/10 text-blue-400 border-blue-400/30';
      case 'senior': return 'bg-purple-500/10 text-purple-400 border-purple-400/30';
      case 'lead': return 'bg-rose-500/10 text-rose-400 border-rose-400/30';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-400/30';
    }
  };

  const isReadyToStart = useCustomRole 
    ? customRole.title && customRole.description 
    : selectedRole !== null;

  return (
    <div className={`min-h-screen bg-gray-950 text-gray-100 transition-all duration-500 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
      {/* Animated grid background */}
      <div className="fixed inset-0 overflow-hidden z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/0 via-gray-950/70 to-gray-950"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_800px_at_50%_50%,rgba(101,117,255,0.15),transparent)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full mb-6 shadow-lg shadow-blue-500/20">
            <Zap className="w-5 h-5 mr-2" />
            <span>AI INTERVIEW PLATFORM</span>
          </div>
          <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 mb-4">
            Role Selection Matrix
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Configure your target position to initialize the AI interview simulation
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
          {/* Tab Selector */}
          <div className="flex border-b border-gray-800">
            <button
              onClick={() => setUseCustomRole(false)}
              className={`flex-1 py-6 font-medium text-lg transition-all duration-300 relative ${
                !useCustomRole 
                  ? 'text-white' 
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <div className="relative z-10 flex items-center justify-center space-x-2">
                <Cpu className="w-5 h-5" />
                <span>Template Roles</span>
              </div>
              {!useCustomRole && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500"></div>
              )}
            </button>
            <button
              onClick={() => setUseCustomRole(true)}
              className={`flex-1 py-6 font-medium text-lg transition-all duration-300 relative ${
                useCustomRole 
                  ? 'text-white' 
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <div className="relative z-10 flex items-center justify-center space-x-2">
                <Code className="w-5 h-5" />
                <span>Custom Role</span>
              </div>
              {useCustomRole && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500"></div>
              )}
            </button>
          </div>

          {/* Content Area */}
          <div className="p-8">
            {!useCustomRole ? (
              <div className="animate-fadeIn">
                <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
                  <span className="w-3 h-3 bg-purple-500 rounded-full mr-3 animate-pulse"></span>
                  Select from Predefined Matrices
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockRoles.map((role, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedRole(role)}
                      className={`p-6 border rounded-xl cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-gray-600 group ${
                        selectedRole === role
                          ? 'border-blue-500/50 bg-gray-800/50 shadow-lg'
                          : 'border-gray-700 hover:bg-gray-800/30'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className={`p-3 rounded-lg ${getLevelColor(role.level)} border`}>
                            {getLevelIcon(role.level)}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                              {role.title}
                            </h3>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mt-2 ${getLevelColor(role.level)} border`}>
                              {role.level.charAt(0).toUpperCase() + role.level.slice(1)}
                            </span>
                          </div>
                        </div>
                        {selectedRole === role && (
                          <div className="bg-green-500/10 text-green-400 p-1.5 rounded-full border border-green-500/30">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                          </div>
                        )}
                      </div>
                      <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition-colors">
                        {role.description}
                      </p>
                      <div className="space-y-2">
                        <h4 className="font-medium text-gray-300">Core Requirements:</h4>
                        <ul className="space-y-2">
                          {role.requirements.slice(0, 3).map((req, reqIndex) => (
                            <li key={reqIndex} className="flex items-start">
                              <span className="text-blue-400 mr-2">▹</span>
                              <span className="text-gray-400">{req}</span>
                            </li>
                          ))}
                          {role.requirements.length > 3 && (
                            <li className="text-gray-500 text-sm">
                              +{role.requirements.length - 3} additional parameters
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="animate-fadeIn">
                <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
                  <span className="w-3 h-3 bg-blue-500 rounded-full mr-3 animate-pulse"></span>
                  Custom Role Configuration
                </h2>
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="animate-fadeIn">
                      <label className="block text-sm font-semibold text-gray-300 mb-3">
                        ROLE TITLE *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={customRole.title}
                          onChange={(e) => setCustomRole(prev => ({ ...prev, title: e.target.value }))}
                          className="w-full px-5 py-3.5 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 placeholder-gray-500"
                          placeholder="Senior Quantum Developer"
                        />
                        <div className="absolute right-3 top-3.5 text-gray-500">
                          <Database className="w-5 h-5" />
                        </div>
                      </div>
                    </div>

                    <div className="animate-fadeIn" style={{ animationDelay: '100ms' }}>
                      <label className="block text-sm font-semibold text-gray-300 mb-3">
                        EXPERIENCE LEVEL
                      </label>
                      <select
                        value={customRole.level}
                        onChange={(e) => setCustomRole(prev => ({ ...prev, level: e.target.value as any }))}
                        className="w-full px-5 py-3.5 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 appearance-none"
                      >
                        <option value="junior">Junior</option>
                        <option value="mid">Mid-Level</option>
                        <option value="senior">Senior</option>
                        <option value="lead">Lead</option>
                      </select>
                    </div>

                    <div className="animate-fadeIn" style={{ animationDelay: '200ms' }}>
                      <label className="block text-sm font-semibold text-gray-300 mb-3">
                        ROLE DESCRIPTION *
                      </label>
                      <textarea
                        value={customRole.description}
                        onChange={(e) => setCustomRole(prev => ({ ...prev, description: e.target.value }))}
                        rows={5}
                        className="w-full px-5 py-3.5 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 placeholder-gray-500"
                        placeholder="Describe the quantum parameters and expected performance metrics..."
                      />
                    </div>
                  </div>

                  <div className="animate-fadeIn" style={{ animationDelay: '300ms' }}>
                    <label className="block text-sm font-semibold text-gray-300 mb-3">
                      CORE REQUIREMENTS
                    </label>
                    <div className="flex space-x-3 mb-4">
                      <input
                        type="text"
                        value={newRequirement}
                        onChange={(e) => setNewRequirement(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addRequirement()}
                        className="flex-1 px-5 py-3.5 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 placeholder-gray-500"
                        placeholder="Add requirement parameter..."
                      />
                      <button
                        onClick={addRequirement}
                        className="px-5 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-blue-500/20 flex items-center justify-center"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    {customRole.requirements.length > 0 && (
                      <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                        {customRole.requirements.map((req, index) => (
                          <div 
                            key={index} 
                            className="flex items-center justify-between bg-gray-800/50 px-5 py-3.5 rounded-xl border border-gray-700 group transition-all duration-300 hover:border-gray-600"
                          >
                            <span className="text-gray-300">{req}</span>
                            <button
                              onClick={() => removeRequirement(index)}
                              className="text-rose-400 hover:text-rose-300 transition-colors duration-300 opacity-0 group-hover:opacity-100"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Start Button */}
            <div className="mt-12 text-center animate-fadeIn" style={{ animationDelay: '400ms' }}>
              <button
                onClick={handleStartInterview}
                disabled={!isReadyToStart}
                className={`relative px-12 py-5 rounded-xl font-bold text-lg transition-all duration-300 ${
                  isReadyToStart
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-xl hover:shadow-blue-500/30'
                    : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                }`}
              >
                <span className="relative z-10 flex items-center justify-center space-x-3">
                  <span>{isReadyToStart ? 'INITIALIZE INTERVIEW SEQUENCE' : 'SELECT CONFIGURATION'}</span>
                  {isReadyToStart && (
                    <div className="flex items-center justify-center w-6 h-6 bg-white/20 rounded-full">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}
                </span>
                {isReadyToStart && (
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 hover:opacity-100 transition-opacity duration-300"></span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Animated elements */}
      <div className="fixed top-1/4 left-1/4 w-32 h-32 rounded-full bg-blue-500/10 blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="fixed bottom-1/3 right-1/3 w-40 h-40 rounded-full bg-purple-500/10 blur-3xl -z-10 animate-pulse-slow-delayed"></div>
    </div>
  );
};

export default RoleSetup;