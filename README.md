# AI-Co-pilot

A powerful Next.js application acting as an AI-driven co-pilot for leaders, representatives, and constituency managers. The platform leverages advanced LLMs to provide intelligent tools for speech drafting, local news briefings, document analysis, map-based territory intelligence, and schedule management.

## 🌟 Key Features

- **🤖 Multi-Model AI capabilities**: Powered by **Google Gemini** and **Groq** for blazing fast, domain-specific AI tasks.
- **🎙️ AI Speech Studio**: Draft, edit, and fine-tune speeches with customizable parameters to hit the right tone.
- **📰 Smart News Briefing**: Get real-time, AI-summarized news feeds for immediate strategic awareness and event monitoring.
- **🗺️ Constituency Mapping**: Deep geographic insights and layer-toggle functionality via robust **Google Maps** integration.
- **📄 Document Intelligence**: Upload and analyze documents/PDFs seamlessly. Leverage AI to ask questions, extract key points, and summarize long texts.
- **📅 Schedule & Operations Hub**: Event and meeting tracking visually implemented with React Big Calendar.
- **📊 Analytics Dashboards**: Highly visual, interactive data representations built with Recharts and TanStack Table.

## 🛠️ Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, Lucide React (Icons)
- **State Management**: Zustand
- **AI SDKs**: `@google/generative-ai`, `groq-sdk`
- **Authentication**: NextAuth.js
- **Data Viz & UI**: `recharts`, `@tanstack/react-table`, `react-big-calendar`
- **Utilities**: `zod` (Validation), `pdf-parse`, `date-fns`

## 🚀 Getting Started

### Prerequisites

You will need an environment with Node.js and npm (or pnpm/yarn/bun) installed. Make sure to set up your API keys in the `.env` file for the AI providers and database configurations before starting the server.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/NAVNEET-PRATAP-BYTE/AI-Co-pilot.git
   cd AI-Co-pilot
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root of the project to add your keys (e.g., Google Gemini, Groq, Google Maps, NextAuth secret, etc.).

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the outcome.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📜 License

This project is licensed under the MIT License.
