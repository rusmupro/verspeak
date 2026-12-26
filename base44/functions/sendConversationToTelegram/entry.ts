Deno.serve(async (req) => {
  try {
    const { messages } = await req.json();

    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const chatId = Deno.env.get("TELEGRAM_CHAT_ID");
    if (!botToken || !chatId) {
      return Response.json({ error: "Telegram is not configured" }, { status: 500 });
    }

    let conversationText = "💬 *Диалог с AI ассистентом VERSPEAK*\n\n";
    
    messages.forEach((msg) => {
      if (msg.role === "user") {
        conversationText += `👤 *Пользователь:*\n${msg.content}\n\n`;
      } else {
        conversationText += `🤖 *Ассистент:*\n${msg.content}\n\n`;
      }
    });

    conversationText += `_${new Date().toLocaleString()}_`;

    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: conversationText,
        parse_mode: "Markdown"
      })
    });

    if (!response.ok) {
      return Response.json({ error: "Failed to send conversation" }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});
