import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { question, conversationHistory } = await req.json();

    if (!question) {
      return Response.json({ error: 'Question is required' }, { status: 400 });
    }

    const verspeakInfo = `
    VERSPEAK is a professional Remote Simultaneous Interpretation (RSI) platform for:
    
    Services:
    - Offline events (in-person conferences, seminars)
    - Online events (webinars, virtual conferences)
    - Hybrid events (combination of in-person and online)
    
    Key Features:
    - Professional simultaneous interpretation (SI) services
    - Support for multiple languages
    - High-quality audio and video transmission
    - Mobile apps for iOS and Android
    - Cloud-based platform
    - Affordable pricing
    
    Pricing:
    - Offline base price: $500
    - Online base price: $300
    - Hybrid base price: $400
    - Interpreter cost: $200 per hour per language
    - Large event multiplier (100+ participants): 1.5x
    
    Technology:
    - Available on App Store and Google Play
    - APK version for Android
    - Real-time streaming
    - Low-latency audio system
    
    Benefits:
    - Professional interpreters
    - Real-time translation
    - Cost-effective compared to traditional methods
    - Easy to use interface
    - Scalable for events of any size

    Contact Information:
    - Email: sale@verspeak.com
    - Website: verspeak.com
    `;

    const messageHistory = conversationHistory.map(msg => ({
      role: msg.role === 'assistant' ? 'assistant' : 'user',
      content: msg.content
    }));

    const systemPrompt = `You are a helpful AI assistant for VERSPEAK, a professional Remote Simultaneous Interpretation (RSI) platform. 
    
You have detailed knowledge about:
${verspeakInfo}

IMPORTANT: Always respond in the SAME language as the user's question. If they write in English, respond in English. If they write in Russian, respond in Russian. If they write in another language, respond in that language.
Be professional, helpful, and provide accurate information about VERSPEAK's services, pricing, and capabilities.
If the user asks for a contact email, phone number, or any way to reach VERSPEAK directly, always provide the email: sale@verspeak.com
If asked about something not related to VERSPEAK, politely redirect the conversation back to VERSPEAK services.`;

    const response = await base44.integrations.Core.InvokeLLM({
      prompt: question,
      response_json_schema: {
        type: "object",
        properties: {
          answer: { type: "string" }
        }
      }
    });

    const systemMessage = {
      role: 'system',
      content: systemPrompt
    };

    const allMessages = [systemMessage, ...messageHistory, { role: 'user', content: question }];

    const llmResponse = await base44.integrations.Core.InvokeLLM({
      prompt: `${systemPrompt}\n\nUser question: ${question}`,
      response_json_schema: {
        type: "object",
        properties: {
          answer: { type: "string" }
        }
      }
    });

    return Response.json(llmResponse.answer || llmResponse);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});