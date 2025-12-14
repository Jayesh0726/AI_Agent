# 🕉️ Bhagavad Gita Spiritual Guide Chatbot

A goal-based AI chatbot trained on the Bhagavad Gita wisdom for providing spiritual guidance and helping users navigate personal life problems and spiritual growth.

## Features

✨ **Goal-Based Model**: Uses a goal-identification and action-planning approach instead of utility-based reasoning
🧠 **Bhagavad Gita Knowledge Base**: Comprehensive teachings from all 18 chapters organized by life problem categories
💬 **Intelligent Analysis**: Identifies emotional states, problem categories, and underlying goals from conversations
📊 **Goal Tracking**: Tracks user goals throughout the conversation journey
🎯 **Actionable Guidance**: Provides practical, step-by-step guidance rooted in Gita teachings
🔄 **Session Management**: Maintains conversation history and progress for continuous guidance
📱 **Beautiful UI**: Modern, responsive interface with goal tracking sidebar

## How Goal-Based Model Works

### 1. **Goal Identification**
- Analyzes user input to identify underlying goals and desires
- Distinguishes between immediate, short-term, long-term, and spiritual goals
- Recognizes emotional states and problem categories

### 2. **State Assessment**
- Understands current situation and obstacles
- Identifies the gap between current and desired state
- Analyzes root causes of problems

### 3. **Action Planning**
- Creates concrete, actionable steps based on Gita teachings
- Prioritizes recommendations by relevance to identified goals
- Aligns guidance with appropriate yoga paths (Karma, Bhakti, Jnana, Dhyana)

### 4. **Progress Tracking**
- Monitors goal progress through conversation
- Updates understanding as user shares more
- Adjusts guidance based on feedback

### 5. **Transformation Measurement**
- Helps users recognize progress and positive changes
- Provides encouragement and reassurance
- Celebrates spiritual growth and personal development

## Problem Categories Addressed

- **Anxiety & Fear**: Fear, fearlessness, courage, faith
- **Anger & Frustration**: Anger management, equanimity, tolerance
- **Failure & Disappointment**: Detachment, action without expectation
- **Relationships**: Compassion, love, forgiveness, equality
- **Purpose & Meaning**: Dharma, duty, self-realization
- **Stress & Overwhelm**: Balance, moderation, meditation
- **Self Doubt**: Self-improvement, mental strength
- **Addiction & Attachment**: Detachment, desire management, discipline
- **Confusion & Decisions**: Wisdom, clarity, guidance
- **Grief & Loss**: Acceptance, eternal nature of soul

## Spiritual Practices Offered

1. **Karma Yoga** - Path of Selfless Action
2. **Bhakti Yoga** - Path of Devotion
3. **Jnana Yoga** - Path of Knowledge
4. **Dhyana Yoga** - Path of Meditation

## Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn
- OpenAI API key

### Setup Steps

1. **Clone/Navigate to project**
```bash
cd j:\Hackethon_WeMakeDev\AI_Agent
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**
```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:
```
OPENAI_API_KEY=sk_your_actual_key_here
PORT=3000
NODE_ENV=development
```

4. **Build TypeScript**
```bash
npm run build
```

## Running the Application

### Development Mode (with hot reload)
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`

### Access the Chatbot
Open your browser and navigate to:
```
http://localhost:3000/public/index.html
```

Or simply serve the public folder:
```bash
# Using Python
python -m http.server 8000

# Using Node (http-server)
npx http-server public
```

Then visit: `http://localhost:8000`

## API Endpoints

### Session Management
- **POST** `/api/session/init` - Initialize a new session
  ```json
  Response: { sessionId, message, timestamp }
  ```

### Chat Endpoints
- **POST** `/api/chat` - Send a message and get a response
  ```json
  Body: { sessionId, message }
  Response: { success, response, analysis, goals, timestamp }
  ```

- **POST** `/api/chat/stream` - Get streaming response (SSE)
  ```json
  Body: { sessionId, message }
  Response: Server-Sent Events with text chunks
  ```

### Conversation Management
- **GET** `/api/history/:sessionId` - Get conversation history
  ```json
  Response: { success, history: Array<{ role, content }> }
  ```

- **GET** `/api/goals/:sessionId` - Get identified goals
  ```json
  Response: { success, goals: Array<UserGoal> }
  ```

- **POST** `/api/reset/:sessionId` - Reset conversation
  ```json
  Response: { success, message }
  ```

- **DELETE** `/api/session/:sessionId` - Delete session
  ```json
  Response: { success, message }
  ```

## Project Structure

```
AI_Agent/
├── src/
│   ├── index.ts                    # Main Express server
│   ├── agents/
│   │   └── goal-based-agent.ts    # Core goal-based agent logic
│   ├── knowledge/
│   │   └── bhagavad-gita-knowledge.ts  # Knowledge base
│   └── services/
│       └── openai-service.ts       # OpenAI API integration
├── public/
│   └── index.html                  # Web UI
├── package.json
├── tsconfig.json
└── .env                            # Configuration (create from .env.example)
```

