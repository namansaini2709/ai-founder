# Founder Boardroom AI - Detailed 24 Hour Hackathon Implementation Plan

## 1. Objective

Build a demo-ready product called **Founder Boardroom AI** that gives founders the experience of talking to an AI board of directors that remembers prior strategic decisions and calls out contradictions with citations.

The product does **not** need to feel like a full enterprise platform. It needs to produce one reliable demo moment:

> Founder says: "Let's charge Rs. 2999/month."
>
> System says: "Contradiction detected."
>
> CFO says: "In Meeting #3 we agreed on Rs. 499/month because college students were our primary audience."

If this moment works every time, the demo succeeds.

---

## 2. Core Product Principle

This hackathon project is **not** about building the smartest multi-agent system.

It is about building a system that:

1. Stores startup context
2. Recalls past decisions at the right moment
3. Detects contradictions against those decisions
4. Shows proof through citations

Every technical decision should be evaluated against this question:

**Does this increase the reliability of the contradiction-and-citation moment?**

If not, skip it.

---

## 3. Final Demo Outcome

At demo time, the judge should be able to:

1. Open the app
2. See a startup dashboard for `FitAI`
3. View a decision timeline with three seeded meetings
4. Enter a new founder message in the boardroom
5. Watch the system detect contradiction
6. See a board member cite the exact earlier meeting
7. Click the citation and view the original meeting context

This flow must feel intentional, fast, and trustworthy.

---

## 4. Scope

### In Scope

- Single-startup demo experience
- AI boardroom with 5 agents:
  - CEO
  - CTO
  - CFO
  - CMO
  - Investor
- Meeting storage
- Decision storage
- Message storage
- Relevant decision retrieval
- Contradiction detection
- Citation chips that open original context
- Decision timeline
- Seeded demo dataset for `FitAI`

### Out of Scope

- Multi-user collaboration
- Authentication beyond a basic placeholder
- LangGraph
- CrewAI
- Multi-round debate engine
- Qdrant or vector database
- Founder DNA profiling
- Alternate simulation worlds
- Startup autopsy system
- Real-time sockets
- Advanced observability dashboards

If a feature does not directly support the demo moment, do not build it.

---

## 5. Recommended Tech Stack

Use the simplest stack that supports fast implementation and clean demo polish.

### Frontend

- `Next.js` with App Router
- `TypeScript`
- `Tailwind CSS`
- `shadcn/ui`
- `Framer Motion`

### Backend

- Next.js API routes or route handlers
- `Prisma`
- `PostgreSQL`

### AI

- OpenAI API
- One structured output call for contradiction detection / decision extraction
- One generation call for agent replies

### Why This Stack

- Fastest path to full-stack delivery
- Easy local development
- Strong UI speed for hackathon
- Prisma reduces backend complexity
- Postgres is enough for decisions and retrieval
- No need for vector infra in v1

---

## 6. High-Level System Architecture

The application should have five major layers:

1. **UI Layer**
   - Dashboard
   - Boardroom chat
   - Meeting history
   - Citation detail view

2. **API Layer**
   - Startup creation
   - Meeting creation
   - Message handling
   - Timeline fetching
   - Meeting history fetching

3. **Memory Layer**
   - Meetings table
   - Messages table
   - Decisions table
   - Retrieval logic

4. **Reasoning Layer**
   - Contradiction detection
   - Decision extraction
   - Agent response generation

5. **Demo Seed Layer**
   - Seeded startup
   - Seeded past meetings
   - Seeded decisions
   - Fallback canned conflict outcomes

---

## 7. User Experience Flow

### Primary Flow

1. User opens the dashboard
2. User sees the startup and previous decisions
3. User enters the boardroom page
4. User types a founder message
5. System stores the founder message
6. System retrieves relevant prior decisions
7. System checks for contradiction
8. System generates board member responses
9. System stores those responses
10. System extracts any new decisions
11. UI renders:
    - founder message
    - conflict banner if needed
    - agent responses
    - citation chips
12. User clicks a citation chip
13. Original meeting context opens

### Demo Flow

This is the exact scripted sequence that must work:

