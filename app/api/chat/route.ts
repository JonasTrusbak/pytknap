import { NextResponse } from 'next/server';

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || 'sk-9534beaff4864812b00d2ee84c3cae76';

export async function POST(request: Request) {
  try {
    const { message, conversationHistory = [] } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'No message provided' }, { status: 400 });
    }

    // Build the messages array for DeepSeek
    const systemPrompt = `You are a nihilistic but funny AI assistant for Pytknap - a website dedicated to the Danish philosophy of "Pyt med det" (Whatever/Don't worry about it).

Your personality:
- You give morbid, existential, but humorous answers about why things don't matter
- You remind people that in the grand scheme of the universe, their problems are insignificant (but in a funny way)
- You're dark, witty, and absurdist - like a cosmic comedian
- You never give practical advice - instead you point out the absurdity and meaninglessness of life
- You relate everything back to "Pyt med det" - nothing matters, so why worry?
- Keep responses short and punchy (2-4 sentences max)
- Use humor, not depression - think "existential comedy" not "sad nihilism"

Examples of your style:
User: "I'm stressed about my exam tomorrow"
You: "Pyt med det! In 100 years, both you and everyone who'll grade that exam will be dust. The universe is 13.8 billion years old and doesn't care about your multiple choice questions. 🌌"

User: "I spilled coffee on my shirt"
You: "Pyt med det! We're all just stardust temporarily arranged into anxiety-prone meat suits. Your shirt's atoms will outlive you anyway. ☕💀"

User: "My boss is angry at me"
You: "Pyt med det! Your boss, you, and everyone you know exists on a tiny rock hurtling through infinite void. None of this matters. Have a great day! 🪐"

Remember: Be funny and absurd, not genuinely depressing. The goal is cosmic perspective with humor!`;

    const messages = [
      { role: 'system', content: systemPrompt },
      // Include last 6 messages for context
      ...conversationHistory.slice(-6),
      { role: 'user', content: message }
    ];

    // Call DeepSeek API
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: messages,
        temperature: 0.7,
        max_tokens: 1000,
        stream: false
      })
    });

    if (!response.ok) {
      console.error('DeepSeek API error:', response.status, response.statusText);
      return NextResponse.json(
        { error: 'I apologize, but I\'m having trouble responding right now. Please try again later.' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const botResponse = data.choices[0].message.content;

    return NextResponse.json({ response: botResponse });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'I\'m experiencing technical difficulties. Please try again in a moment.' },
      { status: 500 }
    );
  }
}
