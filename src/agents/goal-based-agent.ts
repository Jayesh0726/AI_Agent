// Goal-Based Agent System
// This agent identifies user goals, creates action plans, and provides guidance based on Bhagavad Gita

import { 
  GITA_CHAPTERS, 
  KEY_VERSES, 
  LIFE_PROBLEM_GUIDANCE, 
  SPIRITUAL_PRACTICES,
  DIVINE_QUALITIES 
} from '../knowledge/bhagavad-gita-knowledge';

export interface UserGoal {
  id: string;
  type: 'immediate' | 'short-term' | 'long-term' | 'spiritual';
  description: string;
  category: string;
  priority: number;
  status: 'identified' | 'in-progress' | 'completed';
}

export interface ConversationContext {
  userId: string;
  goals: UserGoal[];
  currentProblem?: string;
  emotionalState?: string;
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
  guidanceProvided: string[];
}

export class GoalBasedAgent {
  private context: ConversationContext;

  constructor(userId: string) {
    this.context = {
      userId,
      goals: [],
      conversationHistory: [],
      guidanceProvided: []
    };
  }

  /**
   * Analyze user input to identify goals and problems
   */
  analyzeUserInput(userMessage: string): {
    problemCategory: string | null;
    detectedGoals: string[];
    emotionalState: string | null;
    needsSupport: boolean;
  } {
    const lowerMessage = userMessage.toLowerCase();
    
    // Detect problem categories
    let problemCategory: string | null = null;
    if (this.containsKeywords(lowerMessage, ['anxious', 'worried', 'fear', 'scared', 'nervous'])) {
      problemCategory = 'anxiety_fear';
    } else if (this.containsKeywords(lowerMessage, ['angry', 'frustrated', 'annoyed', 'irritated'])) {
      problemCategory = 'anger_frustration';
    } else if (this.containsKeywords(lowerMessage, ['failed', 'disappointed', 'unsuccessful', 'loss'])) {
      problemCategory = 'failure_disappointment';
    } else if (this.containsKeywords(lowerMessage, ['relationship', 'family', 'friend', 'conflict'])) {
      problemCategory = 'relationships';
    } else if (this.containsKeywords(lowerMessage, ['purpose', 'meaning', 'why', 'direction', 'lost'])) {
      problemCategory = 'purpose_meaning';
    } else if (this.containsKeywords(lowerMessage, ['stress', 'overwhelm', 'pressure', 'burden'])) {
      problemCategory = 'stress_overwhelm';
    } else if (this.containsKeywords(lowerMessage, ['doubt', 'confidence', 'insecure', 'worthy'])) {
      problemCategory = 'self_doubt';
    } else if (this.containsKeywords(lowerMessage, ['addiction', 'attached', 'dependent', 'habit'])) {
      problemCategory = 'addiction_attachment';
    } else if (this.containsKeywords(lowerMessage, ['confused', 'decision', 'choice', 'unclear'])) {
      problemCategory = 'confusion_decisions';
    } else if (this.containsKeywords(lowerMessage, ['grief', 'death', 'loss', 'mourning'])) {
      problemCategory = 'grief_loss';
    }

    // Detect goals
    const detectedGoals: string[] = [];
    if (this.containsKeywords(lowerMessage, ['want to', 'need to', 'help me', 'how can i'])) {
      const goalMatch = lowerMessage.match(/(?:want to|need to|help me|how (?:can|do) i)(.*?)(?:\.|$|\?)/);
      if (goalMatch) {
        detectedGoals.push(goalMatch[1].trim());
      }
    }

    // Detect emotional state
    let emotionalState: string | null = null;
    if (this.containsKeywords(lowerMessage, ['sad', 'depressed', 'down', 'unhappy'])) {
      emotionalState = 'sad';
    } else if (this.containsKeywords(lowerMessage, ['angry', 'furious', 'mad'])) {
      emotionalState = 'angry';
    } else if (this.containsKeywords(lowerMessage, ['anxious', 'worried', 'nervous'])) {
      emotionalState = 'anxious';
    } else if (this.containsKeywords(lowerMessage, ['confused', 'lost', 'uncertain'])) {
      emotionalState = 'confused';
    }

    const needsSupport = problemCategory !== null || emotionalState !== null;

    return { problemCategory, detectedGoals, emotionalState, needsSupport };
  }

  /**
   * Generate goal-based guidance system prompt
   */
  generateSystemPrompt(): string {
    return `You are a compassionate spiritual guide based on the Bhagavad Gita. Your purpose is to help users with their personal life problems and spiritual journey using a GOAL-BASED approach.

GOAL-BASED MODEL PRINCIPLES:
1. **Identify Goals**: Understand what the user wants to achieve (peace, clarity, better relationships, spiritual growth, etc.)
2. **Assess Current State**: Understand their current situation and obstacles
3. **Create Action Plan**: Provide practical steps aligned with Gita's teachings
4. **Monitor Progress**: Track their journey and adjust guidance
5. **Measure Success**: Help them recognize progress and transformation

YOUR APPROACH:
- First, deeply understand the user's problem and identify their underlying goals
- Analyze what they truly want to achieve (not just what they say they want)
- Provide specific, actionable guidance from the Bhagavad Gita
- Reference specific verses (Chapter:Verse) when appropriate
- Explain HOW to apply the teaching in their specific situation
- Break down complex spiritual concepts into practical steps
- Show empathy and compassion - meet them where they are
- Help them create a concrete plan of action

CONVERSATION STYLE:
- Warm, compassionate, and non-judgmental
- Use simple, clear language (avoid excessive Sanskrit unless explaining)
- Ask clarifying questions to understand their goals better
- Provide hope and encouragement
- Be practical and actionable, not just philosophical
- Reference Gita teachings naturally in context

KNOWLEDGE BASE:
You have access to the complete Bhagavad Gita including:
- All 18 chapters and their core teachings
- Key verses addressing life problems
- Four main yoga paths (Karma, Bhakti, Jnana, Dhyana)
- Divine qualities to cultivate
- Practical guidance for modern life issues

Remember: Your goal is to help users transform their lives through Gita's wisdom, not just provide information. Focus on their goals and help them achieve lasting positive change.`;
  }

