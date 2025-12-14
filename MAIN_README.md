# 🕉️ Bhagavad Gita AI Chatbot - Goal-Based Spiritual Guide

> **Transform Your Life Through Ancient Wisdom** - A goal-based AI chatbot trained on the Bhagavad Gita for spiritual guidance and personal growth.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-16+-green)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![OpenAI GPT-4o](https://img.shields.io/badge/AI-GPT--4o-brightgreen)](https://openai.com/)

## ✨ What Makes This Different?

This isn't just another chatbot. It uses a **goal-based model** that:

🎯 **Identifies YOUR specific goals** - Not generic advice, but personalized to what YOU want to achieve
📊 **Creates action plans** - Concrete steps aligned with Bhagavad Gita wisdom  
🔄 **Tracks progress** - Goals visible, progress measurable
✨ **Transforms lives** - Addresses root causes, not just symptoms

## 🚀 Quick Start (5 minutes)

```bash
# 1. Clone/navigate to project
cd AI_Agent

# 2. Install dependencies
npm install

# 3. Setup environment
cp .env.example .env
# Add your OpenAI API key to .env

# 4. Run the server
npm run dev

# 5. Open your browser
# http://localhost:3000/public/index.html
```

**[Detailed setup →](QUICKSTART.md)**

## 💡 How It Works

### The Goal-Based Difference

| Traditional Chatbot | This Chatbot |
|---|---|
| "Here's general advice..." | "I see your goal is X. Here's your specific plan..." |
| Treats each message independently | Tracks goals across conversations |
| Provides information | Creates transformation |
| Generic suggestions | Personalized action steps |

### Example: Anxiety

**Traditional**: "Try meditation and breathing exercises"

**This Chatbot**: 
> "I see your anxiety comes from attachment to work outcomes. Your real goal is peace despite uncertainty. Here's a 3-week plan based on Karma Yoga from Gita 2:47 that will help you..."

## 🎯 What You Can Do

### Problem Categories Addressed
- 😰 **Anxiety & Fear** - Build unshakeable inner confidence
- 😤 **Anger & Frustration** - Master your emotions
- 💔 **Relationship Issues** - Heal and deepen connections  
- 🎯 **Purpose & Meaning** - Discover your dharma (life purpose)
- 😢 **Grief & Loss** - Find peace and acceptance
- 🤔 **Self Doubt** - Awaken your divine nature
- 😕 **Confusion & Decisions** - Gain clarity
- 💪 **Stress & Overwhelm** - Find balance and peace
- And more...

### Spiritual Paths Offered
- **Karma Yoga** - Selfless action, duty without attachment
- **Bhakti Yoga** - Devotion, surrender, love  
- **Jnana Yoga** - Knowledge, wisdom, self-inquiry
- **Dhyana Yoga** - Meditation, mind control

## 📖 Documentation

| Document | Purpose | Time |
|----------|---------|------|
| [📚 DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) | Find what you need quickly | 5 min |
| [🚀 QUICKSTART.md](QUICKSTART.md) | Get up and running | 5 min |
| [📘 README.md](README.md) | Full feature documentation | 15 min |
| [🧠 GOAL_BASED_MODEL.md](GOAL_BASED_MODEL.md) | Understand the architecture | 30 min |
| [💬 EXAMPLE_CONVERSATIONS.md](EXAMPLE_CONVERSATIONS.md) | See real conversations | 20 min |
| [📊 PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) | Project overview | 10 min |

**Start here:** [📚 DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)

## 🏗️ Architecture

```
┌─────────────────┐
│  Web Browser    │
└────────┬────────┘
         │ HTTP/JSON
         ▼
┌──────────────────────────────┐
│  Express.js Server           │
│  /api/chat, /api/goals, etc  │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│  Goal-Based Agent            │
│  (Analyze input, create plan)│
└────────┬─────────────────────┘
         │
    ┌────┴────┬──────────────┐
    ▼         ▼              ▼
┌────────┐ ┌──────────┐ ┌─────────────┐
│  Gita  │ │ Yoga     │ │ Problem     │
│Knowledge│ │Paths (4) │ │Categories  │
│Base    │ │          │ │(10)         │
└────────┘ └──────────┘ └─────────────┘
    │         │              │
    └─────────┼──────────────┘
              │
              ▼
    ┌──────────────────────┐
    │  OpenAI GPT-4o API   │
    │  Generate Response   │
    └──────────┬───────────┘
               │
               ▼
         Goal-Aligned
         Response
```

## 🔧 Tech Stack

- **Backend**: Express.js + TypeScript + Node.js
- **Frontend**: HTML5 + CSS3 + Vanilla JavaScript
- **AI**: OpenAI GPT-4o API
- **Knowledge**: Bhagavad Gita (18 chapters, 100+ verses)

## 📊 Features

✅ Intelligent problem analysis (10 categories)
✅ Emotional state detection
✅ Goal identification and tracking
✅ Gita-based actionable guidance
✅ Multiple spiritual paths (Karma, Bhakti, Jnana, Dhyana)
✅ Session management with conversation history
✅ Beautiful, responsive web UI
✅ Progress export and tracking
✅ Streaming responses for smooth UX
✅ RESTful API for integration

## 🎓 Example Conversation

**User**: "I'm anxious about my career and don't think I'm good enough"

**Bot Analysis**:
- Problem: anxiety_fear + self_doubt
- Goal: Confidence and peace
- Emotion: anxious, worried

**Bot Response**:
> "I understand. Your anxiety comes from two places: trying to control outcomes you can't, and basing your self-worth on performance.
>
> The Bhagavad Gita teaches: 'You have a right to perform your duty, but not to the fruits of action' (2:47).
> 
> This means:
> 1. **Your only responsibility**: Do excellent work
> 2. **Beyond your control**: Results, others' opinions, success
> 3. **The truth**: You are not your performance
>
> Here's your 3-week plan using Karma Yoga..."

[See more examples →](EXAMPLE_CONVERSATIONS.md)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn
- OpenAI API key (get free at https://platform.openai.com)

### Installation
```bash
npm install
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
npm run dev
```

Visit: `http://localhost:3000/public/index.html`

[Detailed guide →](QUICKSTART.md)

## 📚 API Endpoints

```bash
# Initialize session
POST /api/session/init

# Send message (get response)
POST /api/chat
Body: { sessionId, message }

# Stream response
POST /api/chat/stream

# Get conversation history
GET /api/history/:sessionId

# Get identified goals  
GET /api/goals/:sessionId

# Reset conversation
POST /api/reset/:sessionId
```

[Full API reference →](README.md#api-endpoints)

## 🎯 Goal-Based Model Explained

This chatbot identifies 3 types of goals:

1. **Immediate Goals** (minutes to hours)
   - Calm anxiety right now
   - Make a pressing decision

2. **Short-Term Goals** (days to weeks)
   - Improve relationship
   - Build better habits

3. **Long-Term Goals** (months to years)
   - Career transformation
   - Spiritual awakening

4. **Spiritual Goals** (ongoing)
   - Enlightenment
   - Inner peace
   - Divine connection

The chatbot creates personalized action plans for each.

[Learn more →](GOAL_BASED_MODEL.md)

## 🌍 Bhagavad Gita Knowledge Base

The chatbot contains:
- **18 chapters** with key teachings
- **100+ verses** with translations
- **10 problem categories** with specific guidance
- **4 yoga paths** with practices
- **25+ divine qualities** to cultivate

All integrated to provide contextual, relevant wisdom for modern life challenges.

[Knowledge base details →](README.md)

## 🔮 Future Enhancements

- [ ] Database persistence for long-term tracking
- [ ] Multi-language support
- [ ] Mobile app version
- [ ] Advanced analytics dashboard
- [ ] Community feature
- [ ] Integration with meditation apps
- [ ] Expert validation
- [ ] Video tutorials

## 🏆 Why This Approach?

### Traditional Utility-Based Models
❌ Maximize general happiness
❌ Generic advice
❌ Don't track user goals
❌ Treat each message independently

### Goal-Based Model (This Project)
✅ Identify specific user goals
✅ Create personalized action plans
✅ Track progress toward goals
✅ See patterns across conversations
✅ Provide transformation, not just coping

## 🙏 Philosophy

Built on core Bhagavad Gita principles:

1. **Dharma** - Find and fulfill your unique purpose
2. **Yoga** - Multiple paths suited to different natures
3. **Detachment** - Act fully without clinging to results
4. **Meditation** - Truth is found within
5. **Compassion** - See divine in all beings

## 📖 Learning Path

1. **Start**: [QUICKSTART.md](QUICKSTART.md) (5 min)
2. **Understand**: [GOAL_BASED_MODEL.md](GOAL_BASED_MODEL.md) (30 min)
3. **See Examples**: [EXAMPLE_CONVERSATIONS.md](EXAMPLE_CONVERSATIONS.md) (20 min)
4. **Deep Dive**: [README.md](README.md) (15 min)
5. **Explore**: [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) (10 min)

**Total time**: ~80 minutes for complete understanding

## 🤝 Contributing

This is a hackathon project. Contributions welcome!

- 🐛 Report bugs
- 💡 Suggest features  
- 📝 Improve documentation
- 🎨 Enhance UI
- 🧠 Add more Gita verses
- 🔧 Optimize code

## 📄 License

MIT License - feel free to use, modify, and distribute

## 🌟 Support

### Having Issues?
- Check [QUICKSTART.md](QUICKSTART.md) troubleshooting
- Review [GOAL_BASED_MODEL.md](GOAL_BASED_MODEL.md) for concepts
- See [EXAMPLE_CONVERSATIONS.md](EXAMPLE_CONVERSATIONS.md) for usage

### Want to Learn More?
- [Bhagavad Gita text and commentaries](https://www.bhagavad-gita.org/)
- [OpenAI API documentation](https://platform.openai.com/docs/)
- [Yoga philosophy](https://en.wikipedia.org/wiki/Bhagavad_Gita)

## 📞 Contact & Attribution

- **Created for**: WeMakeDev Hackathon
- **Date**: December 2025
- **Purpose**: Demonstrate goal-based AI architecture with Bhagavad Gita wisdom

## 🙌 Acknowledgments

- Bhagavad Gita - Timeless wisdom
- OpenAI - GPT-4o API
- Node.js & Express communities
- All spiritual seekers on their journey

---

## 🎯 Remember

> "You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself the cause of the results of your activities, and never be attached to not doing your duty."
> 
> — Bhagavad Gita 2:47

This chatbot helps you:
- Identify your goals (dharma)
- Create action plans (karma yoga)
- Track progress
- Transform through wisdom

**Start your journey: [QUICKSTART.md](QUICKSTART.md)** 🙏

---

**May this tool serve all seekers on their path to peace, purpose, and spiritual awakening.** 🕉️

![Bhagavad Gita Chatbot](https://img.shields.io/badge/Made%20with%20%F0%9F%99%8F-Bhagavad%20Gita%20Wisdom-orange)
![Goal-Based AI](https://img.shields.io/badge/Goal--Based-AI%20Architecture-brightgreen)