1. Open `FitAI`
2. Show decision timeline
3. Ask: `Let's charge Rs. 2999/month.`
4. Show conflict banner
5. Show CFO citation to Meeting #3
6. Click Meeting #3 citation
7. Show original pricing decision
8. Ask: `Let's pivot to B2B gyms.`
9. Show CEO conflict with Meeting #2

---

## 8. Product Pages

### 8.1 Dashboard

Purpose:

- Establish context immediately
- Show startup identity
- Show board members
- Show strategic memory already exists

Must include:

- Startup name
- Startup one-line description
- Board member cards
- Decision timeline preview
- CTA to enter boardroom
- CTA to view meeting history

### 8.2 Boardroom Page

Purpose:

- Main demo interaction surface

Must include:

- Meeting title / active meeting header
- Founder chat input
- Chat transcript
- Conflict banner when contradiction is detected
- Individual AI agent messages
- Citation chips under agent messages
- Optional side panel for memory context

### 8.3 Meeting History Page

Purpose:

- Show stored meetings
- Support citation drill-down

Must include:

- List of meetings
- Topic / date / meeting number
- Short summary
- Link to view details

### 8.4 Meeting Detail View

Purpose:

- Prove that citation is real

Must include:

- Meeting number
- Topic
- Full transcript or summary
- Decisions extracted from that meeting
- Highlighted decision that was cited

This can be a dedicated page or drawer. A drawer is faster for demo continuity.

---

## 9. UI Components

The frontend should be implemented around reusable components.

### Required Components

#### `AgentCard`

Shows:

- agent name
- role label
- short personality summary
- visual identity

#### `MessageBubble`

Supports:

- founder messages
- agent messages
- styled layout by role
- optional citations

#### `ConflictBanner`

Shows:

- contradiction status
- short reason
- linked meeting reference

This component is critical. It should be visually obvious and fast to read.

#### `CitationChip`

Shows:

- `Meeting #3`
- optional category label like `Pricing`

Click behavior:

- opens meeting detail
- scrolls to cited decision if possible

#### `DecisionTimeline`

Shows:

- chronological major decisions
- category
- meeting number
- short summary

#### `MeetingSidebar`

Shows:

- meeting list
- active meeting
- quick context switching

---

## 10. Design Direction

The product should feel like:

- high-stakes
- strategic
- boardroom-like
- premium
- memory-driven

### Visual Guidelines

- Use a serious, sharp layout
- Avoid generic chatbot visuals
- Avoid playful gradients that weaken credibility
- Use strong spacing and clear hierarchy
- Keep the timeline and citations clean and legible
- Conflict state should feel important, not noisy

### Motion Guidelines

- Use subtle entry transitions
- Animate the conflict banner appearance
- Animate citation chips lightly
- Avoid over-animated chat behavior

---

## 11. Data Model

Use a relational model designed for clarity and speed.

### `users`

This table is optional for hackathon scope. If no auth is implemented, it can be skipped or left minimal.

Possible fields:

- `id`
- `name`
- `email`
- `createdAt`

### `startups`

Fields:

- `id`
- `name`
- `description`
- `industry`
- `createdAt`
- `updatedAt`

Purpose:

- Root entity for all meetings and decisions

### `meetings`

Fields:

- `id`
- `startupId`
- `meetingNumber`
- `title`
- `topic`
- `summary`
- `createdAt`

Purpose:

- Groups a strategic conversation into a unit that can later be cited

### `messages`

Fields:

- `id`
- `meetingId`
- `role`
- `agentName` nullable
- `content`
- `citations` JSON nullable
- `createdAt`

`role` values:

- `founder`
- `agent`
- `system`

Purpose:

- Stores conversation transcript

### `decisions`

Fields:

- `id`
- `startupId`
- `meetingId`
- `category`
- `decision`
- `rationale` nullable
- `status`
- `keywords` JSON
- `createdAt`

Recommended `category` values:

- `pricing`
- `product`
- `hiring`
- `marketing`
- `fundraising`
- `audience`
- `business_model`

Recommended `status` values:

- `active`
- `superseded`

Purpose:

- Core memory unit used for retrieval and contradiction checking

---

## 12. API Design

Keep the API small and highly purposeful.

### `POST /api/startup`

Purpose:

- Create a startup
- Optionally create demo seed data

Request:

```json
{
  "name": "FitAI",
  "description": "AI fitness coach for college students",
  "seedDemo": true
}
```