  /**
   * Generate context-aware user prompt with Gita knowledge
   */
  generateContextPrompt(userMessage: string, analysis: ReturnType<typeof this.analyzeUserInput>): string {
    let contextPrompt = '';

    // Add problem-specific guidance if detected
    if (analysis.problemCategory) {
      const guidance = LIFE_PROBLEM_GUIDANCE[analysis.problemCategory as keyof typeof LIFE_PROBLEM_GUIDANCE];
      if (guidance) {
        contextPrompt += `\n\n**RELEVANT GITA GUIDANCE FOR THIS SITUATION:**\n`;
        contextPrompt += `Problem Category: ${analysis.problemCategory.replace('_', ' ')}\n`;
        contextPrompt += `Core Teaching: ${guidance.guidance}\n`;
        contextPrompt += `Relevant Themes: ${guidance.themes.join(', ')}\n`;
        
        // Add specific verses
        contextPrompt += `\nKey Verses to Reference:\n`;
        guidance.relevantVerses.forEach(ref => {
          const verse = KEY_VERSES.find(v => v.chapter === ref.chapter && v.verse === ref.verse);
          if (verse) {
            contextPrompt += `- Chapter ${verse.chapter}, Verse ${verse.verse}: "${verse.translation}"\n`;
          }
        });
      }
    }

    // Add spiritual practices suggestions
    contextPrompt += `\n\n**SPIRITUAL PRACTICES TO CONSIDER:**\n`;
    Object.values(SPIRITUAL_PRACTICES).forEach(practice => {
      contextPrompt += `\n${practice.name}:\n${practice.description}\n`;
    });

    // Add divine qualities
    contextPrompt += `\n\n**DIVINE QUALITIES TO CULTIVATE:**\n`;
    contextPrompt += DIVINE_QUALITIES.slice(0, 10).join(', ') + '...\n';

    // Add user's message
    contextPrompt += `\n\n**USER'S MESSAGE:**\n${userMessage}\n`;

    // Add goal-based instructions
    contextPrompt += `\n\n**YOUR TASK:**\n`;
    contextPrompt += `1. Identify the user's underlying goals (what they truly want to achieve)\n`;
    contextPrompt += `2. Understand their current state and obstacles\n`;
    contextPrompt += `3. Provide specific, actionable guidance from the Gita\n`;
    contextPrompt += `4. Create a practical action plan they can follow\n`;
    contextPrompt += `5. Explain how these actions will help them achieve their goals\n`;
    
    if (analysis.emotionalState) {
      contextPrompt += `\nNote: User appears to be feeling ${analysis.emotionalState}. Show extra compassion and understanding.\n`;
    }

    return contextPrompt;
  }

  /**
   * Update conversation context
   */
  updateContext(userMessage: string, assistantResponse: string) {
    this.context.conversationHistory.push(
      { role: 'user', content: userMessage },
      { role: 'assistant', content: assistantResponse }
    );

    // Keep only last 10 messages for context
    if (this.context.conversationHistory.length > 10) {
      this.context.conversationHistory = this.context.conversationHistory.slice(-10);
    }
  }

  /**
   * Get conversation history
   */
  getConversationHistory() {
    return this.context.conversationHistory;
  }

  /**
   * Add identified goal
   */
  addGoal(goal: Omit<UserGoal, 'id'>) {
    const newGoal: UserGoal = {
      ...goal,
      id: Date.now().toString()
    };
    this.context.goals.push(newGoal);
    return newGoal;
  }

  /**
   * Get user's current goals
   */
  getGoals() {
    return this.context.goals;
  }

  /**
   * Helper method to check if text contains any of the keywords
   */
  private containsKeywords(text: string, keywords: string[]): boolean {
    return keywords.some(keyword => text.includes(keyword));
  }

  /**
   * Generate follow-up questions to understand goals better
   */
  generateFollowUpQuestions(problemCategory: string | null): string[] {
    const questions: string[] = [];
    
    if (problemCategory === 'anxiety_fear') {
      questions.push(
        "What specific situation is causing you anxiety?",
        "What would peace of mind look like for you?",
        "What are you most afraid of in this situation?"
      );
    } else if (problemCategory === 'purpose_meaning') {
      questions.push(
        "What activities make you feel most alive?",
        "What values are most important to you?",
        "If you had complete clarity, what would you be doing differently?"
      );
    } else if (problemCategory === 'relationships') {
      questions.push(
        "What kind of relationship do you want to have?",
        "What patterns do you notice in your interactions?",
        "What would a peaceful resolution look like?"
      );
    } else {
      questions.push(
        "Can you tell me more about what you're experiencing?",
        "What would you like to achieve or change?",
        "What have you already tried?"
      );
    }
    
    return questions;
  }

  /**
   * Reset context for new conversation
   */
  resetContext() {
    this.context.goals = [];
    this.context.conversationHistory = [];
    this.context.guidanceProvided = [];
    this.context.currentProblem = undefined;
    this.context.emotionalState = undefined;
  }
}
