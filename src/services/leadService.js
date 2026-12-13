/**
 * Service to transmit customer leads and contact requests directly to Google Sheets
 * with offline queue persistence when disconnected.
 */

export const GOOGLE_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyHspaozW5Ic0PNV5AmTfVCRwc8D0TIPp42F-U2siG1ZL98ERVNUkwx0S9DTKBLfeWpLA/exec';

const QUEUE_KEY = 'mfcalc_queued_leads_v1';

function readQueue() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQueue(items) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

async function postLeadPayload(payload) {
  await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
  });
}

export async function flushQueuedLeads() {
  if (typeof window === 'undefined' || !navigator.onLine || !GOOGLE_SHEETS_WEBHOOK_URL) {
    return 0;
  }
  const queue = readQueue();
  if (queue.length === 0) return 0;

  const remaining = [];
  let sentCount = 0;

  for (const item of queue) {
    try {
      await postLeadPayload(item);
      sentCount += 1;
    } catch {
      remaining.push(item);
    }
  }

  writeQueue(remaining);
  return sentCount;
}

/**
 * Submit lead data to Google Sheets (queues locally when offline)
 * @param {Object} leadData
 * @returns {Promise<{success: boolean, mode: string, message: string}>}
 */
export async function submitLeadToGoogleSheet(leadData) {
  const payload = {
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    name: leadData.name || '',
    phone: leadData.phone || '',
    email: leadData.email || '',
    calculatorType: leadData.calculatorType || 'SIP Calculator',
    investmentOrLoanAmount: leadData.investmentOrLoanAmount || '',
    tenure: leadData.tenure || '',
    rate: leadData.rate || '',
    projectedResult: leadData.projectedResult || '',
    notes: leadData.notes || '',
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
  };

  if (!GOOGLE_SHEETS_WEBHOOK_URL) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      success: true,
      mode: 'mock',
      message: 'Request saved locally in demo mode.',
    };
  }

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    writeQueue([...readQueue(), payload]);
    return {
      success: true,
      mode: 'queued',
      message: 'You are offline. Your request has been queued and will sync automatically when you reconnect.',
    };
  }

  try {
    await postLeadPayload(payload);
    return {
      success: true,
      mode: 'live',
      message: 'Request submitted successfully!',
    };
  } catch (error) {
    console.warn('Webhook request failed; queuing offline:', error);
    writeQueue([...readQueue(), payload]);
    return {
      success: true,
      mode: 'queued',
      message: 'Network interrupted. Your request is saved safely and will sync automatically when back online.',
    };
  }
}
