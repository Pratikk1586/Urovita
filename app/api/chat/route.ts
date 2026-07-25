import { NextResponse } from 'next/server';
import { chatMessageSchema } from '../../../src/lib/validation';
import { retrieveRelevantKnowledge } from '../../../src/lib/chatbot/retrieve';
import { generateAnswer } from '../../../src/lib/chatbot/answer';

const rateLimitMap = new Map<string, { tokens: number; lastRefill: number }>();
const RATE_LIMIT_CAPACITY = 20;
const REFILL_INTERVAL = 60000; // 1 minute

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateLimitMap.get(ip) || { tokens: RATE_LIMIT_CAPACITY, lastRefill: now };

  const elapsed = now - bucket.lastRefill;
  if (elapsed >= REFILL_INTERVAL) {
    bucket.tokens = RATE_LIMIT_CAPACITY;
    bucket.lastRefill = now;
  }

  if (bucket.tokens > 0) {
    bucket.tokens--;
    rateLimitMap.set(ip, bucket);
    return false; // Not rate limited
  }

  return true; // Rate limited
}

const HOSPITAL_PHONE = "+91 98765 43210";

const FALLBACK_MESSAGES = {
  en: `I'm not able to answer that from Urovita's website information. For anything beyond this, please call us at ${HOSPITAL_PHONE} or message us on WhatsApp, and our team will help you directly.`,
  hi: `मैं यह जानकारी Urovita की वेबसाइट के डेटा से नहीं दे पा रहा हूं। इसके लिए कृपया ${HOSPITAL_PHONE} पर कॉल करें या हमें WhatsApp पर मैसेज करें, हमारी टीम आपकी सीधे मदद करेगी।`
};

export async function POST(req: Request) {
  // 1. Get client IP
  const ip = req.headers.get('x-forwarded-for') || 'anonymous';

  // 2. Apply Rate Limiting
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  let body: any;
  try {
    body = await req.json();
  } catch (err) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // 3. Validate request schema
  const parsed = chatMessageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.format() }, { status: 400 });
  }

  const { message, language, history } = parsed.data;

  try {
    // 4. Retrieve matching knowledge chunks
    const retrieval = await retrieveRelevantKnowledge(message);

    if (!retrieval.inScope || retrieval.chunks.length === 0) {
      return NextResponse.json({
        reply: FALLBACK_MESSAGES[language],
        inScope: false,
        sources: [],
        showContactActions: true
      });
    }

    // 5. Generate grounded answer
    const reply = await generateAnswer(message, retrieval.chunks, language, history);

    return NextResponse.json({
      reply,
      inScope: true,
      sources: retrieval.chunks.map(c => c.title),
      showContactActions: false
    });
  } catch (err) {
    // 6. Degrade gracefully on any exception
    console.error("Chat API error occurred:", err);
    return NextResponse.json({
      reply: FALLBACK_MESSAGES[language],
      inScope: false,
      sources: [],
      showContactActions: true
    });
  }
}