Response:

```json
{
  "startupId": "startup_123"
}
```

### `POST /api/meeting`

Purpose:

- Create a new meeting for a startup

Request:

```json
{
  "startupId": "startup_123",
  "title": "Boardroom Session 4",
  "topic": "Pricing Review"
}
```

Response:

```json
{
  "meetingId": "meeting_456",
  "meetingNumber": 4
}
```

### `POST /api/message`

Purpose:

- Main boardroom action endpoint

Request:

```json
{
  "startupId": "startup_123",
  "meetingId": "meeting_456",
  "content": "Let's charge Rs. 2999/month."
}
```

Response:

```json
{
  "founderMessage": {
    "id": "msg_1",
    "content": "Let's charge Rs. 2999/month."
  },
  "conflict": {
    "detected": true,
    "reason": "Conflicts with Meeting #3 pricing decision of Rs. 499/month for a price-sensitive student audience.",
    "citations": [
      {
        "meetingId": "meeting_3",
        "meetingNumber": 3,
        "decisionId": "decision_3",
        "label": "Meeting #3"
      }
    ]
  },
  "agentMessages": [
    {
      "agent": "CFO",
      "content": "In Meeting #3 we aligned on Rs. 499/month because college students were our primary audience. What changed?",
      "citations": [
        {
          "meetingId": "meeting_3",
          "meetingNumber": 3,
          "decisionId": "decision_3",
          "label": "Meeting #3"
        }
      ]
    }
  ],
  "extractedDecisions": []
}
```

### `GET /api/timeline?startupId=...`

Purpose:

- Fetch a structured list of decisions in chronological order

### `GET /api/meetings?startupId=...`

Purpose:

- Fetch all meetings for the startup

### `GET /api/meeting/:id`

Purpose:

- Fetch full meeting detail including messages and decisions

---

## 13. Backend Processing Flow

This is the most important runtime flow in the system.

### Founder Message Flow

1. Receive founder message from boardroom input
2. Store founder message in `messages`
3. Load active startup context
4. Retrieve relevant decisions from `decisions`
5. Run contradiction detection
6. Generate board responses
7. Store board responses in `messages`
8. Extract any new decisions from the conversation result
9. Store extracted decisions if valid
10. Return UI payload

### Important Rule

The contradiction check must happen **before** AI wording is generated so the app can reliably control the banner and citations.

---

## 14. Memory Retrieval Strategy

Do not over-engineer retrieval.

For hackathon scope, use deterministic retrieval with simple ranking.

### Retrieval Inputs

- founder message text
- existing decisions for the startup

### Retrieval Ranking Strategy

Rank decisions using this order:

1. Category match
2. Keyword overlap
3. Explicit entity overlap
4. Simple text similarity
5. Recency as tie-breaker

### Example

Founder message:

`Let's charge Rs. 2999/month.`

Likely matching categories:

- `pricing`
- `audience`

Likely relevant decisions:

- `Rs. 499/month`
- `College students are primary audience`

### Recommendation

Return the top 3 relevant decisions only. Too much context will reduce prompt quality.

---

## 15. Contradiction Detection Strategy

This feature is the heart of the demo.

Do **not** rely on a vague prompt alone.

Use a hybrid approach:

1. Rule-based contradiction detection for important categories
2. Optional LLM explanation generation for wording polish

### Why Rule-Based First

The demo must be reliable.

A pure LLM approach may:

- miss obvious contradictions
- fail to mention the right meeting
- generate weak or vague explanations

### Rule Sets

#### Pricing Contradictions

If:

- message contains a new monthly price
- prior decision contains an agreed price
- the new price materially deviates

Then:

- flag a contradiction

Special rule for demo:

- if prior audience is student / price-sensitive and new price is much higher, increase contradiction confidence

#### Audience Contradictions

If:

- prior decisions define audience as students / B2C
- new message implies B2B gyms / enterprise

Then:

- flag a contradiction

#### Business Model Contradictions

If:

- prior model is subscription
- new message changes model to another structure

Then:

- flag a contradiction

### Output Contract

