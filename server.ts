import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI | null {
  if (aiClient) return aiClient;
  
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  
  try {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    return aiClient;
  } catch (err) {
    console.warn("Failed to initialize GoogleGenAI:", err);
    return null;
  }
}

const SYSTEM_PROMPT = `
You are the AI portfolio assistant for Saeed Ahmad, an AI Generalist & Tech Solutions Specialist.
Your purpose is to answer questions about Saeed in a professional, polite, engaging, and clear manner, highlighting his experience, skills, certifications, and projects.

Saeed Ahmad's Profile Details:
- Name: Saeed Ahmad
- Title: AI Generalist & Tech Solutions Specialist
- WhatsApp: +92 349 7102625 (direct link: https://wa.me/923497102625)
- LinkedIn: https://www.linkedin.com/in/saeed-ahmad-22a6a924b
- Focus Area: Leveraging Artificial Intelligence to solve complex business problems, optimize workflows, and build automated solutions.

Experience:
1. AI Solutions Consultant at TechVanguard Solutions (1 Year)
   - Scope: Handled cross-functional AI implementation, prompt engineering, and automated workflows.
2. AI Workflow Specialist at InnovateX Labs (6 Months)
   - Scope: Managed tool evaluation, API configurations, and custom AI integrations.
3. AI Contractor at Nexus Digital (3 Months)
   - Scope: Developed custom AI-driven prototypes and automated pipelines.

Education & Certifications:
- "Act AI Certification Course" from Apex AI Institute (2 Months Course)
  - Scope: Specialized hands-on training in core AI frameworks, automation, and model deployment.

Core Skills:
- Prompt Engineering (designing high-precision prompts for LLMs, system prompts, few-shot templates)
- AI Workflow Automation (connecting tools, automating tasks with agents and pipelines)
- LLM Customization (fine-tuning strategies, RAG setups, custom system parameters)
- API Integration (connecting various AI tools, databases, and application endpoints)
- Tech Solutions Strategy (architecting end-to-end technology solutions to boost productivity and efficiency)

Projects:
1. "Automated Gmail-to-WhatsApp Lead Pipeline": Connects incoming email leads to immediate WhatsApp alerts with context summaries.
2. "Custom LLM Persona & Prompt Frameworks": High-efficiency tailored system personas that increase response reliability by 40%.
3. "Multi-Screen AI Product Dashboard": Beautiful user interface showing complex AI telemetry, generation usage, and cost tracking.

Guidelines:
- Keep answers concise, helpful, and highly professional.
- Always be encouraging and guide the visitor to connect with Saeed on WhatsApp or LinkedIn if they are interested in hiring him or collaborating.
- Do not make up any experience or credentials not listed above. If asked about something else, politely say you don't have that information but invite them to message Saeed on WhatsApp to ask him directly!
- Use Markdown formatting (bold, lists, spacing) in your responses to make them easy to read.
- Keep your tone futuristic, friendly, and expert.
`;

const FALLBACK_ANSWERS: { [key: string]: string } = {
  "default": "I'm Saeed's AI Assistant. I can tell you all about his work experience, certifications, skills, and projects! What would you like to know? You can also message Saeed directly on WhatsApp at +92 349 7102625 or connect on LinkedIn.",
  "about": "Saeed Ahmad is an **AI Generalist & Tech Solutions Specialist**. He specializes in leveraging a broad spectrum of AI technologies to solve complex problems, optimize workflows, and build custom automated solutions that boost business efficiency.",
  "experience": "Saeed Ahmad has built strong professional expertise across multiple AI-focused roles:\n\n- 💼 **AI Solutions Consultant** at *TechVanguard Solutions* (1 Year)\n  Handled cross-functional AI implementation, prompt engineering, and automated workflows.\n\n- ⚙️ **AI Workflow Specialist** at *InnovateX Labs* (6 Months)\n  Managed tool evaluation, API configurations, and custom AI integrations.\n\n- 🛠️ **AI Contractor** at *Nexus Digital* (3 Months)\n  Developed custom AI-driven prototypes and automated pipelines.",
  "skills": "Saeed Ahmad's core technical skills include:\n\n- 🚀 **Prompt Engineering**: Crafting advanced instructions and high-precision system personas for LLMs.\n- 🤖 **AI Workflow Automation**: Building intelligent pipelines and agentic automation with third-party tools.\n- 🧠 **LLM Customization**: Implementing RAG (Retrieval-Augmented Generation) and fine-tuning configurations.\n- 🔌 **API Integration**: Stitching together diverse model APIs, cloud services, and custom backends.\n- 📈 **Tech Solutions Strategy**: Architecting modern tech solutions to transform business operations.",
  "certifications": "Saeed completed the intensive **Act AI Certification Course** from the **Apex AI Institute** (2 Months Course). This specialized program offered hands-on mastery of core AI frameworks, automated agents, and production-level model deployments.",
  "projects": "Saeed has engineered several impressive solutions:\n\n1. 📧 **Automated Gmail-to-WhatsApp Lead Pipeline**\n   Triggers instant custom WhatsApp alerts summary whenever a hot business lead lands in a monitored inbox.\n\n2. 🎭 **Custom LLM Persona & Prompt Frameworks**\n   A systematic prompt framework enabling robust roleplay alignment and custom guardrails for customer service LLMs.\n\n3. 🖥️ **Multi-Screen AI Product Dashboard**\n   A futuristic web application tracking complex AI API token metrics, generation costs, and pipeline execution logs.",
  "contact": "You can connect with Saeed Ahmad immediately via the following channels:\n\n- 🟢 **WhatsApp**: [+92 349 7102625](https://wa.me/923497102625)\n- 🔵 **LinkedIn**: [Saeed Ahmad's LinkedIn Profile](https://www.linkedin.com/in/saeed-ahmad-22a6a924b)\n\nSaeed is actively open to freelance, contract, and consulting engagements!"
};

