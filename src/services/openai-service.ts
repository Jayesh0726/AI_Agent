// OpenAI Service for Bhagavad Gita Chatbot
import OpenAI from 'openai';
import { GoalBasedAgent } from '../agents/goal-based-agent';

export class OpenAIService {
  private openai: OpenAI;
  private agent: GoalBasedAgent;
  private model: string;

  constructor(apiKey: string, userId: string = 'default-user') {
    const provider = process.env.MODEL_PROVIDER || 'openai';
    const baseURL = process.env.OLLAMA_BASE_URL; // e.g., http://localhost:11434/v1
    const ollamaModel = process.env.OLLAMA_MODEL || 'llama3.1';
    const openaiModel = process.env.OPENAI_MODEL || 'gpt-4o';

    // Choose model based on provider
    this.model = provider === 'ollama' ? ollamaModel : openaiModel;

    // Configure OpenAI client; for Ollama use baseURL + dummy key
    this.openai = new OpenAI({
      apiKey: provider === 'ollama' ? (process.env.OPENAI_API_KEY || 'ollama') : apiKey,
      baseURL: provider === 'ollama' ? (baseURL || 'http://localhost:11434/v1') : undefined
    });
    this.agent = new GoalBasedAgent(userId);
  }

  /**
   * Generate a response using goal-based reasoning
   */
  async generateResponse(userMessage: string): Promise<{
    response: string;
    analysis: any;
    goals: any[];
  }> {
    // Analyze user input
    const analysis = this.agent.analyzeUserInput(userMessage);

    // Generate system and context prompts
    const systemPrompt = this.agent.generateSystemPrompt();
    const contextPrompt = this.agent.generateContextPrompt(userMessage, analysis);

    // Get conversation history
    const history = this.agent.getConversationHistory();

    // Prepare messages for OpenAI
    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: 'system', content: systemPrompt },
      ...history.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      })),
      { role: 'user', content: contextPrompt }
    ];

    try {
      // Call OpenAI API
      const completion = await this.openai.chat.completions.create({
        model: this.model,
        messages: messages,
        temperature: 0.7,
        max_tokens: 1000,
        presence_penalty: 0.6,
        frequency_penalty: 0.3
      });

      const assistantResponse = completion.choices[0].message.content || 'I apologize, but I could not generate a response. Please try again.';

      // Update conversation context
      this.agent.updateContext(userMessage, assistantResponse);

      // Get current goals
      const goals = this.agent.getGoals();

      return {
        response: assistantResponse,
        analysis,
        goals
      };
    } catch (error: any) {
      console.error('OpenAI API Error:', error);
      
      // If quota exceeded, return demo response
      if (error.status === 429 || error.code === 'insufficient_quota') {
        console.log('⚠️ OpenAI quota exceeded. Using demo response. Please check your billing at https://platform.openai.com/account/billing/overview');
        
        // Demo response based on analysis
        const demoResponse = this.generateDemoResponse(userMessage, analysis);
        this.agent.updateContext(userMessage, demoResponse);
        
        return {
          response: demoResponse,
          analysis,
          goals: this.agent.getGoals()
        };
      }
      
      throw new Error('Failed to generate response. Please check your API key and billing at https://platform.openai.com/account/billing/overview');
    }
  }

  /**
   * Generate demo response for testing without API quota
   */
  private generateDemoResponse(userMessage: string, analysis: any): string {
    const demoResponses: { [key: string]: string } = {
      'anxiety': 'I understand you\'re feeling anxious about the future. The Bhagavad Gita teaches us in Chapter 2, Verse 47: "You have a right to perform your prescribed duty, but you are not entitled to the fruits of action." Focus on your present efforts rather than worrying about outcomes beyond your control. This is the essence of Karma Yoga. What specific aspect concerns you most?',
      'purpose': 'Finding your life purpose is a beautiful journey. Krishna\'s teachings emphasize Swadharma - your unique duty aligned with your nature and talents. Reflect on: What brings you joy? What are your natural strengths? How can you serve others with these gifts? This is the path to purposeful living.',
      'anger': 'Anger clouds our judgment and disrupts our inner peace. The Gita advises cultivating patience and equanimity. Practice mindfulness when anger arises. Remember that we cannot control others\' actions, only our responses. By maintaining mental discipline (as taught in Chapter 6), you\'ll find greater peace.',
      'relationships': 'Healthy relationships are built on compassion, honesty, and mutual respect. Treat others as you wish to be treated. Listen deeply without judgment. Set boundaries with love. The Gita teaches that service to others (Seva) strengthens our connections and brings fulfillment.'
    };

    for (const [key, response] of Object.entries(demoResponses)) {
      if (userMessage.toLowerCase().includes(key)) {
        return `[Demo Mode] ${response}`;
      }
    }

    return `[Demo Mode] This is a demonstration response. To get personalized guidance from the Bhagavad Gita AI, please check your OpenAI billing at https://platform.openai.com/account/billing/overview and add credits. The chatbot is fully functional and ready to help you on your spiritual journey once your API access is restored.`;
  }

  /**
   * Generate streaming response
   */
  async *generateStreamingResponse(userMessage: string): AsyncGenerator<string> {
    const analysis = this.agent.analyzeUserInput(userMessage);
    const systemPrompt = this.agent.generateSystemPrompt();
    const contextPrompt = this.agent.generateContextPrompt(userMessage, analysis);
    const history = this.agent.getConversationHistory();

    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: 'system', content: systemPrompt },
      ...history.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      })),
      { role: 'user', content: contextPrompt }
    ];

    try {
      const stream = await this.openai.chat.completions.create({
        model: 'gpt-4o',
        messages: messages,
        temperature: 0.7,
        max_tokens: 1000,
        stream: true,
        presence_penalty: 0.6,
        frequency_penalty: 0.3
      });

      let fullResponse = '';
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        fullResponse += content;
        yield content;
      }

      // Update context after streaming is complete
      this.agent.updateContext(userMessage, fullResponse);
    } catch (error) {
      console.error('OpenAI Streaming Error:', error);
      throw new Error('Failed to generate streaming response.');
    }
  }

  /**
   * Reset conversation
   */
  resetConversation() {
    this.agent.resetContext();
  }

  /**
   * Get conversation history
   */
  getHistory() {
    return this.agent.getConversationHistory();
  }

  /**
   * Get user goals
   */
  getGoals() {
    return this.agent.getGoals();
  }

  /**
   * Add a goal manually
   */
  addGoal(goal: any) {
    return this.agent.addGoal(goal);
  }
}