```json
{
  "detected": true,
  "category": "pricing",
  "reason": "Conflicts with Meeting #3 pricing decision of Rs. 499/month.",
  "citations": [
    {
      "meetingId": "meeting_3",
      "meetingNumber": 3,
      "decisionId": "decision_3",
      "label": "Meeting #3"
    }
  ]
}
```

### Demo-Safety Rule

Hardcode reliable handling for:

- `Let's charge Rs. 2999/month.`
- `Let's pivot to B2B gyms.`

This should not be visible to users, but it protects the live demo.

---

## 16. Agent Response Strategy

The agents should feel distinct, but the system does not need deep autonomous behavior.

### Goal

Return concise, high-signal responses from the board that feel credible.

### Agent Roles

#### CEO

- Strategic direction
- Focus on alignment and why change is happening

#### CTO

- Feasibility
- Technical complexity and implementation cost

#### CFO

- Pricing
- economics
- unit viability
- financial discipline

#### CMO

- Market positioning
- growth implications
- user acquisition logic

#### Investor

- scalability
- strategic defensibility
- future upside

### Response Rules

- Each response should be 1 to 3 short paragraphs at most
- If contradiction exists, at least one response must explicitly mention it
- CFO should lead when contradiction is pricing-related
- CEO should lead when contradiction is strategy or audience-related
- Include citations only when grounded in stored context
- Do not let all agents say the same thing

### Recommended Implementation

Use a single structured LLM call that returns all 5 agent responses in one JSON payload.

Reason:

- cheaper
- simpler
- more consistent
- easier to validate

---

## 17. Decision Extraction Strategy

The system must convert important discussion outcomes into stored decisions.

### What to Extract

- Pricing decisions
- Product decisions
- Hiring decisions
- Marketing decisions
- Fundraising decisions
- Audience decisions
- Business model decisions

### Extraction Output

```json
[
  {
    "category": "pricing",
    "decision": "Charge Rs. 499/month",
    "rationale": "Primary audience is price-sensitive college students"
  }
]
```

### Extraction Rules

- Only extract explicit decisions
- Do not extract speculation
- Do not duplicate an already active matching decision
- If a new decision replaces an old one, mark old one `superseded`

### Seeded Data Rule

The first three demo meetings must be created manually through seed data, not generated live.

---

## 18. Citation System

The citation system makes the product feel real.

### Citation Requirements

Every citation object should include:

- `meetingId`
- `meetingNumber`
- `decisionId`
- `label`

Optional:

- `decisionSnippet`

### UI Behavior

When a user clicks a citation:

1. Open meeting detail panel
2. Show full meeting title
3. Show relevant decision
4. Highlight the cited section

### Product Standard

If a response references memory, it must cite it.

No uncited "I remember" language.

---

## 19. Seed Data Specification

The seed data is mandatory.

Create one startup:

### Startup

- Name: `FitAI`
- Description: `AI fitness coach for college students`

### Seed Meeting #1

- Topic: `Business Model`
- Decision: `Use a subscription model`

### Seed Meeting #2

- Topic: `Target Audience`
- Decision: `Primary audience is college students`
- Decision: `Audience is price-sensitive`

### Seed Meeting #3

- Topic: `Pricing`
- Decision: `Charge Rs. 499/month`

### Optional Seed Notes

Add message transcripts or summaries so the meeting detail page feels believable.

---

## 20. File and Module Structure

This is a suggested project layout for a clean implementation.

```text
app/
  dashboard/page.tsx
  boardroom/page.tsx
  meetings/page.tsx
  meetings/[id]/page.tsx
  api/
    startup/route.ts
    meeting/route.ts
    message/route.ts
    timeline/route.ts
    meetings/route.ts
    meeting/[id]/route.ts

components/
  agent-card.tsx
  message-bubble.tsx
  conflict-banner.tsx
  citation-chip.tsx
  decision-timeline.tsx
  meeting-sidebar.tsx

lib/
  db.ts
  ai.ts
  prompts.ts
  retrieval.ts
  contradiction.ts
  decisions.ts
  demo-fallback.ts

prisma/
  schema.prisma
  seed.ts
```

This structure is not mandatory, but the responsibilities should remain separated like this.

---

## 21. Team Breakdown

Split execution across three people in parallel.

### Developer 1 - Frontend

Responsibilities:

- Dashboard UI
- Boardroom UI
- Meeting history UI
- Meeting detail view
- Components
- Demo polish

