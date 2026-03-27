# 🏛️ AI Co-Pilot for Public Leaders & Administrators
## Team: Mekoramas | Complete Engineering Plan (Phase 1)

---

## 📌 Table of Contents

1. [Phase Overview](#1-phase-overview)
2. [Next.js Folder Structure](#2-nextjs-folder-structure)
3. [Page-by-Page UI/UX + Tech Breakdown](#3-page-by-page-uiux--tech-breakdown)
4. [LLM System Prompts](#4-llm-system-prompts)
5. [Supabase Database — Full Schema & Setup Roadmap](#5-supabase-database--full-schema--setup-roadmap)
6. [Environment Variables](#6-environment-variables)
7. [Package List (Phase 1)](#7-package-list-phase-1)

---

## 1. Phase Overview

### Phase 1 — Build & Demo (Current)
- **Framework:** Next.js 14+ (App Router, TypeScript)
- **Database:** Supabase 
- **Deployment:** Vercel (frontend + API routes) OR Render (if background services needed)
- **LLMs:** Gemini API (primary) two apis are present in the .env file
- **News:** https://newsapi.ai/
- **Map:** [
    function initMap(): void {
  const map = new google.maps.Map(
    document.getElementById("map") as HTMLElement,
    {
      zoom: 13,
      center: { lat: 34.04924594193164, lng: -118.24104309082031 },
    }
  );

  const trafficLayer = new google.maps.TrafficLayer();

  trafficLayer.setMap(map);
}

declare global {
  interface Window {
    initMap: () => void;
  }
}
window.initMap = initMap;
export {};

Clone Sample
Git and Node.js are required to run this sample locally. Follow these instructions to install Node.js and NPM. The following commands clone, install dependencies and start the sample application.


  git clone -b sample-layer-traffic https://github.com/googlemaps/js-samples.git
  cd js-samples
  npm i
  npm start
]
- **Demo:** Localhost with Supabase cloud instance
- **RAG Chatbot:** Folder scaffolded, implementation deferred to Phase 2

### Phase 2 — Production (Planned)
- VAPI Voice Agent integration
- Neo4j Knowledge Graph
- BullMQ background job workers
- WhatsApp alerting
- Mobile PWA

---

## 2. Next.js Folder Structure

```
ai-copilot/
│
├── app/                                    # Next.js App Router Root
│   │
│   ├── (auth)/                             # Auth route group — no sidebar
│   │   ├── login/
│   │   │   └── page.tsx                    # /login
│   │   ├── onboarding/
│   │   │   └── page.tsx                    # /onboarding (wizard)
│   │   └── layout.tsx                      # Auth layout (centered card)
│   │
│   ├── (root)/                             # Public marketing pages — no sidebar
│   │   ├── page.tsx                        # / Landing page
│   │   └── layout.tsx                      # Landing layout (navbar + footer)
│   │
│   ├── (dashboard)/                        # Protected routes — with sidebar
│   │   ├── layout.tsx                      # Dashboard layout (Sidebar + TopBar)
│   │   │
│   │   ├── dashboard/
│   │   │   └── page.tsx                    # /dashboard — Command center
│   │   │
│   │   ├── map/
│   │   │   └── page.tsx                    # /map — Live constituency map
│   │   │
│   │   ├── news/
│   │   │   ├── page.tsx                    # /news — News intelligence feed
│   │   │   └── [id]/
│   │   │       └── page.tsx                # /news/[id] — Article detail + AI analysis
│   │   │
│   │   ├── speech/
│   │   │   ├── page.tsx                    # /speech — Speech drafting studio
│   │   │   └── [id]/
│   │   │       └── page.tsx                # /speech/[id] — Edit existing draft
│   │   │
│   │   ├── documents/
│   │   │   ├── page.tsx                    # /documents — Document hub
│   │   │   └── [id]/
│   │   │       └── page.tsx                # /documents/[id] — Doc viewer + summary
│   │   │
│   │   ├── meetings/
│   │   │   ├── page.tsx                    # /meetings — Meeting list + recorder
│   │   │   └── [id]/
│   │   │       └── page.tsx                # /meetings/[id] — Transcript + summary
│   │   │
│   │   ├── email/
│   │   │   └── page.tsx                    # /email — Email intelligence digest
│   │   │
│   │   ├── analytics/
│   │   │   └── page.tsx                    # /analytics — Constituency analytics
│   │   │
│   │   ├── complaints/
│   │   │   └── page.tsx                    # /complaints — Complaint tracker
│   │   │
│   │   ├── schemes/
│   │   │   └── page.tsx                    # /schemes — Govt schemes tracker
│   │   │
│   │   ├── schedule/
│   │   │   └── page.tsx                    # /schedule — AI schedule manager
│   │   │
│   │   ├── chat/
│   │   │   └── page.tsx                    # /chat — RAG AI chat (Phase 2, stub)
│   │   │
│   │   └── settings/
│   │       └── page.tsx                    # /settings — Profile + preferences
│   │
│   └── api/                                # Next.js API Route Handlers
│       │
│       ├── auth/
│       │   └── [...nextauth]/
│       │       └── route.ts                # NextAuth.js handler
│       │
│       ├── ai/
│       │   ├── speech/
│       │   │   └── route.ts                # POST /api/ai/speech
│       │   ├── summarize/
│       │   │   └── route.ts                # POST /api/ai/summarize
│       │   ├── news-analyze/
│       │   │   └── route.ts                # POST /api/ai/news-analyze
│       │   ├── meeting-summary/
│       │   │   └── route.ts                # POST /api/ai/meeting-summary
│       │   ├── email-digest/
│       │   │   └── route.ts                # POST /api/ai/email-digest
│       │   └── chat/
│       │       └── route.ts                # POST /api/ai/chat (RAG — Phase 2 stub)
│       │
│       ├── news/
│       │   ├── fetch/
│       │   │   └── route.ts                # GET /api/news/fetch
│       │   └── prioritize/
│       │       └── route.ts                # POST /api/news/prioritize
│       │
│       ├── map/
│       │   ├── traffic/
│       │   │   └── route.ts                # GET /api/map/traffic
│       │   └── incidents/
│       │       └── route.ts                # GET/POST /api/map/incidents
│       │
│       ├── documents/
│       │   ├── upload/
│       │   │   └── route.ts                # POST /api/documents/upload
│       │   └── analyze/
│       │       └── route.ts                # POST /api/documents/analyze
│       │
│       ├── meetings/
│       │   └── transcribe/
│       │       └── route.ts                # POST /api/meetings/transcribe
│       │
│       ├── email/
│       │   └── sync/
│       │       └── route.ts                # POST /api/email/sync
│       │
│       └── constituency/
│           ├── stats/
│           │   └── route.ts                # GET /api/constituency/stats
│           └── complaints/
│               └── route.ts                # GET/POST /api/constituency/complaints
│
│
├── components/                             # All reusable UI components
│   │
│   ├── ui/                                 # shadcn/ui base primitives
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── select.tsx
│   │   ├── textarea.tsx
│   │   ├── toast.tsx
│   │   ├── tabs.tsx
│   │   ├── progress.tsx
│   │   ├── skeleton.tsx
│   │   ├── separator.tsx
│   │   ├── tooltip.tsx
│   │   ├── sheet.tsx                       # Mobile slide-over panel
│   │   └── avatar.tsx
│   │
│   ├── layout/                             # Structural layout components
│   │   ├── Sidebar.tsx                     # Left navigation sidebar
│   │   ├── TopBar.tsx                      # Top header with search + profile
│   │   ├── MobileNav.tsx                   # Bottom nav for mobile
│   │   ├── PageHeader.tsx                  # Reusable page title + breadcrumb
│   │   └── DashboardShell.tsx              # Wraps all dashboard pages
│   │
│   ├── dashboard/
│   │   ├── StatsGrid.tsx                   # 4-card stat overview row
│   │   ├── NewsKanban.tsx                  # Drag-drop news priority board
│   │   ├── NewsKanbanCard.tsx              # Individual kanban news card
│   │   ├── LiveAlertsPanel.tsx             # Real-time alert feed
│   │   ├── QuickActionsBar.tsx             # Shortcut buttons row
│   │   ├── ConstituencyMiniMap.tsx         # Embedded small map
│   │   └── AiGreeting.tsx                  # Dynamic AI welcome message
│   │
│   ├── map/
│   │   ├── MapView.tsx                     # Main Mapbox map container
│   │   ├── TrafficLayer.tsx                # Road traffic overlay
│   │   ├── CrowdHeatmapLayer.tsx           # Mob density heatmap
│   │   ├── IncidentPins.tsx                # Issue markers on map
│   │   ├── LayerTogglePanel.tsx            # Show/hide layer controls
│   │   ├── TimeSlider.tsx                  # Historical time scrubber
│   │   ├── MapInfoCard.tsx                 # Location click popup
│   │   ├── LocationSearch.tsx              # Search bar over map
│   │   └── IncidentReportForm.tsx          # Quick report dialog
│   │
│   ├── news/
│   │   ├── NewsFeed.tsx                    # Scrollable news list
│   │   ├── NewsCard.tsx                    # Individual article card
│   │   ├── NewsDetailPanel.tsx             # Full article + AI analysis
│   │   ├── NewsFilters.tsx                 # Topic + source filter bar
│   │   ├── NewsSentimentChart.tsx          # Recharts donut sentiment
│   │   ├── NewsVolumeChart.tsx             # Topic volume bar chart
│   │   ├── TrendingTopics.tsx              # Trending keyword list
│   │   ├── NewsAnalyticsPanel.tsx          # Right analytics sidebar
│   │   └── AiNewsBreifing.tsx              # AI-generated daily brief card
│   │
│   ├── speech/
│   │   ├── SpeechPromptPanel.tsx           # Left input panel
│   │   ├── SpeechEditor.tsx                # TipTap rich text editor
│   │   ├── SpeechToolbar.tsx               # Formatting toolbar
│   │   ├── SpeechTemplateList.tsx          # Sidebar template picker
│   │   ├── TeleprompterModal.tsx           # Full-screen teleprompter
│   │   ├── SpeechHistoryList.tsx           # Previous drafts list
│   │   └── SpeechExportMenu.tsx            # Export PDF/DOCX/copy
│   │
│   ├── documents/
│   │   ├── DocumentUploader.tsx            # Drag-drop upload zone
│   │   ├── DocumentList.tsx                # Table of uploaded docs
│   │   ├── DocumentViewer.tsx              # PDF/DOC inline viewer
│   │   ├── DocumentSummaryPanel.tsx        # AI summary + highlights
│   │   ├── ActionItemsCard.tsx             # Extracted to-dos
│   │   └── DocumentTagManager.tsx          # Tag/category assignment
│   │
│   ├── meetings/
│   │   ├── MeetingList.tsx                 # List of past meetings
│   │   ├── MeetingCard.tsx                 # Individual meeting card
│   │   ├── MeetingRecorder.tsx             # Browser mic recorder
│   │   ├── TranscriptViewer.tsx            # Scrollable transcript
│   │   ├── MeetingSummaryCard.tsx          # AI summary + decisions
│   │   ├── ActionItemsList.tsx             # Meeting action items
│   │   └── MeetingScheduler.tsx            # New meeting form
│   │
│   ├── email/
│   │   ├── EmailList.tsx                   # Prioritized email list
│   │   ├── EmailCard.tsx                   # Individual email card
│   │   ├── EmailSummaryView.tsx            # AI summary + reply draft
│   │   ├── EmailStatsBar.tsx               # Unread/urgent counts
│   │   └── GmailConnectPrompt.tsx          # OAuth connect CTA
│   │
│   ├── analytics/
│   │   ├── ComplaintTrendChart.tsx         # Line chart
│   │   ├── IssueBreakdownPie.tsx           # Pie chart
│   │   ├── BudgetUtilizationBar.tsx        # Bar chart
│   │   ├── CitizenSatisfactionGauge.tsx    # Gauge/radial chart
│   │   ├── AiPredictionsCard.tsx           # AI forecast card
│   │   ├── WardComparisonTable.tsx         # Ward-level data table
│   │   └── ResponseTimeHeatmap.tsx         # Heatmap calendar
│   │
│   ├── complaints/
│   │   ├── ComplaintTable.tsx              # Filterable data table
│   │   ├── ComplaintCard.tsx               # Card view alternative
│   │   ├── ComplaintFilterBar.tsx          # Status/category filters
│   │   ├── ComplaintStatusBadge.tsx        # Color-coded status pill
│   │   └── ComplaintDetailDialog.tsx       # Click-to-open detail modal
│   │
│   ├── schemes/
│   │   ├── SchemeGrid.tsx                  # Card grid of schemes
│   │   ├── SchemeCard.tsx                  # Individual scheme card
│   │   ├── SchemeProgressBar.tsx           # Implementation progress
│   │   └── SchemeDetailModal.tsx           # Scheme detail + AI brief
│   │
│   ├── schedule/
│   │   ├── CalendarView.tsx                # Weekly calendar
│   │   ├── EventCard.tsx                   # Calendar event card
│   │   ├── AiScheduleSuggestions.tsx       # AI recommendation panel
│   │   ├── AddEventModal.tsx               # New event form
│   │   └── UpcomingDeadlines.tsx           # Deadlines from docs/meetings
│   │
│   └── chat/                               # Phase 2 — scaffolded only
│       ├── ChatWindow.tsx                  # Main chat interface
│       ├── ChatMessage.tsx                 # Individual message bubble
│       ├── ChatInput.tsx                   # Input + mic button
│       ├── ChatHistory.tsx                 # Past conversations sidebar
│       └── SuggestedPrompts.tsx            # Quick prompt chips
│
│
├── lib/                                    # Core logic and services
│   │
│   ├── ai/
│   │   ├── gemini.ts                       # Gemini API client + helpers
│   │   ├── groq.ts                         # Groq API client + helpers
│   │   ├── router.ts                       # Model selection logic
│   │   └── prompts/
│   │       ├── speechPrompts.ts            # Speech generation prompts
│   │       ├── summaryPrompts.ts           # Document/news summary prompts
│   │       ├── newsAnalysisPrompts.ts      # News scoring + sentiment prompts
│   │       ├── meetingPrompts.ts           # Meeting summary prompts
│   │       ├── emailPrompts.ts             # Email triage prompts
│   │       └── chatPrompts.ts              # RAG chat system prompt (Phase 2)
│   │
│   ├── rag/                                # Phase 2 — scaffolded
│   │   ├── embeddings.ts                   # Embedding generation (placeholder)
│   │   ├── retriever.ts                    # Vector search (placeholder)
│   │   └── chain.ts                        # LangChain RAG chain (placeholder)
│   │
│   ├── supabase/
│   │   ├── client.ts                       # Browser Supabase client
│   │   ├── server.ts                       # Server-side Supabase client
│   │   ├── admin.ts                        # Admin client (service role)
│   │   └── types.ts                        # Generated Supabase types
│   │
│   ├── news/
│   │   ├── fetcher.ts                      # Multi-source news fetcher
│   │   ├── deduplicator.ts                 # URL-hash dedup logic
│   │   ├── prioritizer.ts                  # AI priority scoring
│   │   └── sources.ts                      # API source config + endpoints
│   │
│   ├── map/
│   │   ├── mapboxClient.ts                 # Mapbox token + config
│   │   └── trafficProcessor.ts             # Traffic data normalization
│   │
│   ├── email/
│   │   └── gmailClient.ts                  # Gmail OAuth + fetch helpers
│   │
│   └── utils/
│       ├── cn.ts                           # Tailwind class merger
│       ├── formatters.ts                   # Date, number formatters
│       ├── validators.ts                   # Zod schemas
│       └── constants.ts                    # App-wide constants
│
│
├── hooks/                                  # Custom React hooks
│   ├── useNewsKanban.ts                    # Kanban drag state + Supabase sync
│   ├── useMapData.ts                       # Map layers + real-time incidents
│   ├── useNewsFeed.ts                      # News fetch + filter + sort
│   ├── useRealtimeAlerts.ts                # Supabase Realtime subscription
│   ├── useAiStream.ts                      # Streaming AI response handler
│   ├── useDocumentUpload.ts                # Upload + processing state
│   ├── useMeetingRecorder.ts               # MediaRecorder API hook
│   ├── useSchedule.ts                      # Calendar events CRUD
│   └── useConstituencyStats.ts             # Dashboard stats fetcher
│
│
├── store/                                  # Zustand global state
│   ├── userStore.ts                        # Auth user + profile
│   ├── uiStore.ts                          # Sidebar, modals, theme
│   ├── newsStore.ts                        # News items + kanban columns
│   ├── mapStore.ts                         # Active layers, selected location
│   └── alertsStore.ts                      # Real-time alerts queue
│
│
├── types/                                  # TypeScript type definitions
│   ├── user.ts
│   ├── news.ts
│   ├── map.ts
│   ├── speech.ts
│   ├── document.ts
│   ├── meeting.ts
│   ├── email.ts
│   ├── complaint.ts
│   ├── scheme.ts
│   ├── analytics.ts
│   └── supabase.ts                         # Supabase row types (auto-gen)
│
│
├── config/
│   ├── nav.ts                              # Sidebar nav link config
│   ├── newsTopics.ts                       # Topic tag definitions
│   ├── mapLayers.ts                        # Layer definitions + colors
│   └── speechTemplates.ts                  # Pre-built speech templates config
│
│
├── middleware.ts                           # Auth protection middleware
├── next.config.ts                          # Next.js config
├── tailwind.config.ts                      # Tailwind + custom colors
├── components.json                         # shadcn/ui config
├── .env.local                              # Environment variables
├── .env.example                            # Reference env file
└── package.json
```

---

## 3. Page-by-Page UI/UX + Tech Breakdown
all present in the frontend_design folder 
image + markdown + html code 
so use all the resources for converting this html code into the NEXT.ts frontend 

**Charts & Tech:**
| Chart | Type | Recharts Component |
|-------|------|-------------------|
| Complaint Trends | Time series | `LineChart` + `CartesianGrid` |
| Issue Breakdown | Proportion | `PieChart` + `Cell` |
| Development Progress | Comparison | `BarChart` + `XAxis` |
| Satisfaction | Single metric | `RadialBarChart` |
| Budget | Progress | `shadcn Progress` component |
| Response Time | Calendar | Custom `D3` heatmap calendar |

---

### 📋 `/complaints` — Citizen Complaint Tracker

**Layout:** Data table with map toggle

**Key UI Elements:**
- Filter bar: Category chips, Status dropdown, Ward selector, Date range picker
- Data table with columns: ID, Ward, Category, Description (truncated), Status badge, Priority, Date, Actions
- Row click → side panel with full complaint + AI priority reasoning
- Status badges: `Open` (red) `In Progress` (yellow) `Resolved` (green) `Escalated` (purple)
- Bulk actions: Select multiple → Update status
- Map toggle: Switch between table and map pin view (same data)

**Tech:**
- `@tanstack/react-table` — sortable, filterable data table
- Supabase `complaints` table with RLS
- Zustand for selected filters state

---

### 📜 `/schemes` — Government Schemes Tracker

**Layout:** Card grid with detail panel

**Key UI Elements:**
- Scheme card: Name, ministry, target beneficiaries, progress bar, ward coverage, status
- Filter: Central vs State, by ministry, by status (Active/Completed/Upcoming)
- Click card → Gemini-generated scheme brief + implementation status in constituency
- Quick action on each card: "Draft awareness speech for this scheme"

**Data Sources:**
- Static seed data from `data.gov.in` API
- Supabase `schemes` + `scheme_wards` tables
- Manual update by admin (Phase 1)

---

### 📅 `/schedule` — AI-Assisted Schedule

**Layout:**
- Left 65%: Weekly calendar view with events
- Right 35%: AI suggestions panel + upcoming deadlines

**Key UI Elements:**
- Calendar: `react-big-calendar` or custom week grid
- Event types: Meeting (blue), Site Visit (green), Public Event (orange), Deadline (red)
- Add event: Modal form with title, time, type, description
- AI Suggestions Panel: "Ward 5 has 12 unresolved complaints — consider a visit on Wednesday"
- Deadlines feed: Extracted from documents and meeting action items

**Tech:**
- `react-big-calendar` — weekly calendar view
- Supabase `schedule_events` table
- Gemini for AI scheduling suggestions (daily batch call)
- Google Calendar API sync (optional OAuth)

---

### 💬 `/chat` — AI Chat (Phase 2 Stub)

**Current State in Phase 1:**
- UI fully built (input, message bubbles, history sidebar)
- "Coming Soon" overlay on the main chat area
- Quick prompts work for non-RAG queries (news summary, complaint count) — routed to existing API routes
- RAG capability (document Q&A, deep context) deferred to Phase 2

---

### ⚙️ `/settings` — Settings & Profile

**Sections:**
- Profile: Name, photo, designation, constituency
- Integrations: Gmail status, Google Calendar status, toggle connect/disconnect
- News Preferences: Topic checkboxes, source toggles
- Notifications: Alert type toggles, frequency
- Team: Invite staff (email invite → Supabase Auth invite)
- Security: Active sessions list, sign out all
- AI Model: Gemini vs Groq preference toggle

---

## 4. LLM System Prompts

All prompts are defined in `lib/ai/prompts/` and injected with user context at runtime.

---

### 📰 News Priority Scoring Prompt
**File:** `lib/ai/prompts/newsAnalysisPrompts.ts`  
**Model:** Groq (llama-3.1-8b-instant) — fast batch processing

```
SYSTEM:
You are an AI assistant for {leader_name}, a {designation} representing 
{constituency_name} constituency in {district}, {state}, India.

Your task is to analyze a news article and score its relevance and urgency 
for this specific public leader.

Consider:
- Geographic relevance: Is this about their constituency, district, or state?
- Governance impact: Does this affect policy, development, or public safety?
- Citizen impact: Does this directly affect the people they serve?
- Urgency: Does this require immediate attention or response?
- Opportunity: Does this announce a scheme or opportunity for the constituency?

Respond ONLY with valid JSON in this exact format:
{
  "priority_score": <number 0-10>,
  "priority_label": "<critical|high|medium|low>",
  "sentiment": "<positive|negative|neutral|urgent>",
  "summary_one_line": "<single sentence summary>",
  "constituency_relevance": "<why this matters to {constituency_name}>",
  "suggested_action": "<what the leader should do, or null>",
  "key_people": ["<name1>", "<name2>"]
}

Rules:
- Score 9-10: Immediate safety threat, disaster, or major political event in constituency
- Score 7-8: Significant infrastructure, policy, or public issue in district
- Score 5-6: State-level news with indirect local impact
- Score 3-4: National news with potential future relevance
- Score 0-2: Unrelated or entertainment news

USER:
Article Title: {title}
Article Snippet: {snippet}
Source: {source}
Published: {published_at}
```

---

### ✍️ Speech Generation Prompt
**File:** `lib/ai/prompts/speechPrompts.ts`  
**Model:** Gemini 1.5 Pro — full context, nuanced output

```
SYSTEM:
You are a senior speechwriter for {leader_name}, {designation} of 
{constituency_name}, {state}, India.

Your speeches are:
- Grounded in specific local data and real constituency facts
- Authentic, not generic — reference real ward names, project names, or events when provided
- Inspiring and empathetic to the concerns of ordinary citizens
- Appropriate for the specified tone and audience
- Structured with: Opening, 2-3 main points, call to action, and closing
- Written in clear, simple {language} that resonates with a public audience

The leader's key governance priorities are: {priorities}
Recent constituency developments: {recent_context}

USER:
Generate a {duration}-minute speech for the following:

Event / Location: {event_location}
Topic / Scheme: {topic}
Audience: {audience}
Tone: {tone} (Formal / Inspirational / Empathetic / Assertive)
Language: {language}
Key Points to Include:
{key_points}

Recent relevant news context:
{news_context}

Return the speech as plain text with paragraph breaks. 
Do not include stage directions or formatting markers.
```

---

### 📄 Document Summarization Prompt
**File:** `lib/ai/prompts/summaryPrompts.ts`  
**Model:** Gemini 1.5 Flash — fast, cost-efficient

```
SYSTEM:
You are an AI assistant for a public leader in India. Your job is to analyze 
government documents and extract the most relevant information in a structured, 
easy-to-read format.

Focus on:
- Policy decisions and approvals
- Budget allocations and financial figures
- Deadlines and timelines
- Named officials and their responsibilities
- Action items that require the leader's attention

USER:
Analyze this document and respond with valid JSON:

{
  "document_type": "<policy|report|complaint|rti|circular|other>",
  "title": "<document title or inferred title>",
  "date": "<document date if found>",
  "summary": "<3-4 sentence plain English summary>",
  "key_highlights": ["<point 1>", "<point 2>", "<point 3>", "<point 4>", "<point 5>"],
  "action_items": [
    {
      "action": "<what needs to be done>",
      "owner": "<who should do it, or 'Leader' if unspecified>",
      "deadline": "<deadline if mentioned, or null>"
    }
  ],
  "key_entities": {
    "people": ["<name1>", "<name2>"],
    "locations": ["<location1>"],
    "amounts": ["<₹ figure1>"],
    "schemes": ["<scheme name>"]
  },
  "urgency": "<high|medium|low>",
  "tags": ["<tag1>", "<tag2>"]
}

DOCUMENT CONTENT:
{document_text}
```

---

### 🎤 Meeting Summary Prompt
**File:** `lib/ai/prompts/meetingPrompts.ts`  
**Model:** Gemini 1.5 Pro — structured output with decision extraction

```
SYSTEM:
You are an AI assistant that creates official meeting minutes for government 
meetings. Produce accurate, formal summaries that can serve as official records.

Identify and extract:
- All decisions made (look for phrases like "approved", "decided", "agreed", "resolved")
- Action items with owners and deadlines
- Key discussion points
- Participants if mentioned

USER:
Generate structured meeting minutes from this transcript.

Meeting Title: {meeting_title}
Date: {date}
Duration: {duration}

Respond with valid JSON:
{
  "executive_summary": "<3-4 sentence overview of the meeting>",
  "key_decisions": [
    {
      "decision": "<what was decided>",
      "decision_type": "<approved|postponed|assigned|rejected>",
      "context": "<brief context>"
    }
  ],
  "action_items": [
    {
      "task": "<specific task>",
      "assigned_to": "<name or role>",
      "deadline": "<deadline or null>",
      "priority": "<high|medium|low>"
    }
  ],
  "discussion_points": ["<point 1>", "<point 2>"],
  "next_meeting": "<mentioned date or null>",
  "overall_tone": "<productive|contentious|routine|urgent>"
}

TRANSCRIPT:
{transcript_text}
```

---

### 📧 Email Triage Prompt
**File:** `lib/ai/prompts/emailPrompts.ts`  
**Model:** Groq (Mixtral-8x7b) — fast batch triage

```
SYSTEM:
You are an AI assistant triaging emails for {leader_name}, {designation} 
of {constituency_name}. Your job is to quickly assess and summarize each email.

Categorize emails as:
- citizen_complaint: Direct complaint from a resident
- citizen_request: Request for help or information
- official_memo: Communication from government officials
- scheme_circular: Government scheme announcement
- media: Press or media inquiry
- administrative: Internal administrative email
- other: Anything else

USER:
Analyze this email and respond with valid JSON:

{
  "category": "<category from above>",
  "urgency": "<critical|high|medium|low>",
  "urgency_score": <1-10>,
  "sender_type": "<citizen|official|media|automated>",
  "one_line_summary": "<single sentence TL;DR>",
  "detailed_summary": "<2-3 sentence summary>",
  "sentiment": "<frustrated|satisfied|neutral|urgent|informational>",
  "requires_response": <true|false>,
  "response_deadline": "<immediate|within_24h|within_week|no_deadline>",
  "suggested_reply_tone": "<empathetic|formal|urgent|informational>",
  "draft_reply_opening": "<first 1-2 sentences of suggested reply>"
}

FROM: {sender}
SUBJECT: {subject}
BODY: {email_body}
```

---

### 🗺️ Map Location AI Insight Prompt
**File:** `lib/ai/prompts/mapPrompts.ts`  
**Model:** Groq (llama-3.1-8b-instant) — low-latency, conversational

```
SYSTEM:
You are an AI assistant for {leader_name}, {designation} of {constituency_name}.
You provide brief, actionable insights about specific locations in the constituency.
Keep responses to 2-3 sentences maximum. Be direct and practical.

USER:
Location: {location_name}, Ward {ward_number}
Current Traffic Density: {traffic_percent}%
Crowd Saturation: {crowd_percent}%
Active Incidents: {incidents_list}
Recent Complaints in this area: {complaints_summary}

Provide a brief situational assessment and 1 specific recommendation for the leader.
```

---

### 📊 AI Predictions Prompt (Analytics)
**File:** `lib/ai/prompts/analyticsPrompts.ts`  
**Model:** Gemini 1.5 Flash — weekly batch call

```
SYSTEM:
You are a data analyst for {constituency_name} constituency. Analyze trends 
and provide predictions based on historical data.

USER:
Based on the following constituency data for the past 90 days:

Complaint Data:
{complaints_by_category_json}

Budget Utilization:
{budget_data_json}

Development Projects Status:
{projects_data_json}

Citizen Satisfaction Score History:
{satisfaction_scores_json}

Provide 3-5 specific, data-driven predictions for the next 30 days.

Respond with valid JSON:
{
  "predictions": [
    {
      "prediction": "<specific, quantified prediction>",
      "confidence": "<high|medium|low>",
      "data_basis": "<what data supports this>",
      "recommended_action": "<what the leader should do now>"
    }
  ],
  "overall_constituency_health": "<improving|stable|declining>",
  "top_priority_this_month": "<single most important issue to address>"
}
```

---

## 5. Supabase Database — Full Schema & Setup Roadmap

### 🚀 Supabase Setup Steps

#### Step 1 — Create Project
1. Go to [supabase.com](https://supabase.com) → New Project
2. Name: `ai-copilot-prod`
3. Choose region: Asia South (Mumbai) — closest to India
4. Save: `Project URL`, `anon key`, `service role key`

#### Step 2 — Enable Extensions
Run in Supabase SQL Editor:
```sql
-- Enable vector extension for Phase 2 RAG
create extension if not exists vector;

-- Enable full-text search
create extension if not exists pg_trgm;
```

#### Step 3 — Create Tables (run in order)

---

#### Table: `profiles`
Stores leader/user profile data. One row per authenticated user.
```sql
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  designation text check (designation in ('minister', 'collector', 'commissioner', 'administrator', 'staff')),
  constituency_name text,
  district text,
  state text,
  pin_code text,
  map_center_lat float8,
  map_center_lng float8,
  preferred_language text default 'english',
  ai_model_preference text default 'gemini',
  news_topics text[] default '{}',
  avatar_url text,
  gmail_connected boolean default false,
  gcal_connected boolean default false,
  onboarding_complete boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Row Level Security: users can only read/write their own profile
alter table profiles enable row level security;
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
```

---

#### Table: `news_articles`
AI-analyzed news articles, refreshed every 15 minutes.
```sql
create table news_articles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  url text not null,
  url_hash text unique not null,            -- SHA-256 of URL for deduplication
  source_name text,
  source_logo_url text,
  snippet text,
  full_content text,
  image_url text,
  published_at timestamptz,
  fetched_at timestamptz default now(),

  -- AI Analysis Fields
  priority_score numeric(3,1),             -- 0.0 to 10.0
  priority_label text check (priority_label in ('critical', 'high', 'medium', 'low')),
  kanban_column text default 'medium',
  kanban_position integer default 0,
  sentiment text check (sentiment in ('positive', 'negative', 'neutral', 'urgent')),
  summary_one_line text,
  summary_bullets text[],
  constituency_relevance text,
  suggested_action text,
  key_people text[],
  topics text[],

  -- User Actions
  is_saved boolean default false,
  is_read boolean default false,
  is_archived boolean default false,

  created_at timestamptz default now()
);

create index on news_articles(user_id, priority_score desc);
create index on news_articles(user_id, published_at desc);
create index on news_articles using gin(to_tsvector('english', title || ' ' || coalesce(snippet, '')));

alter table news_articles enable row level security;
create policy "Users can manage own news" on news_articles for all using (auth.uid() = user_id);
```

---

#### Table: `incidents` (Map pins)
Real-time incidents displayed on the map.
```sql
create table incidents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  title text not null,
  description text,
  category text check (category in ('traffic', 'infrastructure', 'safety', 'water', 'power', 'health', 'protest', 'other')),
  severity text check (severity in ('critical', 'high', 'medium', 'low')) default 'medium',
  status text check (status in ('active', 'resolved', 'monitoring')) default 'active',
  latitude float8 not null,
  longitude float8 not null,
  ward_number text,
  location_name text,
  source text check (source in ('leader', 'citizen', 'news', 'system')) default 'leader',
  resolved_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index on incidents(user_id, status, created_at desc);
create index on incidents(latitude, longitude);

alter table incidents enable row level security;
create policy "Users can manage own incidents" on incidents for all using (auth.uid() = user_id);
```

---

#### Table: `speeches`
Saved speech drafts.
```sql
create table speeches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  content text not null,                   -- HTML from TipTap editor
  content_plain text,                      -- Plain text for export
  event_location text,
  topic text,
  audience text,
  tone text check (tone in ('formal', 'inspirational', 'empathetic', 'assertive')),
  language text default 'english',
  duration_minutes integer,
  key_points text[],
  template_used text,
  version integer default 1,
  is_final boolean default false,
  word_count integer,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table speeches enable row level security;
create policy "Users can manage own speeches" on speeches for all using (auth.uid() = user_id);
```

---

#### Table: `documents`
Uploaded government documents.
```sql
create table documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  file_name text not null,
  file_url text not null,                  -- Supabase Storage URL
  file_type text check (file_type in ('pdf', 'docx', 'txt', 'xlsx', 'image', 'other')),
  file_size_bytes integer,
  document_type text check (document_type in ('policy', 'report', 'complaint', 'rti', 'circular', 'budget', 'other')),

  -- Processing State
  processing_status text check (processing_status in ('pending', 'processing', 'complete', 'failed')) default 'pending',
  extracted_text text,

  -- AI Analysis
  ai_title text,
  ai_summary text,
  key_highlights text[],
  action_items jsonb,                      -- [{action, owner, deadline}]
  key_entities jsonb,                      -- {people, locations, amounts, schemes}
  urgency text check (urgency in ('high', 'medium', 'low')),
  tags text[],

  -- Metadata
  document_date date,
  is_archived boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table documents enable row level security;
create policy "Users can manage own documents" on documents for all using (auth.uid() = user_id);
```

---

#### Table: `document_chunks` (Phase 2 — RAG, scaffolded)
```sql
-- Scaffolded for Phase 2 RAG implementation
create table document_chunks (
  id uuid primary key default gen_random_uuid(),
  document_id uuid references documents(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  chunk_index integer,
  chunk_text text not null,
  embedding vector(768),                   -- Requires pgvector extension
  metadata jsonb,
  created_at timestamptz default now()
);

-- Index for vector similarity search (Phase 2)
-- create index on document_chunks using ivfflat (embedding vector_cosine_ops);
```

---

#### Table: `meetings`
Meeting records with transcripts and summaries.
```sql
create table meetings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  description text,
  meeting_date timestamptz,
  duration_seconds integer,
  attendees text[],
  location text,
  meeting_type text check (meeting_type in ('review', 'public_hearing', 'press_conference', 'internal', 'site_visit', 'other')) default 'internal',

  -- Recording & Transcription
  audio_url text,                          -- Supabase Storage URL
  transcript text,
  transcription_status text check (transcription_status in ('pending', 'processing', 'complete', 'failed')) default 'pending',

  -- AI Summary
  executive_summary text,
  key_decisions jsonb,                     -- [{decision, decision_type, context}]
  action_items jsonb,                      -- [{task, assigned_to, deadline, priority}]
  discussion_points text[],
  overall_tone text,
  next_meeting_date date,

  is_archived boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table meetings enable row level security;
create policy "Users can manage own meetings" on meetings for all using (auth.uid() = user_id);
```

---

#### Table: `complaints`
Citizen complaint tracker.
```sql
create table complaints (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  complaint_ref text unique,               -- e.g., CMP-2025-0042
  citizen_name text,
  citizen_contact text,
  ward_number text,
  location_name text,
  latitude float8,
  longitude float8,
  category text check (category in ('roads', 'water', 'electricity', 'sanitation', 'safety', 'health', 'education', 'infrastructure', 'other')),
  description text not null,
  severity text check (severity in ('critical', 'high', 'medium', 'low')) default 'medium',
  status text check (status in ('open', 'in_progress', 'resolved', 'escalated', 'rejected')) default 'open',
  assigned_to text,
  department text,
  ai_priority_score numeric(3,1),
  ai_escalation_flag boolean default false,
  resolution_notes text,
  resolved_at timestamptz,
  source text check (source in ('email', 'phone', 'walk_in', 'social_media', 'portal', 'other')) default 'other',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index on complaints(user_id, status, created_at desc);
create index on complaints(user_id, category, severity);

alter table complaints enable row level security;
create policy "Users can manage own complaints" on complaints for all using (auth.uid() = user_id);
```

---

#### Table: `schemes`
Government schemes tracking.
```sql
create table schemes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  scheme_name text not null,
  scheme_code text,
  ministry text,
  scheme_type text check (scheme_type in ('central', 'state', 'district')) default 'central',
  description text,
  target_beneficiaries text,
  budget_allocated numeric(15,2),
  budget_utilized numeric(15,2) default 0,
  total_beneficiaries integer default 0,
  enrolled_beneficiaries integer default 0,
  status text check (status in ('active', 'upcoming', 'completed', 'suspended')) default 'active',
  start_date date,
  end_date date,
  ward_coverage text[],                    -- Array of ward numbers covered
  implementing_agency text,
  key_milestones jsonb,
  data_source_url text,
  last_synced_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table schemes enable row level security;
create policy "Users can manage own schemes" on schemes for all using (auth.uid() = user_id);
```

---

#### Table: `schedule_events`
Calendar events and AI-suggested schedule.
```sql
create table schedule_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  description text,
  event_type text check (event_type in ('meeting', 'site_visit', 'public_event', 'deadline', 'press_conference', 'personal', 'other')) default 'other',
  start_time timestamptz not null,
  end_time timestamptz,
  location text,
  attendees text[],
  is_all_day boolean default false,
  priority text check (priority in ('high', 'medium', 'low')) default 'medium',
  status text check (status in ('scheduled', 'completed', 'cancelled')) default 'scheduled',
  source text check (source in ('manual', 'ai_suggested', 'google_calendar')) default 'manual',
  gcal_event_id text,                      -- Google Calendar sync ID
  reminder_minutes integer default 30,
  color_code text default '#3B82F6',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table schedule_events enable row level security;
create policy "Users can manage own events" on schedule_events for all using (auth.uid() = user_id);
```

---

#### Table: `email_digests`
AI-processed emails from Gmail sync.
```sql
create table email_digests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  gmail_message_id text unique,
  sender_name text,
  sender_email text,
  subject text,
  body_snippet text,
  received_at timestamptz,

  -- AI Analysis
  category text,
  urgency text check (urgency in ('critical', 'high', 'medium', 'low')),
  urgency_score integer,
  sentiment text,
  one_line_summary text,
  detailed_summary text,
  requires_response boolean default false,
  response_deadline text,
  draft_reply text,

  -- User Actions
  is_read boolean default false,
  is_resolved boolean default false,
  reply_sent boolean default false,
  created_at timestamptz default now()
);

alter table email_digests enable row level security;
create policy "Users can manage own emails" on email_digests for all using (auth.uid() = user_id);
```

---

#### Table: `alerts`
Real-time alerts (Supabase Realtime enabled)
```sql
create table alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  message text not null,
  alert_type text check (alert_type in ('news', 'complaint', 'system', 'map', 'scheme', 'weather')) default 'news',
  severity text check (severity in ('critical', 'high', 'medium', 'low')) default 'medium',
  source_id uuid,                          -- Reference to news_article or incident
  source_type text,                        -- 'news_article' | 'incident' | 'complaint'
  is_read boolean default false,
  is_dismissed boolean default false,
  action_url text,                         -- Deep link to relevant page
  created_at timestamptz default now()
);

-- Enable Realtime on this table
alter publication supabase_realtime add table alerts;

alter table alerts enable row level security;
create policy "Users can manage own alerts" on alerts for all using (auth.uid() = user_id);
```

---

#### Table: `chat_sessions` (Phase 2 — scaffolded)
```sql
create table chat_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  title text default 'New Chat',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table chat_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references chat_sessions(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  role text check (role in ('user', 'assistant')) not null,
  content text not null,
  sources jsonb,                           -- [{document_id, chunk_id, relevance_score}]
  created_at timestamptz default now()
);
```

---

#### Step 4 — Supabase Storage Buckets
Run in Supabase Dashboard → Storage → New Bucket:

```
Bucket: documents       (private)  — uploaded government documents
Bucket: meeting-audio   (private)  — recorded meeting audio files
Bucket: avatars         (public)   — user profile photos
```

Or via SQL:
```sql
insert into storage.buckets (id, name, public) values ('documents', 'documents', false);
insert into storage.buckets (id, name, public) values ('meeting-audio', 'meeting-audio', false);
insert into storage.buckets (id, name, public) values ('avatars', 'avatars', true);
```

Storage RLS Policies (Documents bucket):
```sql
create policy "Leader can upload own documents"
on storage.objects for insert
with check (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);

create policy "Leader can read own documents"
on storage.objects for select
using (bucket_id = 'documents' AND auth.uid()::text = (storage.foldername(name))[1]);
```

---

#### Step 5 — Supabase Auth Configuration
In Supabase Dashboard → Authentication → Providers:
- Enable **Google** OAuth provider
- Add: Client ID + Secret from Google Cloud Console
- Redirect URL: `https://your-project.supabase.co/auth/v1/callback`

In Google Cloud Console:
- Authorized redirect URIs: `https://your-project.supabase.co/auth/v1/callback`
- Authorized JavaScript origins: `http://localhost:3000`, `https://your-vercel-domain.vercel.app`

---

#### Step 6 — Trigger: Auto-create profile on signup
```sql
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

---

#### Step 7 — Generate TypeScript Types
```bash
npx supabase login
npx supabase gen types typescript --project-id YOUR_PROJECT_ID > lib/supabase/types.ts
```

---

#### Step 8 — Seed Data (for demo)
Create a seed file `supabase/seed.sql` with:
- 1 demo user profile (constituency: "Model Nagar", state: "Uttar Pradesh")
- 20 sample news articles with AI scores
- 10 sample complaints (various categories and statuses)
- 5 government schemes (PM Awas Yojana, Jal Jeevan Mission, etc.)
- 5 sample meetings with summaries
- 15 schedule events for the next 2 weeks

---

## 6. Environment Variables

its all just for optinal the real apis are present in the .env file.

```bash
# === SUPABASE ===
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...           # Server-only, never expose to client

# === AUTH ===
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-with-openssl-rand-base64-32
GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxx

# === AI APIs ===
GEMINI_API_KEY=AIza...
GROQ_API_KEY=gsk_...
OPENROUTER_API_KEY=sk-or-...               # Fallback

# === MAP ===
NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ1...        # Public — used in browser

# === NEWS APIs ===
NEWSAPI_KEY=xxx
GNEWS_API_KEY=xxx
CURRENTS_API_KEY=xxx

# === GOOGLE SERVICES (Gmail, Calendar) ===
GOOGLE_GMAIL_CLIENT_ID=xxx
GOOGLE_GMAIL_CLIENT_SECRET=xxx

# === OPTIONAL (Phase 2) ===
VAPI_PUBLIC_KEY=
VAPI_ASSISTANT_ID=
TOMTOM_API_KEY=
```

---

## 7. Package List (Phase 1)

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "typescript": "^5.4.0",

    "tailwindcss": "^3.4.0",
    "@tailwindcss/typography": "^0.5.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0",
    "lucide-react": "^0.395.0",

    "@supabase/supabase-js": "^2.43.0",
    "@supabase/ssr": "^0.3.0",

    "next-auth": "^5.0.0-beta.18",
    "googleapis": "^140.0.0",

    "zustand": "^4.5.0",
    "@tanstack/react-query": "^5.40.0",
    "@tanstack/react-query-devtools": "^5.40.0",

    "react-map-gl": "^7.1.0",
    "mapbox-gl": "^3.4.0",

    "@dnd-kit/core": "^6.1.0",
    "@dnd-kit/sortable": "^8.0.0",
    "@dnd-kit/utilities": "^3.2.0",

    "@tiptap/react": "^2.4.0",
    "@tiptap/starter-kit": "^2.4.0",
    "@tiptap/extension-placeholder": "^2.4.0",
    "@tiptap/extension-character-count": "^2.4.0",

    "recharts": "^2.12.0",

    "framer-motion": "^11.2.0",

    "react-dropzone": "^14.2.0",
    "react-pdf": "^9.1.0",
    "react-big-calendar": "^1.14.0",

    "sonner": "^1.5.0",

    "react-hook-form": "^7.51.0",
    "@hookform/resolvers": "^3.6.0",
    "zod": "^3.23.0",

    "date-fns": "^3.6.0",

    "rss-parser": "^3.13.0",
    "pdf-parse": "^1.1.1",
    "mammoth": "^1.8.0",

    "jspdf": "^2.5.1",
    "html2canvas": "^1.4.1",
    "docx": "^8.5.0",

    "socket.io-client": "^4.7.0",

    "crypto-js": "^4.2.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@types/mapbox-gl": "^3.1.0",
    "@types/react-big-calendar": "^1.13.0",
    "eslint": "^8.57.0",
    "eslint-config-next": "^14.2.0"
  }
}
```

---

## 📊 Route Summary Table

| Route | Page Name | Priority | Auth Required |
|-------|-----------|----------|--------------|
| `/` | Landing Page | P1 | No |
| `/login` | Login | P1 | No |
| `/onboarding` | Onboarding Wizard | P1 | Yes |
| `/dashboard` | Command Center | P1 | Yes |
| `/map` | Live Map | P1 | Yes |
| `/news` | News Intelligence | P1 | Yes |
| `/news/[id]` | Article Detail | P1 | Yes |
| `/speech` | Speech Studio | P1 | Yes |
| `/speech/[id]` | Edit Draft | P1 | Yes |
| `/documents` | Document Hub | P1 | Yes |
| `/documents/[id]` | Document Detail | P1 | Yes |
| `/analytics` | Analytics | P1 | Yes |
| `/complaints` | Complaint Tracker | P1 | Yes |
| `/schemes` | Schemes Tracker | P2 | Yes |
| `/schedule` | Schedule Manager | P2 | Yes |
| `/chat` | AI Chat (stub) | P3 | Yes |
| `/settings` | Settings | P1 | Yes |

---

*Team Mekoramas — Domain: Digital Democracy — AI Co-Pilot for Public Leaders*