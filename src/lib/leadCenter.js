// VERSPEAK contact forms deliver leads to the owner's shared Telegram lead
// center hosted by CallOne. The token never reaches the browser: this is the
// same public HTTPS form endpoint the CallOne landing uses.

const LEAD_CENTER_URL =
  import.meta.env.VITE_LEAD_CENTER_URL || 'https://callone.online/api/public/contact';
const UTM_KEYS = ['source', 'medium', 'campaign', 'content', 'term'];

function selectedLanguage() {
  try {
    return localStorage.getItem('selectedLanguage') || 'en';
  } catch {
    return 'en';
  }
}

function collectUtm() {
  const params = new URLSearchParams(window.location.search);
  const utm = {};
  for (const key of UTM_KEYS) {
    const value = params.get(`utm_${key}`);
    if (value) utm[key] = value.slice(0, 120);
  }
  return utm;
}

function currentReferrer() {
  if (!document.referrer) return '';
  try {
    const url = new URL(document.referrer);
    return `${url.origin}${url.pathname}`.slice(0, 500);
  } catch {
    return '';
  }
}

/**
 * Send one contact-form message to the common lead center.
 * `source` is a readable label of the form shown at the top of the card.
 */
export async function submitVerspeakLead({ name = '', contact = '', message = '', source = '' } = {}) {
  const contactText = String(contact).trim();
  const messageText = String(message).trim();
  if (contactText.length < 2 || messageText.length < 2) {
    throw new Error('Contact and message are required');
  }

  const payload = {
    project: 'verspeak',
    name: String(name).trim().slice(0, 80),
    contact: contactText.slice(0, 200),
    message: `${source ? `Форма: ${source}\n\n` : ''}${messageText}`.slice(0, 4000),
    page: (window.location.pathname || '/').slice(0, 300),
    referrer: currentReferrer(),
    locale: selectedLanguage(),
    utm: collectUtm(),
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const response = await fetch(LEAD_CENTER_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) {
      const error = new Error(`Lead center returned ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return await response.json().catch(() => ({ ok: true }));
  } finally {
    clearTimeout(timer);
  }
}

export function formatQuizLeadMessage(quiz = {}) {
  const languages = Array.isArray(quiz.targetLanguages)
    ? quiz.targetLanguages.join(', ')
    : quiz.targetLanguages || '—';
  const days = Array.isArray(quiz.eventDays)
    ? quiz.eventDays
        .map((day) => [day.date, day.startTime, day.endTime].filter(Boolean).join(' '))
        .filter(Boolean)
        .join('; ')
    : '—';
  return [
    'Заявка из квиза VERSPEAK',
    `Тип мероприятия: ${quiz.eventType || '—'}`,
    `Страна: ${quiz.country || '—'}`,
    `Город: ${quiz.city || '—'}`,
    `Тема: ${quiz.eventTopic || '—'}`,
    `Участники: ${quiz.participants || '—'}`,
    `Длительность: ${quiz.duration || '—'} ч`,
    `Язык оригинала: ${quiz.sourceLanguage || '—'}`,
    `Целевые языки: ${languages}`,
    `Нужны переводчики: ${quiz.needInterpreters || '—'}`,
    `Оценка: ${quiz.price ?? '—'} ${quiz.currency || ''}`.trim(),
    `Даты: ${days || '—'}`,
  ].join('\n');
}

export function quizLeadInput(quiz = {}) {
  return {
    name: quiz.contactName || '',
    contact: [quiz.contactEmail, quiz.contactPhone].filter(Boolean).join(' · ') || quiz.contactName || '',
    message: formatQuizLeadMessage(quiz),
    source: 'Квиз расчёта стоимости',
  };
}
