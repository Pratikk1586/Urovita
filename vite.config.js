import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'chat-api-middleware',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url === '/api/chat' && req.method === 'POST') {
            try {
              // Dynamically compile and load the source TS modules in dev mode
              const { retrieveRelevantKnowledge } = await server.ssrLoadModule('/src/lib/chatbot/retrieve.ts');
              const { generateAnswer } = await server.ssrLoadModule('/src/lib/chatbot/answer.ts');
              const { chatMessageSchema } = await server.ssrLoadModule('/src/lib/validation.js');

              let bodyStr = '';
              req.on('data', chunk => {
                bodyStr += chunk;
              });

              req.on('end', async () => {
                try {
                  const body = JSON.parse(bodyStr || '{}');
                  const parsed = chatMessageSchema.safeParse(body);
                  
                  if (!parsed.success) {
                    res.statusCode = 400;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ error: parsed.error.format() }));
                    return;
                  }

                  const { message, language, history } = parsed.data;
                  const retrieval = await retrieveRelevantKnowledge(message);

                  const HOSPITAL_PHONE = "+91 98765 43210";
                  const FALLBACK_MESSAGES = {
                    en: `I'm not able to answer that from Urovita's website information. For anything beyond this, please call us at ${HOSPITAL_PHONE} or message us on WhatsApp, and our team will help you directly.`,
                    hi: `मैं यह जानकारी Urovita की वेबसाइट के डेटा से नहीं दे पा रहा हूं। इसके लिए कृपया ${HOSPITAL_PHONE} पर कॉल करें या हमें WhatsApp पर मैसेज करें, हमारी टीम आपकी सीधे मदद करेगी।`
                  };

                  if (!retrieval.inScope || retrieval.chunks.length === 0) {
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({
                      reply: FALLBACK_MESSAGES[language],
                      inScope: false,
                      sources: [],
                      showContactActions: true
                    }));
                    return;
                  }

                  const reply = await generateAnswer(message, retrieval.chunks, language, history);

                  res.statusCode = 200;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({
                    reply,
                    inScope: true,
                    sources: retrieval.chunks.map(c => c.title),
                    showContactActions: false
                  }));
                } catch (err) {
                  console.error("Vite dev API middleware processing error:", err);
                  const language = bodyStr.includes('"language":"hi"') ? 'hi' : 'en';
                  const HOSPITAL_PHONE = "+91 98765 43210";
                  const fallback = {
                    en: `I'm not able to answer that from Urovita's website information. For anything beyond this, please call us at ${HOSPITAL_PHONE} or message us on WhatsApp, and our team will help you directly.`,
                    hi: `मैं यह जानकारी Urovita की वेबसाइट के डेटा से नहीं दे पा रहा हूं। इसके लिए कृपया ${HOSPITAL_PHONE} पर कॉल करें या हमें WhatsApp पर मैसेज करें, हमारी टीम आपकी सीधे मदद करेगी।`
                  };
                  res.statusCode = 200;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({
                    reply: fallback[language],
                    inScope: false,
                    sources: [],
                    showContactActions: true
                  }));
                }
              });
            } catch (err) {
              console.error("Error loading chat modules in Vite middleware:", err);
              next();
            }
          } else if (req.url === '/api/appointments' && req.method === 'POST') {
            try {
              const { AppointmentInput } = await server.ssrLoadModule('/src/lib/validation.js');

              let bodyStr = '';
              req.on('data', chunk => {
                bodyStr += chunk;
              });

              req.on('end', async () => {
                try {
                  const body = JSON.parse(bodyStr || '{}');
                  const parsed = AppointmentInput.safeParse(body);

                  if (!parsed.success) {
                    res.statusCode = 400;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ error: parsed.error.format() }));
                    return;
                  }

                  res.statusCode = 201;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({
                    success: true,
                    message: "Appointment created successfully (dev-mock)",
                    data: parsed.data
                  }));
                } catch (err) {
                  console.error("Vite dev API appointments processing error:", err);
                  res.statusCode = 500;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ error: "Internal Server Error" }));
                }
              });
            } catch (err) {
              console.error("Error loading validation module in appointments middleware:", err);
              next();
            }
          } else {
            next();
          }
        });
      }
    }
  ],
})

