# Saeed Ahmad | AI Generalist & Tech Solutions Specialist Portfolio

A full-stack, modern portfolio web application showcasing the expertise, projects, and services of **Saeed Ahmad**. Features an interactive 3D WebGL profile card that moves dynamically with cursor matrix tracking, alongside an embedded **Gemini-powered AI Assistant** capable of answering questions about Saeed's background in real time.

---

## ✨ Features

- **Interactive 3D Cursor Matrix**: Custom Three.js interactive profile showcase featuring real-time mouse/touch tilt vector calculations, dynamic point-lighting, orbiting particle fields, and responsive WebGL rendering.
- **Server-Side Gemini AI Assistant**: Powered by the official `@google/genai` SDK via Express `/api/chat` backend routes to securely query Gemini models while protecting API credentials.
- **Resilient Fallback Architecture**: Intelligent model fallback strategy and offline knowledge lookup to ensure uninterrupted response availability during high API demand spikes.
- **Modern Responsive Design**: Built with React 18, TypeScript, and Tailwind CSS with fluid mobile-first layouts, accessible typography, and smooth motion transitions.
- **Full Showcase Sections**:
  - **Hero**: Highlights core expertise with call-to-actions and interactive 3D profile module.
  - **About & Expertise**: Deep dive into AI systems design, automation workflows, and LLM integrations.
  - **Services**: Custom AI agents, enterprise automation, and full-stack solutions.
  - **Projects Showcase**: Highlighting real-world deployments with status tags and metrics.
  - **Interactive AI Chat**: Conversational interface for visitors to inquire about skills and experience.
  - **Contact & Socials**: Direct contact channels and social links.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js (`three` & `@types/three`)
- **Icons**: Lucide React (`lucide-react`)
- **Animations**: Motion (`motion/react`)

### Backend & AI API
- **Server**: Express.js (Node.js runtime)
- **AI Engine**: Google Gen AI SDK (`@google/genai`)
- **Build Tooling**: `esbuild` for bundling CommonJS server binaries (`dist/server.cjs`) and Vite for SPA asset compilation.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.x or higher)
- `npm` or `bun` package manager

### Environment Variables
Create a `.env` file in the root directory or set your environment variables:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

> **Note**: `GEMINI_API_KEY` is strictly used on the server side (`server.ts`) to keep keys hidden from the browser.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/saeed-ahmad-portfolio.git
   cd saeed-ahmad-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

---

## 📦 Scripts & Deployment

| Script | Command | Description |
| :--- | :--- | :--- |
| `npm run dev` | `tsx server.ts` | Launches the backend server with Vite dev middleware on port 3000 |
| `npm run build` | `vite build && esbuild ...` | Bundles frontend static assets to `dist/` and compiles server code to `dist/server.cjs` |
| `npm run start` | `node dist/server.cjs` | Starts the production Express server serving compiled assets and API endpoints |
| `npm run lint` | `tsc --noEmit` | Validates TypeScript type checks across the project |

---

## 📁 Project Structure

```text
├── src/
│   ├── assets/           # Generated images & static media assets
│   ├── components/       # Modular React components
│   │   ├── Profile3D.tsx # Three.js interactive 3D WebGL profile module
│   │   ├── Hero.tsx      # Hero section component
│   │   ├── ChatBot.tsx   # Interactive AI Assistant chat component
│   │   └── ...           # Additional UI sections (About, Services, Projects)
│   ├── App.tsx           # Primary application layout component
│   ├── main.tsx          # React application entry point
│   └── vite-env.d.ts     # TypeScript environment declarations
├── server.ts             # Express backend server & Gemini API proxy route
├── package.json          # Dependencies, scripts, and project manifest
├── metadata.json         # Platform capabilities configuration
└── README.md             # Project documentation
```

---

## 👨‍💻 Author

**Saeed Ahmad**
- Specialization: AI Generalist, Automation Specialist & Full-Stack Solutions
- Email: [skhan407145@gmail.com](mailto:skhan407145@gmail.com)

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