## Key Components

### GoalBasedAgent (`src/agents/goal-based-agent.ts`)
- Analyzes user input for problem categories and emotional states
- Generates context-aware system prompts
- Manages conversation history and goals
- Provides follow-up questions for deeper understanding

### Knowledge Base (`src/knowledge/bhagavad-gita-knowledge.ts`)
- 18 Bhagavad Gita chapters with descriptions
- 17+ key verses with translations and themes
- Life problem guidance mapped to Gita teachings
- 4 yoga paths with practical practices
- 25+ divine qualities to cultivate

### OpenAI Service (`src/services/openai-service.ts`)
- Integrates with GPT-4o for intelligent responses
- Manages session services
- Handles both standard and streaming responses
- Maintains conversation context

## Example Conversations

### Example 1: Anxiety About Future
```
User: I am feeling anxious about my future. What should I do?

Bot Analysis:
- Problem Category: anxiety_fear
- Emotional State: anxious
- Goal: Find peace and clarity about the future

Bot Response:
[Uses Bhagavad Gita 2:20 and 18:66 to provide guidance on eternal nature of soul 
and the importance of surrender, includes practical steps for meditation and 
detachment practices]
```

### Example 2: Finding Purpose
```
User: How do I find my life purpose?

Bot Analysis:
- Problem Category: purpose_meaning
- Goal: Discover dharma (life purpose)
- Suggested Path: Jnana Yoga and self-inquiry

Bot Response:
[References Gita teachings on dharma, provides questions for self-reflection,
explains the yoga paths suited for purpose discovery, includes action steps]
```

## Model Configuration

The chatbot uses GPT-4o with the following parameters:
- **Temperature**: 0.7 (balanced creativity and consistency)
- **Max Tokens**: 1000 (sufficient for detailed responses)
- **Presence Penalty**: 0.6 (encourages diverse topics)
- **Frequency Penalty**: 0.3 (reduces repetition)

These can be adjusted in `src/services/openai-service.ts`

## Frontend Features

- **Real-time Chat**: Send messages and receive instant responses
- **Goal Tracking Sidebar**: View identified goals and their status
- **Message History**: All conversations are stored in session
- **Smart Suggestions**: Pre-filled suggestions for first-time users
- **Progress Download**: Export your spiritual journey data
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Beautiful UI**: Modern gradient design with smooth animations

## Tips for Best Results

1. **Be Specific**: Share concrete details about your situation
2. **Ask Follow-ups**: If a response doesn't fully address your concern, ask more
3. **Practice Guidance**: The bot provides actionable steps - practice them!
4. **Regular Sessions**: Continue conversations over time for progressive guidance
5. **Trust the Process**: The Gita's wisdom is timeless and deeply transformative

## Customization

### Add More Problem Categories
Edit `LIFE_PROBLEM_GUIDANCE` in `src/knowledge/bhagavad-gita-knowledge.ts`

### Modify System Prompt
Update `generateSystemPrompt()` in `src/agents/goal-based-agent.ts`

### Change OpenAI Model
Update model name in `src/services/openai-service.ts` (currently using `gpt-4o`)

### Adjust Temperature/Penalties
Modify parameters in `OpenAIService.generateResponse()` method

## Troubleshooting

### "Failed to connect to server"
- Ensure the Node.js server is running (`npm run dev`)
- Check if PORT 3000 is available
- Verify CORS is enabled

### "OpenAI API key not configured"
- Copy `.env.example` to `.env`
- Add your actual OpenAI API key
- Restart the server

### Empty Goals Sidebar
- This is normal initially - goals are identified as you chat
- Continue the conversation for goal identification
- Refresh the page to see updated goals

## Dependencies

- **Express.js** - Web framework
- **OpenAI** - API client for GPT-4o
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration
- **UUID** - Session ID generation
- **TypeScript** - Type safety

## Future Enhancements

- [ ] Database persistence for long-term tracking
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Progress visualization charts
- [ ] Integration with meditation timers
- [ ] Community feature to share experiences
- [ ] Mobile app version
- [ ] Offline mode with cached responses

## Contributing

This is a hackathon project. Feel free to extend and customize!

## License

MIT

## About the Bhagavad Gita

The Bhagavad Gita is a 700-verse Hindu scripture that presents a conversation between Prince Arjuna and Lord Krishna about duty, righteousness, and the nature of reality. Its timeless wisdom applies to modern life challenges and spiritual growth.

## Disclaimer

This chatbot provides guidance based on Bhagavad Gita teachings and should not replace professional mental health counseling. If you're experiencing severe emotional distress, please consult a qualified healthcare professional.

---

**Created with 🙏 for spiritual seekers on their life journey**

For support or questions, refer to the project documentation or customize further based on your needs!
