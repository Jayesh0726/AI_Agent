// Main server file for Bhagavad Gita Chatbot
import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { OpenAIService } from './services/openai-service';
import { v4 as uuidv4 } from 'uuid';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Store user sessions (in production, use Redis or database)
const userSessions = new Map<string, OpenAIService>();

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Initialize session
app.post('/api/session/init', (req: Request, res: Response) => {
  try {
    const sessionId = uuidv4();
    const provider = process.env.MODEL_PROVIDER || 'openai';
    const apiKey = process.env.OPENAI_API_KEY;

    // Only enforce API key when using OpenAI provider
    if (provider !== 'ollama' && !apiKey) {
      return res.status(500).json({ error: 'OpenAI API key not configured' });
    }

    const service = new OpenAIService(apiKey || 'ollama', sessionId);
    userSessions.set(sessionId, service);

    res.json({
      sessionId,
      message: 'Session initialized successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Session init error:', error);
    res.status(500).json({ error: 'Failed to initialize session' });
  }
});

// Chat endpoint
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { sessionId, message } = req.body;

    if (!sessionId || !message) {
      return res.status(400).json({ error: 'sessionId and message are required' });
    }

    let service = userSessions.get(sessionId);

    // If session doesn't exist, create new one
    if (!service) {
      const provider = process.env.MODEL_PROVIDER || 'openai';
      const apiKey = process.env.OPENAI_API_KEY;
      if (provider !== 'ollama' && !apiKey) {
        return res.status(500).json({ error: 'OpenAI API key not configured' });
      }
      service = new OpenAIService(apiKey || 'ollama', sessionId);
      userSessions.set(sessionId, service);
    }

    const result = await service.generateResponse(message);

    res.json({
      success: true,
      response: result.response,
      analysis: result.analysis,
      goals: result.goals,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to generate response',
      details: error.toString()
    });
  }
});

// Streaming chat endpoint
app.post('/api/chat/stream', async (req: Request, res: Response) => {
  try {
    const { sessionId, message } = req.body;

    if (!sessionId || !message) {
      return res.status(400).json({ error: 'sessionId and message are required' });
    }

    let service = userSessions.get(sessionId);

    if (!service) {
      const provider = process.env.MODEL_PROVIDER || 'openai';
      const apiKey = process.env.OPENAI_API_KEY;
      if (provider !== 'ollama' && !apiKey) {
        return res.status(500).json({ error: 'OpenAI API key not configured' });
      }
      service = new OpenAIService(apiKey || 'ollama', sessionId);
      userSessions.set(sessionId, service);
    }

    // Set headers for SSE
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const stream = service.generateStreamingResponse(message);

    for await (const chunk of stream) {
      res.write(`data: ${JSON.stringify({ chunk })}\n\n`);
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error: any) {
    console.error('Streaming chat error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate streaming response' });
  }
});

// Get conversation history
app.get('/api/history/:sessionId', (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const service = userSessions.get(sessionId);

    if (!service) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const history = service.getHistory();
    res.json({ success: true, history });
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: 'Failed to retrieve history' });
  }
});

// Get user goals
app.get('/api/goals/:sessionId', (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const service = userSessions.get(sessionId);

    if (!service) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const goals = service.getGoals();
    res.json({ success: true, goals });
  } catch (error) {
    console.error('Goals error:', error);
    res.status(500).json({ error: 'Failed to retrieve goals' });
  }
});

// Reset conversation
app.post('/api/reset/:sessionId', (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const service = userSessions.get(sessionId);

    if (!service) {
      return res.status(404).json({ error: 'Session not found' });
    }

    service.resetConversation();
    res.json({ success: true, message: 'Conversation reset successfully' });
  } catch (error) {
    console.error('Reset error:', error);
    res.status(500).json({ error: 'Failed to reset conversation' });
  }
});

// Delete session
app.delete('/api/session/:sessionId', (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const deleted = userSessions.delete(sessionId);

    if (!deleted) {
      return res.status(404).json({ error: 'Session not found' });
    }

    res.json({ success: true, message: 'Session deleted successfully' });
  } catch (error) {
    console.error('Delete session error:', error);
    res.status(500).json({ error: 'Failed to delete session' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🕉️  Bhagavad Gita Chatbot Server running on port ${PORT}`);
  console.log(`📖 Ready to provide spiritual guidance...`);
  console.log(`🔗 API Endpoints:`);
  console.log(`   - POST /api/session/init - Initialize a new session`);
  console.log(`   - POST /api/chat - Send a message`);
  console.log(`   - POST /api/chat/stream - Stream responses`);
  console.log(`   - GET  /api/history/:sessionId - Get conversation history`);
  console.log(`   - GET  /api/goals/:sessionId - Get user goals`);
  console.log(`   - POST /api/reset/:sessionId - Reset conversation`);
  console.log(`   - DELETE /api/session/:sessionId - Delete session`);
});

export default app;
