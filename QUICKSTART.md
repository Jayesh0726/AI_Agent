# Quick Start Guide - Bhagavad Gita Chatbot

## 5-Minute Setup

### Step 1: Get OpenAI API Key
1. Visit https://platform.openai.com/api/
2. Sign up or log in
3. Go to API keys section
4. Create a new API key
5. Copy the key (you'll need it in Step 2)

### Step 2: Configure Environment
1. In project folder, find `.env.example`
2. Copy it and create `.env` file
3. Open `.env` and replace:
   ```
   OPENAI_API_KEY=sk_your_actual_api_key_here
   ```
4. Save the file

### Step 3: Install & Run
```bash
# Install dependencies
npm install

# Start the server
npm run dev
```

You'll see:
```
🕉️  Bhagavad Gita Chatbot Server running on port 3000
📖 Ready to provide spiritual guidance...
```

### Step 4: Open in Browser
Go to: http://localhost:3000/public/index.html

## How to Use

1. **Ask a Question**: Type your question or concern
2. **Get Guided Response**: AI provides guidance with Gita wisdom
3. **View Your Goals**: Click "Goals" button to see identified goals
4. **Continue Conversation**: Build on previous responses
5. **Download Progress**: Save your journey data

## Example Questions to Try

- "I'm struggling with anxiety about my career"
- "How can I manage my anger better?"
- "What's my true purpose in life?"
- "How do I find peace in difficult times?"
- "I feel lost and confused about my direction"

## What Makes This Special

✨ **Goal-Based, Not Utility-Based**
- Identifies your real underlying goals
- Creates action plans to achieve them
- Tracks progress over conversations

🎯 **Bhagavad Gita Wisdom**
- 700 verses of ancient wisdom
- Applied to modern problems
- Practical, actionable guidance

📊 **Your Spiritual Dashboard**
- See identified goals
- Track your journey
- Download your progress

## Troubleshooting

### Port 3000 Already in Use
```bash
# Use different port
PORT=3001 npm run dev
# Then visit http://localhost:3001/public/index.html
```

### API Key Not Working
- Double-check the key is correct
- Make sure it's in `.env` file
- Restart the server after changing `.env`

### Can't Connect to Server
- Make sure `npm run dev` is running
- Check http://localhost:3000/health shows "healthy"
- If using different port, update URL in index.html

## Project Files Structure

```
src/
├── index.ts                 # Server & API endpoints
├── agents/
│   └── goal-based-agent.ts # Core AI logic
├── knowledge/
│   └── bhagavad-gita-knowledge.ts  # All Gita teachings
└── services/
    └── openai-service.ts   # OpenAI integration

public/
└── index.html              # Your web interface
```

## Architecture Overview

```
Your Browser
    ↓
  HTML UI (index.html)
    ↓
Express Server (index.ts)
    ↓
GoalBasedAgent (analyzes input)
    ↓
Gita Knowledge Base (finds relevant teachings)
    ↓
OpenAI Service (generates response)
    ↓
GPT-4o API
    ↓
Response back to browser
```

## Next Steps

1. **Explore Different Topics**: Try anxiety, purpose, relationships, anger
2. **Check Goals Sidebar**: See how AI identifies your goals
3. **Download Your Journey**: Export data for reflection
4. **Customize Knowledge**: Add more verses or problem categories
5. **Deploy Online**: Use services like Render, Heroku, or AWS

## Key Concepts

### Goal-Based Model
Instead of trying to maximize utility (happiness), the bot:
1. Identifies what you actually want (your goal)
2. Understands obstacles in your way
3. Creates a step-by-step plan
4. Tracks progress toward the goal

### The 4 Yoga Paths
Different approaches for different people:
- **Karma Yoga**: Right action without attachment to results
- **Bhakti Yoga**: Devotion and surrender
- **Jnana Yoga**: Knowledge and wisdom
- **Dhyana Yoga**: Meditation and inner focus

### Problem Categories
The bot recognizes and addresses:
- Anxiety & Fear
- Anger & Frustration
- Failure & Disappointment
- Relationship Issues
- Lack of Purpose
- Stress & Overwhelm
- Self Doubt
- Addiction & Attachment
- Confusion & Decisions
- Grief & Loss

## Tips for Better Results

1. **Be Honest**: Share real feelings, not just surface problems
2. **Ask Why**: When you get guidance, ask "How do I apply this?"
3. **Reflect**: Think about what resonates with you
4. **Practice**: Try the suggested practices for a week
5. **Follow Up**: Come back and share your experience

## API Reference

### Initialize Session
```bash
curl -X POST http://localhost:3000/api/session/init
```

### Send Message
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "your-session-id",
    "message": "I am feeling anxious"
  }'
```

### Get Your Goals
```bash
curl http://localhost:3000/api/goals/your-session-id
```

### Get Chat History
```bash
curl http://localhost:3000/api/history/your-session-id
```

## System Requirements

- Node.js 16+ 
- 100MB disk space
- Internet connection (for OpenAI API)
- Modern web browser

## Performance Notes

- First response: ~2-3 seconds (API latency)
- Subsequent responses: ~1-2 seconds (cached context)
- Supports multiple concurrent sessions
- Can handle long conversation histories (10+ messages)

## Security

- Sessions are in-memory (cleared on server restart)
- API keys stored in local `.env` file (never committed)
- CORS enabled for development
- No data stored permanently without database setup

## Customization Examples

### Change Response Style
Edit `generateSystemPrompt()` in `goal-based-agent.ts`

### Add New Problem Category
Edit `LIFE_PROBLEM_GUIDANCE` in `bhagavad-gita-knowledge.ts`

### Add More Verses
Edit `KEY_VERSES` in `bhagavad-gita-knowledge.ts`

### Adjust AI Behavior
Modify temperature and penalties in `openai-service.ts`

## Support Resources

- **Bhagavad Gita**: Full text and commentaries online
- **Gita Wisdom**: Search for "Bhagavad Gita 2:47" style references
- **OpenAI Docs**: https://platform.openai.com/docs/

## Deployment

### Quick Deployment to Render
1. Push code to GitHub
2. Connect to Render.com
3. Set environment variable: `OPENAI_API_KEY`
4. Deploy!

### Environment Variables for Production
```
OPENAI_API_KEY=sk_prod_key_here
NODE_ENV=production
PORT=3000
```

---

Happy chatting! 🕉️

Remember: This is a tool to explore wisdom and find clarity. The real transformation happens through your practice and application of the teachings.
