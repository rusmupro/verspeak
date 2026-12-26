Deno.serve(async (req) => {
  try {
    const { subject, message, contact } = await req.json();

    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const chatId = Deno.env.get("TELEGRAM_CHAT_ID");
    if (!botToken || !chatId) {
      return Response.json({ error: "Telegram is not configured" }, { status: 500 });
    }

    const text = `📩 *Новое сообщение с сайта*\n\n*Тема:* ${subject}\n\n*Сообщение:*\n${message}\n\n*Контакт:* ${contact}`;

    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: "Markdown"
      })
    });

    if (!response.ok) {
      return Response.json({ error: "Failed to send message" }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});
