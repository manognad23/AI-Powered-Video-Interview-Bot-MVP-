import { RoleDescription, InterviewQuestion, SkillEvaluation, CandidateReport } from '../types';

// Mock AI service to simulate OpenAI/other AI providers
export class AIService {
  private static instance: AIService;

  public static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  async generateIntroduction(role: RoleDescription): Promise<string> {
    // Simulate API call delay
    await this.delay(2000);
    
    return `Hello and welcome to your ${role.title} interview! I'm an AI-powered interview assistant, and I'm excited to learn more about your qualifications for this ${role.level}-level position.

During this interview, I'll be asking you ${this.getQuestionCount(role.level)} questions that are specifically tailored to the ${role.title} role. Each question is designed to assess different aspects of your skills and experience.

You'll have time to think about each question before recording your response. Please speak clearly and take your time to provide comprehensive answers. The entire process should take approximately ${this.getEstimatedDuration(role.level)} minutes.

Let's begin when you're ready!`;
  }

  async generateQuestions(role: RoleDescription): Promise<InterviewQuestion[]> {
    // Simulate API call delay
    await this.delay(3000);
    
    const questionTemplates = this.getQuestionTemplates(role);
    return questionTemplates.map((template, index) => ({
      id: `q-${index + 1}`,
      question: template.question,
      category: template.category,
      expectedDuration: template.expectedDuration
    }));
  }

  async transcribeAudio(audioBlob: Blob): Promise<string> {
    // Simulate speech-to-text processing
    await this.delay(1500);
    
    // Mock transcription based on duration
    const duration = audioBlob.size / 1000; // Rough estimate
    
    const mockTranscripts = [
      "I have over three years of experience working with React and JavaScript. In my previous role at TechCorp, I led the development of a customer dashboard that improved user engagement by 40%. I'm particularly skilled in component-based architecture and state management using Redux.",
      
      "One of my most challenging projects was rebuilding our legacy system from scratch. We had tight deadlines and had to maintain backward compatibility. I broke down the project into smaller milestones, collaborated closely with the QA team, and implemented automated testing to ensure reliability.",
      
      "I stay current with technology trends by following industry blogs, participating in developer communities, and working on personal projects. I recently completed a certification in cloud architecture and have been experimenting with serverless technologies in my spare time.",
      
      "My approach to problem-solving involves first understanding the root cause, researching potential solutions, and then implementing the most efficient approach. I believe in writing clean, maintainable code and always consider the long-term implications of technical decisions.",
      
      "I thrive in collaborative environments and have experience mentoring junior developers. I believe clear communication is essential, especially when working on complex technical challenges. I'm comfortable presenting technical concepts to both technical and non-technical stakeholders."
    ];
    
    return mockTranscripts[Math.floor(Math.random() * mockTranscripts.length)];
  }

  async generateEvaluation(role: RoleDescription, responses: { question: string; transcript: string }[]): Promise<CandidateReport> {
    // Simulate comprehensive AI analysis
    await this.delay(4000);
    
    const skillEvaluations: SkillEvaluation[] = this.generateSkillEvaluations(role, responses);
    const overallScore = this.calculateOverallScore(skillEvaluations);
    
    return {
      candidateName: "Candidate", // In real app, this would be collected
      roleTitle: role.title,
      overallScore,
      skillEvaluations,
      summary: this.generateSummary(role, overallScore, skillEvaluations),
      strengths: this.generateStrengths(skillEvaluations),
      areasForImprovement: this.generateAreasForImprovement(skillEvaluations),
      recommendation: this.getRecommendation(overallScore)
    };
  }

  private async delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private getQuestionCount(level: string): number {
    switch (level) {
      case 'junior': return 5;
      case 'mid': return 6;
      case 'senior': return 7;
      case 'lead': return 7;
      default: return 6;
    }
  }

  private getEstimatedDuration(level: string): number {
    return this.getQuestionCount(level) * 3; // 3 minutes per question average
  }

  private getQuestionTemplates(role: RoleDescription) {
    const baseQuestions = [
      {
        question: `Tell me about your experience with ${this.extractTechStack(role.description)} and how it relates to this ${role.title} position.`,
        category: "Technical Experience",
        expectedDuration: 180
      },
      {
        question: "Describe a challenging technical problem you've solved recently. What was your approach and what was the outcome?",
        category: "Problem Solving",
        expectedDuration: 200
      },
      {
        question: "How do you stay current with technology trends and continue learning in your field?",
        category: "Continuous Learning",
        expectedDuration: 120
      },
      {
        question: "Walk me through your development process from requirement gathering to deployment.",
        category: "Process & Methodology",
        expectedDuration: 180
      },
      {
        question: "Tell me about a time when you had to collaborate with team members to achieve a common goal.",
        category: "Collaboration",
        expectedDuration: 150
      }
    ];

    const levelSpecificQuestions = this.getLevelSpecificQuestions(role.level);
    return [...baseQuestions, ...levelSpecificQuestions].slice(0, this.getQuestionCount(role.level));
  }

