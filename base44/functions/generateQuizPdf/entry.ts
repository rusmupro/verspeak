import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import { jsPDF } from 'npm:jspdf@2.5.1';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { quizData } = await req.json();

    const doc = new jsPDF();

    // Настройка шрифтов
    doc.setFont("helvetica");

    // Заголовок
    doc.setFontSize(24);
    doc.setTextColor(124, 58, 237); // violet-600
    doc.text("VERSPEAK", 55, 25);

    doc.setFontSize(18);
    doc.setTextColor(0, 0, 0);
    doc.text("Preliminary Estimate", 20, 50);

    // Горизонтальная линия
    doc.setDrawColor(124, 58, 237);
    doc.setLineWidth(0.5);
    doc.line(20, 55, 190, 55);

    let y = 70;

    // Event Type
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text("Event Type:", 20, y);
    doc.setTextColor(0, 0, 0);
    doc.text(quizData.eventType.charAt(0).toUpperCase() + quizData.eventType.slice(1), 80, y);
    y += 10;

    // Location
    doc.setTextColor(100, 100, 100);
    doc.text("Location:", 20, y);
    doc.setTextColor(0, 0, 0);
    doc.text(`${quizData.city}, ${quizData.country}`, 80, y);
    y += 10;

    // Event Dates
    doc.setTextColor(100, 100, 100);
    doc.text("Event Dates:", 20, y);
    y += 8;
    quizData.eventDays.forEach((day, index) => {
      doc.setTextColor(0, 0, 0);
      const dateStr = new Date(day.date).toLocaleDateString('en-US');
      doc.text(`  Day ${index + 1}: ${dateStr}, ${day.startTime} - ${day.endTime}`, 20, y);
      y += 7;
    });
    y += 3;

    // Duration
    doc.setTextColor(100, 100, 100);
    doc.text("Total Duration:", 20, y);
    doc.setTextColor(0, 0, 0);
    doc.text(`${quizData.duration} hours`, 80, y);
    y += 10;

    // Topic
    doc.setTextColor(100, 100, 100);
    doc.text("Topic:", 20, y);
    doc.setTextColor(0, 0, 0);
    const topicLines = doc.splitTextToSize(quizData.eventTopic, 110);
    doc.text(topicLines, 80, y);
    y += topicLines.length * 7 + 3;

    // Participants
    doc.setTextColor(100, 100, 100);
    doc.text("Number of Participants:", 20, y);
    doc.setTextColor(0, 0, 0);
    doc.text(quizData.participants, 80, y);
    y += 10;

    // Languages
    doc.setTextColor(100, 100, 100);
    doc.text("Translation Languages:", 20, y);
    doc.setTextColor(0, 0, 0);
    doc.text(`${quizData.sourceLanguage} → ${quizData.targetLanguages.join(", ")}`, 80, y);
    y += 10;

    // Interpreters
    doc.setTextColor(100, 100, 100);
    doc.text("Interpreters:", 20, y);
    doc.setTextColor(0, 0, 0);
    doc.text(quizData.needInterpreters === "yes" ? "Required" : "Provided by Client", 80, y);
    y += 15;

    // Price box
    doc.setFillColor(124, 58, 237);
    doc.rect(20, y, 170, 30, "F");
    
    const currencySymbols = {
      'USD': '$',
      'EUR': '€',
      'RUB': '₽',
      'CNY': '¥',
      'GBP': '£',
      'JPY': '¥',
      'INR': '₹'
    };
    
    const symbol = currencySymbols[quizData.currency] || quizData.currency;
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.text("Preliminary Cost:", 25, y + 12);
    doc.setFontSize(20);
    doc.text(`${symbol}${quizData.price}`, 25, y + 24);

    y += 40;

    // Note
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("* Final price is determined individually after consultation with the manager", 20, y);
    y += 10;

    // Contact Info
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("Client Contact Information:", 20, y);
    y += 8;
    doc.setFontSize(10);
    doc.text(`Name: ${quizData.contactName}`, 20, y);
    y += 6;
    doc.text(`Email: ${quizData.contactEmail}`, 20, y);
    y += 6;
    doc.text(`Phone: ${quizData.contactPhone}`, 20, y);

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("VERSPEAK © 2026 | sale@verspeak.com | verspeak.com", 105, 285, { align: "center" });

    const pdfBytes = doc.output('arraybuffer');

    return new Response(pdfBytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=verspeak-estimate.pdf'
      }
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});