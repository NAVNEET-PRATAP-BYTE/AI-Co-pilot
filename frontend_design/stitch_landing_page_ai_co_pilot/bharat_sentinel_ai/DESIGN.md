# Design System Document: Sovereign Intelligence

## 1. Overview & Creative North Star
**Creative North Star: The Digital Proconsul**
This design system moves away from the " Silicon Valley Startup" aesthetic toward a "Sovereign Intelligence" experience. It is designed for Indian public leaders who require the gravity of a government institution with the velocity of cutting-edge AI. 

We break the "template" look by rejecting traditional grid-and-border layouts. Instead, we use **Intentional Asymmetry** and **Editorial Layering**. The sidebar acts as a heavy, authoritative anchor (The Deep Navy), while the workspace functions as a light, expansive "map of the nation" (The Saffron-Kissed Canvas). Elements should feel like they are floating on a fluid, data-rich surface rather than being boxed into a rigid table.

---

## 2. Colors: The Palette of Authority
The color strategy employs high-contrast transitions between the navigation and the canvas to signify the move from "Command" to "Analysis."

### Core Tokens
- **Primary (Saffron):** `#904d00` / `primary_container`: `#ff8c00`. Use for high-intent actions and AI "active" states.
- **Secondary (Gov Blue):** `#4059aa`. Used for institutional stability and data visualizations.
- **Neutral Surface:** `surface`: `#f7f9fe`. A clean, cool-tinted white that reduces eye strain during long legislative sessions.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section off parts of the dashboard. Separation must be achieved through:
1. **Tonal Shifts:** Placing a `surface_container_lowest` (#ffffff) card on a `surface_container` (#eceef3) background.
2. **Negative Space:** Using the **8 (2rem)** or **10 (2.5rem)** spacing tokens to create breathing room between functional groups.

### Glass & Gradient Rule
To ensure the "Government-Grade" feel isn't "Government-Old," apply a 12px backdrop blur to all overlays (Topbars, Modal headers). Use a subtle linear gradient on the Sidebar (`#0D1B2A` to `#1E3A8A`) to provide depth that a flat hex code cannot achieve.

---

## 3. Typography: Editorial Authority
We use a high-contrast scale to differentiate between "Human Intent" and "Machine Intelligence."

- **Inter (UI & Data):** The workhorse. Use `title-lg` for card headers to maintain a bold, editorial feel. 
- **JetBrains Mono (AI & Logic):** Reserved strictly for AI-generated insights, code snippets, or raw data streams. This tells the user: *"This specific text was synthesized by the machine."*

**Hierarchy Strategy:**
- **Display-LG:** Used for macro-metrics (e.g., State GDP or Population Growth figures).
- **Label-SM:** All-caps with 0.05em letter spacing for metadata (e.g., "LAST UPDATED 12:40 PM").

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are forbidden. We use **Ambient Depth** to create a sophisticated, high-end feel.

- **The Layering Principle:** 
    - **Level 0 (Base):** `surface` (#f7f9fe) - The map or main dashboard background.
    - **Level 1 (Sections):** `surface_container_low` (#f1f4f9) - Subtle grouping areas.
    - **Level 2 (Cards):** `surface_container_lowest` (#ffffff) - Actionable content.
- **Ambient Shadows:** Only for floating modals or active Kanban cards. Use `on_surface` color at 4% opacity with a 32px blur and 8px Y-offset.
- **The Ghost Border:** If a boundary is required for accessibility (e.g., Input fields), use `outline_variant` (#ddc1ae) at **15% opacity**. It should be felt, not seen.

---

## 5. Components: Precision Primitives

### The Command Sidebar
- **Background:** Deep Navy (`#0D1B2A`).
- **Active State:** A vertical Saffron (`#FF8C00`) pill on the left edge, with the menu item text shifting to `primary_fixed`.
- **Radius:** 0px on the left, `xl` (1.5rem) on the right to "point" into the workspace.

### Statistical Spark-Cards
- **Radius:** `lg` (1rem).
- **Visuals:** Use `secondary` (Gov Blue) for the sparkline, with a `primary_container` (Saffron) dot on the final data point.
- **Constraint:** No borders. Use `surface_container_highest` for the hover state.

### Kanban News Cards (Intelligence Feed)
- **Priority Badges:** Use `tertiary_container` for "Routine," `primary_container` (Saffron) for "Urgent."
- **Typography:** `title-sm` for the headline, `body-sm` for the snippet.
- **Interaction:** On hover, the card should lift using the Ambient Shadow, not a border change.

### Buttons & Inputs
- **Radius:** `md` (0.625rem / 10px) to balance the softness of cards with a professional, sharp edge.
- **Primary Button:** Solid `primary_container` with `on_primary_fixed` text.
- **Input Fields:** `surface_container_low` background. The label should be `label-md` floating above the field, never inside.

---

## 6. Do’s and Don’ts

### Do:
- **Use Wide Gutters:** Use `spacing.12` (3rem) between the sidebar and the content to give the leader a sense of "calm control."
- **Layer Color:** Place Saffron accents sparingly—only where the AI is providing a recommendation.
- **Embrace White Space:** If a dashboard feels "empty," do not fill it with borders. Use it to focus the user’s eye on the primary KPI.

### Don’t:
- **Don’t use 100% Black:** Use `on_surface` (#181c20) for text to maintain a premium, ink-on-paper feel.
- **Don’t use Standard Grids:** Offset your Kanban columns by 16px vertically to create an "asymmetric flow" that feels custom-built.
- **Don’t use Dividers:** Never use a horizontal line to separate list items. Use a 4px `surface_container` background shift on hover instead.