  private getLevelSpecificQuestions(level: string) {
    switch (level) {
      case 'junior':
        return [
          {
            question: "What interests you most about this role and how does it align with your career goals?",
            category: "Career Development",
            expectedDuration: 120
          }
        ];
      case 'mid':
        return [
          {
            question: "Describe a time when you had to learn a new technology quickly for a project.",
            category: "Adaptability",
            expectedDuration: 150
          }
        ];
      case 'senior':
        return [
          {
            question: "How do you approach mentoring junior developers and sharing knowledge within your team?",
            category: "Leadership",
            expectedDuration: 180
          },
          {
            question: "Describe your experience with system architecture and scalability considerations.",
            category: "System Design",
            expectedDuration: 200
          }
        ];
      case 'lead':
        return [
          {
            question: "How do you balance technical debt with feature development in project planning?",
            category: "Technical Leadership",
            expectedDuration: 200
          },
          {
            question: "Describe your approach to building and leading high-performing development teams.",
            category: "Team Leadership",
            expectedDuration: 180
          }
        ];
      default:
        return [];
    }
  }

  private extractTechStack(description: string): string {
    const techKeywords = ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'Java', 'AWS', 'Docker', 'Kubernetes'];
    const found = techKeywords.filter(tech => description.toLowerCase().includes(tech.toLowerCase()));
    return found.length > 0 ? found.join(', ') : 'relevant technologies';
  }

  private generateSkillEvaluations(role: RoleDescription, responses: { question: string; transcript: string }[]): SkillEvaluation[] {
    const coreSkills = [
      'Technical Competency',
      'Problem Solving',
      'Communication',
      'Collaboration',
      'Adaptability'
    ];

    const levelSkills = role.level === 'senior' || role.level === 'lead' 
      ? ['Leadership', 'Mentoring', 'System Design']
      : [];

    return [...coreSkills, ...levelSkills].map(skill => ({
      skill,
      rating: Math.floor(Math.random() * 4) + 6, // 6-9 range for realistic scores
      feedback: this.generateSkillFeedback(skill)
    }));
  }

  private generateSkillFeedback(skill: string): string {
    const feedbackMap: { [key: string]: string[] } = {
      'Technical Competency': [
        'Demonstrates solid understanding of core technologies and frameworks.',
        'Shows good grasp of best practices and coding standards.',
        'Articulates technical concepts clearly with practical examples.'
      ],
      'Problem Solving': [
        'Shows systematic approach to breaking down complex problems.',
        'Demonstrates creative thinking and multiple solution perspectives.',
        'Good analytical skills with focus on root cause identification.'
      ],
      'Communication': [
        'Explains technical concepts clearly and concisely.',
        'Good storytelling ability when describing past experiences.',
        'Shows confidence in verbal communication skills.'
      ],
      'Leadership': [
        'Demonstrates experience in guiding team decisions.',
        'Shows ability to mentor and develop junior team members.',
        'Good understanding of team dynamics and motivation.'
      ]
    };

    const options = feedbackMap[skill] || ['Shows competency in this area with room for growth.'];
    return options[Math.floor(Math.random() * options.length)];
  }

  private calculateOverallScore(evaluations: SkillEvaluation[]): number {
    const average = evaluations.reduce((sum, evaluation) => sum + evaluation.rating, 0) / evaluations.length;
    return Math.round(average * 10) / 10; // Round to 1 decimal
  }

  private generateSummary(role: RoleDescription, score: number, evaluations: SkillEvaluation[]): string {
    const performance = score >= 8 ? 'excellent' : score >= 7 ? 'strong' : score >= 6 ? 'good' : 'adequate';
    
    return `The candidate demonstrated ${performance} performance during the ${role.title} interview, achieving an overall score of ${score}/10. They showed particular strength in technical competency and problem-solving abilities. Their responses indicate a good understanding of the role requirements and relevant industry experience. The candidate appears to be a ${this.getRecommendation(score) === 'strong_hire' ? 'strong' : 'viable'} fit for this ${role.level}-level position.`;
  }

  private generateStrengths(evaluations: SkillEvaluation[]): string[] {
    return evaluations
      .filter(evaluation => evaluation.rating >= 8)
      .map(evaluation => `Strong ${evaluation.skill.toLowerCase()} demonstrated through detailed responses`)
      .slice(0, 3);
  }

  private generateAreasForImprovement(evaluations: SkillEvaluation[]): string[] {
    return evaluations
      .filter(evaluation => evaluation.rating < 7)
      .map(evaluation => `Could benefit from further development in ${evaluation.skill.toLowerCase()}`)
      .slice(0, 2);
  }

  private getRecommendation(score: number): 'strong_hire' | 'hire' | 'maybe' | 'no_hire' {
    if (score >= 8.5) return 'strong_hire';
    if (score >= 7.5) return 'hire';
    if (score >= 6.5) return 'maybe';
    return 'no_hire';
  }
}