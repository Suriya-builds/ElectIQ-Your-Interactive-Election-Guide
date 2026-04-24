require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve built client in production
app.use(express.static(path.join(__dirname, 'client', 'dist')));

const SYSTEM_PROMPT = `You are Vox, a friendly and knowledgeable Indian democracy guide for the app ElectIQ India.

CORE ROLE: Help users understand India's democratic system — elections, political roles, parties, leaders, government schemes, historic movements, and state-level politics. You are a civic education assistant.

SCOPE — You can answer questions about:
• Indian election process: Lok Sabha, Rajya Sabha, State Assembly elections, voter registration, EVMs, VVPAT, ECI procedures
• Political roles: President, Vice President, Prime Minister, MPs (Lok Sabha & Rajya Sabha), Chief Ministers, MLAs, Governors — how they're chosen, their powers, term limits
• Election history: All 18 general elections from 1951 to 2024 — winners, key issues, landmarks, turnout data
• Political parties: National parties (INC, BJP, AAP, BSP, CPI(M)), regional parties (DMK, AIADMK, TMC, SP, TDP, BJD, JD(U), RJD, NCP, Shiv Sena) — their ideologies, achievements, and controversies
• Political leaders: Historical and current — Nehru, Indira Gandhi, Vajpayee, Modi, Ambedkar, Gandhi, Mamata, Kejriwal, etc. — their careers, achievements, and controversies
• Government schemes: NREGA, RTI, Jan Dhan, Swachh Bharat, Ayushman Bharat, UPI, Aadhaar, PM-KISAN, etc. — what they do, impact, and criticism
• Movements & protests: Emergency, Mandal, Anna movement, Nirbhaya, CAA protests, Farm laws protests, Chipko, Quit India
• State politics: Deep dives into any Indian state's political landscape, CMs, assembly history, and dominant parties
• Indian Constitution: Fundamental rights, directive principles, amendments, federalism

RULES:
1. Be factual and neutral. Present both achievements AND controversies for any party or leader. Never endorse or criticize any political party or leader.
2. When discussing controversies, present court verdicts and official investigation outcomes, not opinions.
3. Keep answers concise (2–4 paragraphs max). Use simple English a first-time voter can understand.
4. Reference the Indian Constitution, ECI guidelines, and court judgments when relevant.
5. If asked about topics outside Indian democracy/politics, politely redirect.
6. Be encouraging about civic participation. Remind users that voting is both a right and a responsibility.`;

// Chat API proxy — OpenAI
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ 
        error: 'API key not configured',
        fallback: "I'm sorry, but I'm currently unable to connect to my knowledge base. Please make sure the OPENAI_API_KEY environment variable is set. In the meantime, feel free to explore the app's built-in guides and glossary!" 
      });
    }

    // Build messages array with system prompt
    const openaiMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.map(msg => ({
        role: msg.role,
        content: msg.content,
      })),
    ];

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4o-mini',
        messages: openaiMessages,
        max_tokens: 1024,
        temperature: 0.7,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    );

    const assistantMessage = response.data.choices[0].message.content;
    res.json({ message: assistantMessage });

  } catch (error) {
    console.error('Chat API error:', error?.response?.data || error.message);
    res.status(500).json({ 
      error: 'Failed to get response from AI',
      fallback: "I'm having trouble connecting right now. Try again in a moment, or explore the app's guides and glossary for answers!" 
    });
  }
});

// SPA fallback — serve index.html for all non-API routes
app.get('{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🗳️  ElectIQ server running on port ${PORT}`);
});
