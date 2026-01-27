# Mi Tutor de Español

A personalized Spanish learning application designed for heritage speakers who understand Spanish conversationally but need to develop formal grammar and academic vocabulary skills.

## Overview

This web application provides structured Spanish lessons based on "Teach Yourself Spanish" by N. Scarlyn Wilson, adapted for a 12-year-old heritage speaker context. Rather than basic vocabulary, the curriculum focuses on sophisticated academic language—transition words, discourse markers, and abstract concepts—that help organize tacit knowledge into a formal grammatical framework.

## Features

### Curriculum
- **16 comprehensive lessons** covering 48 days of content
- Progressive grammar topics: pronunciation, pronouns, verb conjugations (regular and irregular), tenses (present, preterite, imperfect, future, conditional), commands, and introduction to subjunctive
- **Sophisticated vocabulary**: Academic transition words (sin embargo, no obstante, por consiguiente), discourse markers, and abstract concepts
- Contextualized for Mexican family life and school settings

### Learning Modes
- **Full Session** (~15 minutes): Complete lesson with grammar, conversation practice, vocabulary review, and writing exercise
- **Quick Review**: Vocabulary flashcards only using spaced repetition
- **Conversation Practice**: AI-powered chat practice focused on the day's grammar

### Spaced Repetition System
- Implements SM-2 algorithm for optimal vocabulary retention
- Tracks individual word progress
- Prioritizes words due for review
- Sessions limited to 10 words for manageable practice

### AI-Powered Features (requires Anthropic API key)
- **Conversation practice**: Interactive Spanish-only chat with a virtual tutor
- **Writing feedback**: Automated review of written exercises with gentle corrections
- **Content safety**: Strict guardrails to keep conversations appropriate and on-topic

### Session Management
- **15-minute timer** with visual progress bar
- Color-coded urgency (green → yellow → red) as time decreases
- Pulsing animation when under 3 minutes remaining

### Progress Tracking
- Daily streak counter
- Overall curriculum progress bar
- Session history logging

### Parent Features
- **Email summaries**: Daily session reports including:
  - Vocabulary reviewed and accuracy
  - Writing exercises completed
  - Chat conversation logs
- Copy-to-clipboard functionality for easy sharing

## Content Safety

The chat function includes strict content restrictions appropriate for children:
- Responds only in Spanish
- Discusses only lesson-related topics
- Blocks emotional support conversations
- Blocks adult themes (relationships, violence, drugs, politics)
- Redirects off-topic conversations back to the lesson

## Installation

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. Click the settings gear (⚙️) to configure:
   - Anthropic API key (required for chat and writing feedback)
   - Student name
   - Parent email (for session summaries)

No build process or server required—runs entirely in the browser.

## Files

```
SpanishTutor/
├── index.html      # Main application (HTML, CSS, JavaScript)
├── curriculum.js   # 16 lessons with grammar content and vocabulary
└── README.md       # This file
```

## Curriculum Overview

| Lesson | Title | Days | Topics |
|--------|-------|------|--------|
| 1 | Pronunciación del Español | 3 | Vowels, consonants, stress & accents |
| 2 | Verbos y Pronombres | 3 | Subject pronouns, ser vs estar, present tense intro |
| 3 | Género y Número | 3 | Gender rules, plurals, article agreement |
| 4 | Verbos Regulares -AR | 3 | -AR verb conjugation, common verbs |
| 5 | Verbos Regulares -ER | 3 | -ER verb conjugation, common verbs |
| 6 | Verbos Regulares -IR | 3 | -IR verb conjugation, common verbs |
| 7 | Verbos Irregulares Comunes | 3 | Ir, tener, hacer, poder, querer, saber, conocer |
| 8 | Pronombres de Objeto | 3 | Direct and indirect object pronouns |
| 9 | Verbos Reflexivos | 3 | Reflexive verb conjugation and usage |
| 10 | El Pretérito | 3 | Preterite tense (completed past actions) |
| 11 | El Imperfecto | 3 | Imperfect tense (ongoing/habitual past) |
| 12 | Pretérito vs Imperfecto | 3 | When to use each past tense |
| 13 | El Futuro | 3 | Future tense formation and usage |
| 14 | El Condicional | 3 | Conditional mood |
| 15 | Los Mandatos | 3 | Commands (tú, usted, ustedes) |
| 16 | Introducción al Subjuntivo | 3 | Subjunctive mood basics |

## Technical Details

### State Management
- All progress stored in `localStorage`
- Persists across sessions
- Includes: lesson progress, vocabulary mastery, chat history, writing entries, streak data

### API Integration
- Uses Anthropic's Claude API (claude-sonnet-4-20250514)
- Requires `anthropic-dangerous-direct-browser-access` header for browser-based calls
- API key stored locally, never transmitted except to Anthropic

### Vocabulary Algorithm (SM-2)
```javascript
// Simplified SM-2 implementation
// quality: 2 (hard), 4 (good), 5 (easy)
// Calculates next review interval based on performance
```

## Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Anthropic API key (for AI features)
- Internet connection (for API calls only)

## Privacy

- All data stored locally in browser
- API key never leaves your device except for Anthropic API calls
- No analytics or tracking
- No external dependencies or CDNs

## Customization

### Modifying the Curriculum
Edit `curriculum.js` to:
- Add or modify lessons
- Change vocabulary words
- Adjust grammar explanations
- Customize writing prompts

### Adjusting Timers
In `index.html`, modify:
- `sessionTimeRemaining = 900` (15 minutes in seconds)
- `writingTimeRemaining = 300` (5 minutes in seconds)

## License

This project is provided for educational purposes. The curriculum is adapted from "Teach Yourself Spanish" by N. Scarlyn Wilson.

## Acknowledgments

- Grammar framework based on "Teach Yourself Spanish" by N. Scarlyn Wilson
- Spaced repetition algorithm inspired by SM-2 (SuperMemo)
- AI features powered by Anthropic's Claude