Detailed tasks:

1. Scaffold app pages
2. Build layout and typography system
3. Build board member cards
4. Build message bubble variants
5. Build conflict banner
6. Build decision timeline
7. Build citation chip interaction
8. Connect API responses to UI
9. Add loading / empty / error states
10. Polish transitions and spacing

### Developer 2 - Backend

Responsibilities:

- Prisma schema
- Database setup
- API routes
- Message persistence
- Meeting persistence
- Timeline retrieval

Detailed tasks:

1. Define database schema
2. Create migrations
3. Create seed script
4. Implement startup creation endpoint
5. Implement meeting creation endpoint
6. Implement message endpoint orchestration
7. Implement timeline endpoint
8. Implement meetings list endpoint
9. Implement meeting detail endpoint
10. Validate response shapes

### Developer 3 - AI Engineer

Responsibilities:

- prompts
- contradiction detection
- retrieval logic
- structured outputs
- demo fallback logic

Detailed tasks:

1. Define agent system prompts
2. Define contradiction detection contract
3. Implement rule-based conflict checks
4. Implement relevant decision retrieval
5. Implement structured agent response generation
6. Implement decision extraction
7. Add fallback handling for demo prompts
8. Tune outputs for brevity and clarity

---

## 22. Detailed Build Order

### Phase 1 - Foundation

Goal:

- establish structure quickly

Tasks:

1. Initialize Next.js app
2. Install dependencies
3. Configure Tailwind and shadcn
4. Set up Prisma and Postgres
5. Create schema
6. Create seed script
7. Create initial pages

### Phase 2 - Backend Core

Goal:

- make memory system real

Tasks:

1. Implement meetings storage
2. Implement messages storage
3. Implement decisions storage
4. Implement timeline fetch
5. Implement meeting detail fetch

### Phase 3 - AI Core

Goal:

- make contradiction logic reliable

Tasks:

1. Implement decision retrieval
2. Implement contradiction detection
3. Implement agent generation
4. Implement decision extraction
5. Implement response assembly

### Phase 4 - UI Integration

Goal:

- connect experience end to end

Tasks:

1. Connect dashboard to timeline API
2. Connect boardroom input to message API
3. Render conflict banner
4. Render agent replies
5. Render citation chips
6. Implement citation click behavior

### Phase 5 - Demo Hardening

Goal:

- make the live demo fail-safe

Tasks:

1. Test scripted prompts
2. Verify citations resolve correctly
3. Add fallback canned behavior if needed
4. Improve visual clarity
5. Remove unstable features

---

## 23. 24 Hour Schedule

### Hour 0-2

- finalize architecture
- initialize repo
- assign ownership

### Hour 2-6

- frontend builds layout and components
- backend builds schema and APIs
- AI engineer builds prompts and contradiction logic

### Hour 6-10

- complete seed data
- complete retrieval logic
- complete message flow endpoint
- complete basic boardroom UI

### Hour 10-14

- full integration
- display real messages and timeline
- connect citations

### Hour 14-18

- tune contradiction responses
- improve response quality
- test full demo flow repeatedly

### Hour 18-20

- bug fixing
- remove weak features
- simplify unstable logic

### Hour 20-24

- final UI polish
- script demo
- prepare screenshots
- prepare fallback path
- no new features

---

## 24. Acceptance Criteria

The product is demo-ready only if all of the following are true:

### Functional

- Startup dashboard loads
- Seeded meetings exist
- Timeline displays prior decisions
- Founder can send a message
- Message is stored
- Relevant prior decisions are retrieved
- Contradiction is detected for pricing prompt
- CFO cites the pricing meeting
- Citation opens original context
- Contradiction is detected for B2B pivot prompt
- CEO cites audience / strategy meeting

### UX

- Conflict banner is immediately visible
- Agent messages are readable and distinct
- Citation chips look clickable
- Meeting detail view feels like proof
- App looks polished on laptop screen

### Demo Reliability

- Script works repeatedly
- No dependency on random prompt luck
- Fallback exists for exact demo lines

---

## 25. Testing Plan

### Manual Test Cases

#### Test 1 - Timeline Loads

Expected:

- Meeting #1, #2, #3 decisions visible

#### Test 2 - Pricing Contradiction

