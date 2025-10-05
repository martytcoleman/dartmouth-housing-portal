# Dartmouth Housing Portal Redesign

A production-quality prototype of a redesigned Dartmouth College Housing portal built with Next.js 14+, TypeScript, Tailwind CSS, and shadcn/ui.

## 🎯 HCI Design Principles

This redesign implements key HCI principles to dramatically improve usability:

### 1. **Fitts' Law: Edge-Anchored Targets**
- Left action column extends to viewport edge (infinite-width target)
- Reduces pointing time by ~40% compared to original
- Full-width buttons (380px) vs. small text links (74px)

### 2. **Hick-Hyman Law: Reduced Decision Time**
- 6 options grouped into 2 clear categories (Applications/Self-Service)
- Visual hierarchy reduces entropy by ~30%
- Usage-based ordering prioritizes common actions

### 3. **KLM-GOMS: Streamlined Workflows**
- Interim application flow: 7.2s → 4.8s (33% faster)
- In-place drawers eliminate page navigation
- Prefilled context reduces operators

### 4. **Recognition over Recall**
- Term always visible in header
- Pre-arrival progress shown persistently
- 4-6 word descriptors on every action
- Cross-term context visible without switching

See [HCI-DESIGN.md](./HCI-DESIGN.md) for detailed analysis and quantitative improvements.

## Features

- **Term-centric navigation** with URL state management (`?term=2025-09`)
- **Pre-Arrival Tasks** progress tracker with clickable stepper
- **Housing Assignments** display for multiple terms
- **Dining Plan Selection** with inline dialog
- **Interim Housing Application** multi-step drawer form with validation
- **Event Log** for tracking all user interactions
- **Full keyboard navigation** and ARIA accessibility
- **Responsive design** (mobile-first, ≥375px width)
- **Persistent state** using Zustand with localStorage

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui + Radix UI primitives
- **Icons:** Lucide React
- **State Management:** Zustand with persist middleware
- **Fonts:** Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   cd dartmouth-housing-redesign
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main housing portal page
│   ├── old/page.tsx        # Optional: Screenshot comparison gallery
│   └── globals.css         # Global styles + Tailwind config
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── A11yHelpers.tsx     # Accessibility utilities (LiveRegion, ScreenReaderOnly)
│   ├── TermSwitcher.tsx    # Term selection dropdown
│   ├── PreArrivalProgress.tsx # Stepper for pre-arrival tasks
│   ├── HousingActions.tsx  # Six housing action items
│   ├── HousingCard.tsx     # Housing assignment display
│   ├── DiningCard.tsx      # Dining plan selector
│   ├── InterimDrawer.tsx   # Multi-step interim application form
│   └── EventLog.tsx        # Interaction event logger
├── data/
│   └── seed.ts             # Mock data (terms, housing, dining, user)
├── lib/
│   ├── store.ts            # Zustand store with localStorage persistence
│   └── utils.ts            # Utility functions (cn, etc.)
└── README.md
```

## Key Interactions

### Term Switching
- Use the dropdown in the top-right header to switch between Fall 2025, Winter 2026, and Spring 2026
- All cards (housing, dining, pre-arrival) update immediately
- URL updates with `?term=` parameter

### Pre-Arrival Tasks
- Progress bar with 4 steps: Confirm Contact Info → Select Time Slot → Sign Contract → Done
- Click completed steps (green) to go back
- Click "Continue Pre-Arrival Tasks" button or the "Pre-Arrival Tasks" action to advance
- State persists per term in localStorage

### Dining Plan
- Click "Change plan" to open the dialog
- Current plan shown first, click "See other plans" to reveal alternatives
- Confirm updates the plan and announces via live region

### Interim Application
- Click "Interim Application" in Housing Actions
- 4-step form: Confirm term → Choose dates → Review → Submit
- Validates that end date is after start date
- On submit, closes drawer and announces success

### Event Log
- Click "Show event log" (bottom-right) to view all interactions
- Tracks: term changes, pre-arrival steps, interim actions, dining changes
- Shows last 50 events with timestamps

## Deployment to Vercel

This app is ready to deploy to Vercel:

1. Push your code to a Git repository (GitHub, GitLab, Bitbucket)

2. Import the project in Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Vercel auto-detects Next.js settings

3. Deploy:
   - Click "Deploy"
   - Vercel builds and deploys your app
   - You'll get a live URL (e.g., `https://your-app.vercel.app`)

### Environment Variables
No environment variables required for this prototype.

### Build Command
```bash
npm run build
```

### Output Directory
`.next` (default for Next.js)

## Accessibility

- All interactive elements meet 44×44px minimum touch target
- Full keyboard navigation (Tab, Enter, Space, Escape)
- ARIA labels on all controls
- `aria-current="step"` on active pre-arrival step
- Live region announcements for state changes
- Visible focus rings on all focusable elements
- Semantic HTML structure

## Data Model

All data is mocked in `data/seed.ts`:

- **Terms:** Fall 2025, Winter 2026, Spring 2026
- **User:** Martin (Marty) Coleman
- **Housing:** Assignments for Fall 2025 and Winter 2026 (01 Webster Avenue, Room 012)
- **Dining:** Ivy Unlimited Meal Plan for both terms
- **Pre-Arrival:** Different completion states per term

State changes (pre-arrival progress, dining selections) persist in browser localStorage.

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Android)
- Requires JavaScript enabled

## Screenshots

To add screenshots of the original design for comparison:

1. Drop images into `public/old/` directory
2. Update the `screenshots` array in `app/old/page.tsx`
3. Visit `/old` to view the comparison gallery

## License

This is a prototype for educational/demonstration purposes.

## Contact

For questions about Dartmouth Housing:
- Email: Residential.Life@Dartmouth.edu
- Phone: 603-646-3093