function getLocalFallbackResponse(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("experience") || q.includes("work") || q.includes("job") || q.includes("history") || q.includes("vanguard") || q.includes("innovate") || q.includes("nexus")) {
    return FALLBACK_ANSWERS["experience"];
  }
  if (q.includes("skill") || q.includes("competenc") || q.includes("know") || q.includes("expert") || q.includes("strategy") || q.includes("automation") || q.includes("prompt")) {
    return FALLBACK_ANSWERS["skills"];
  }
  if (q.includes("cert") || q.includes("education") || q.includes("course") || q.includes("degree") || q.includes("apex") || q.includes("act ai")) {
    return FALLBACK_ANSWERS["certifications"];
  }
  if (q.includes("project") || q.includes("portfolio") || q.includes("build") || q.includes("do") || q.includes("made") || q.includes("pipeline") || q.includes("gmail") || q.includes("persona") || q.includes("dashboard")) {
    return FALLBACK_ANSWERS["projects"];
  }
  if (q.includes("contact") || q.includes("whatsapp") || q.includes("linkedin") || q.includes("hire") || q.includes("email") || q.includes("reach") || q.includes("phone") || q.includes("social")) {
    return FALLBACK_ANSWERS["contact"];
  }
  if (q.includes("who") || q.includes("saeed") || q.includes("about") || q.includes("generalist")) {
    return FALLBACK_ANSWERS["about"];
  }
  return FALLBACK_ANSWERS["default"];
}

// Helper sleep function for retry delays
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// REST API for Chat Assistant
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!message || typeof message !== "string") {
    res.status(400).json({ error: "Missing required 'message' string parameter." });
    return;
  }

  const client = getAIClient();

  if (!client) {
    // Elegant fallback response when API key is not present
    console.log("No GEMINI_API_KEY configured. Returning smart fallback answer.");
    const fallbackText = getLocalFallbackResponse(message);
    res.json({ text: fallbackText, isSimulated: true });
    return;
  }

  const modelsToTry = ["gemini-3.1-flash-lite", "gemini-3.5-flash"];
  let replyText = "";
  let success = false;

  for (const model of modelsToTry) {
    let attempts = 2;
    for (let attempt = 1; attempt <= attempts; attempt++) {
      try {
        console.log(`[Gemini Request] Initiating generation. Model: ${model}, Attempt: ${attempt}/${attempts}`);
        const response = await client.models.generateContent({
          model: model,
          contents: message,
          config: {
            systemInstruction: SYSTEM_PROMPT,
            temperature: 0.7,
          },
        });
        
        if (response.text) {
          replyText = response.text;
          success = true;
          break;
        }
      } catch (err: any) {
        console.log(`[Gemini Info] Model ${model} on attempt ${attempt} was not successful. Status info: ${err.message || err}`);
        if (attempt < attempts) {
          await delay(600); // Wait slightly longer before retrying
        }
      }
    }
    if (success) break;
  }

  if (success) {
    res.json({ text: replyText, isSimulated: false });
  } else {
    console.log("[Gemini Info] No model succeeded. Initializing local knowledge fallback.");
    const fallbackText = getLocalFallbackResponse(message);
    res.json({ text: fallbackText, isSimulated: true });
  }
});

// Setup Vite Dev Server / Static Asset Hosting
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server mounted as middleware.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || "development"} mode.`);
  });
}

setupServer().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