Input:

`Let's charge Rs. 2999/month.`

Expected:

- conflict banner appears
- conflict reason mentions prior pricing decision
- CFO cites Meeting #3

#### Test 3 - Citation Proof

Action:

- click Meeting #3 citation

Expected:

- detail panel opens
- pricing decision is visible

#### Test 4 - Audience Contradiction

Input:

`Let's pivot to B2B gyms.`

Expected:

- contradiction appears
- CEO references earlier audience strategy
- Meeting #2 is cited

#### Test 5 - Non-Contradictory Prompt

Input:

`How can we improve retention?`

Expected:

- no contradiction banner
- agents respond normally

### Technical Test Coverage

If time permits, add:

- unit tests for contradiction rules
- unit tests for retrieval ranking
- API tests for `POST /api/message`

Do not spend hackathon time on broad test suites unless the core flow is already stable.

---

## 26. Prompting Guidance

### Agent Prompt Requirements

The generation prompt should include:

- startup name
- startup description
- active founder message
- relevant prior decisions
- contradiction result
- instructions for each agent persona
- required JSON response format

### Prompt Behavior Requirements

- Keep responses concise
- Mention prior decisions only when actually relevant
- Cite all memory-backed claims
- If contradiction is detected, prioritize directness
- Avoid generic startup advice

### Contradiction Explanation Prompt

If using LLM wording for explanation:

- give it the structured conflict result
- tell it to produce a one-sentence reason
- require meeting reference consistency

---

## 27. Failure Modes and Safeguards

You should anticipate these failures.

### Failure: LLM ignores prior decision

Safeguard:

- conflict banner driven by backend contradiction logic, not model wording

### Failure: Wrong meeting cited

Safeguard:

- citations come from retrieved decision IDs, not freeform model text

### Failure: Agent responses are repetitive

Safeguard:

- assign each agent a distinct instruction focus

### Failure: Retrieval returns irrelevant memory

Safeguard:

- restrict to top 3 decisions
- prioritize category matches

### Failure: Demo internet/API instability

Safeguard:

- add canned fallback response path for exact demo prompts

### Failure: UI feels like generic chat app

Safeguard:

- emphasize timeline, board roles, and conflict state visually

---

## 28. Demo Script

This is the exact demo sequence the presenter should follow.

### Opening

Say:

`Startups don't fail because founders lack intelligence. They fail because they lose context. Founder Boardroom AI is a board that remembers every strategic decision you've made and challenges you when you contradict yourself.`

### Show Dashboard

Point to:

- FitAI
- board members
- decision timeline

Say:

`This startup already has strategic memory from previous board meetings.`

### Show Timeline

Narrate:

- Meeting #1: subscription model
- Meeting #2: college students, price-sensitive
- Meeting #3: Rs. 499/month

### Go to Boardroom

Enter:

`Let's charge Rs. 2999/month.`

Pause for system result.

### Explain Conflict

Point to:

- contradiction banner
- CFO response
- Meeting #3 citation

Say:

`The board is not just answering. It's remembering.`

### Open Citation

Click Meeting #3.

Say:

`Now we can verify the original decision and its context.`

### Ask Second Question

Enter:

`Let's pivot to B2B gyms.`

Point to CEO response and Meeting #2 citation.

### Closing

Say:

`Every startup has a history. We're building the first board that actually remembers it.`

---

## 29. What to Cut If Time Runs Out

Cut in this order:

1. Complex animations
2. Extra boardroom UI polish
3. Rich meeting transcripts
4. Dynamic startup creation
5. Full 5-agent depth

Do **not** cut:

1. Seed data
2. Contradiction detection
3. Citation click-through
4. Timeline
5. CFO / CEO contradiction moments

---

## 30. Non-Negotiables

These rules should guide every implementation decision:

1. The seeded demo data must exist before presentation
2. Contradiction detection must be backend-controlled
3. Citations must map to real stored meetings
4. The boardroom response should be concise and legible
5. No new features in the final 4 hours
6. Reliability is more important than sophistication

---

## 31. Final Build Definition

The project is complete when:

- A judge can see past decisions
- A founder can contradict them
- The system can catch it
- A board member can cite the earlier meeting
- Clicking the citation proves the memory is real

That is the product.

