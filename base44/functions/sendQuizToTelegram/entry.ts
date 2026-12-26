Deno.serve(async (req) => {
  try {
    const body = await req.json();
    const {
      eventType,
      country,
      city,
      eventDays,
      eventTopic,
      participants,
      sourceLanguage,
      targetLanguages,
      needInterpreters,
      price,
      currency,
      contactName,
      contactEmail,
      contactPhone,
      duration
    } = body;

    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const chatId = Deno.env.get("TELEGRAM_CHAT_ID");
    if (!botToken || !chatId) {
      return Response.json({ error: "Telegram is not configured" }, { status: 500 });
    }

    // Format the message
    const datesText = eventDays
      .map(day => `${day.date} ${day.startTime}-${day.endTime}`)
      .join('\n');

    const message = `🎯 <b>New Quiz Submission</b>

<b>Event Details:</b>
📍 <b>Location:</b> ${city}, ${country}
📅 <b>Type:</b> ${eventType}
🗓️ <b>Dates:</b>
${datesText}
⏱️ <b>Duration:</b> ${duration}h
👥 <b>Participants:</b> ${participants}
🎤 <b>Topic:</b> ${eventTopic}

<b>Translation:</b>
🌐 <b>From:</b> ${sourceLanguage}
🔄 <b>To:</b> ${targetLanguages.join(', ')}
👨‍💼 <b>Need Interpreters:</b> ${needInterpreters === 'yes' ? 'Yes' : 'No'}

<b>Estimate:</b>
💰 <b>Price:</b> ${price} ${currency}

<b>Contact Info:</b>
👤 <b>Name:</b> ${contactName}
📧 <b>Email:</b> ${contactEmail}
📱 <b>Phone:</b> ${contactPhone}`;

    // Send to Telegram
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
    
    const telegramResponse = await fetch(telegramUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML'
      })
    });

    const telegramData = await telegramResponse.json();

    if (!telegramData.ok) {
      return Response.json({
        error: 'Failed to send Telegram message',
        details: telegramData.description,
        sent: false
      }, { status: 200 });
    }

    return Response.json({
      success: true,
      sent: true,
      message: 'Quiz submitted and Telegram notification sent'
    });
  } catch (error) {
    return Response.json({ 
      error: error.message,
      sent: false 
    }, { status: 500 });
  }
});
