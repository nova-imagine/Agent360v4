# NOVA Analytics Agent 360

**New York Life Insurance Agent Portal** — Built with Hono.js v4+ and Vite 6 for Azure Web App deployment.

## Overview

NOVA Analytics Agent 360 is a comprehensive insurance agent management platform featuring:

- **Dashboard** — KPI overview, AI Daily Brief, Action Items, Lapse Risk Monitor, Opportunity Radar
- **Client 360** — Full client management with risk scoring and segmentation
- **Policy Management** — Active policies, renewals, lapse alerts
- **AI Copilot** — Agentic AI for insights, outreach, and recommendations
- **Claims Management** — Claims tracking and resolution
- **Business Intelligence** — Revenue charts and performance analytics
- **AI Planner** — Smart calendar with prioritized appointments
- **Growth Opportunities** — AI-detected cross-sell and upsell opportunities
- **Investment Accounts** — AUM tracking and portfolio management
- **Advisory Services** — Estate planning, small business, wealth management

## Tech Stack

- **Framework**: [Hono.js v4+](https://hono.dev) with JSX renderer
- **Build**: [Vite 6](https://vitejs.dev) — ES module output
- **Runtime**: Node.js 18+ (Azure Web App compatible)
- **Frontend**: Vanilla JS + Chart.js + Font Awesome 6

## Project Structure

```
root/
├── src/
│   ├── index.tsx         # Hono app entry point + API routes
│   └── renderer.tsx      # JSX components + App Shell
├── public/
│   └── static/
│       ├── app.js        # Frontend JavaScript (navigation, modals, AI chat)
│       └── style.css     # Complete UI stylesheet
├── dist/                 # Build output (generated)
├── server.js             # Production Node.js server (Azure Web App)
├── vite.config.ts        # Vite build configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173` with Vite hot module replacement.

### Build

```bash
npm run build
```

Compiles TypeScript + Hono app to `dist/index.js` (ES module).

### Production

```bash
npm start
```

Starts the Node.js server on `process.env.PORT` (default: 8000).

### Preview Build Locally

```bash
npm run preview
```

Builds and starts production server for testing.

## Azure Web App Deployment

### Requirements

- Node.js 18+ runtime
- Set `NODE_ENV=production` in App Settings
- Set startup command to: `node server.js`

### Azure DevOps Pipeline

```yaml
trigger:
  - main

pool:
  vmImage: 'ubuntu-latest'

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: '18.x'

  - script: npm install
    displayName: 'Install dependencies'

  - script: npm run build
    displayName: 'Build application'

  - task: AzureWebApp@1
    inputs:
      azureSubscription: '<your-subscription>'
      appName: '<your-app-name>'
      package: '$(System.DefaultWorkingDirectory)'
      startUpCommand: 'node server.js'
```

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Main application (SSR) |
| GET | `/api/health` | Health check |
| GET | `/api/dashboard` | Dashboard KPIs and alerts |
| GET | `/api/clients` | Client list |
| GET | `/api/opportunities` | AI-detected opportunities |
| GET | `/api/calendar` | Appointments |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `8000` | Server port |
| `NODE_ENV` | `production` | Environment mode |

## Features Highlights

### AI Copilot (NOVA AI)
- Context-aware responses about clients, policies, and opportunities
- Daily briefings with prioritized action items
- Retention scripts and meeting preparation

### Smart Outreach Queue
- AI-ranked client prioritization
- Multi-channel outreach (Email, SMS, Call)
- Revenue potential scoring

### Lapse Risk Monitor
- Real-time risk scoring (0-100)
- Automatic alerts for high-risk clients
- Retention action recommendations

### Opportunity Radar
- Cross-sell and upsell detection
- Revenue potential calculation
- Life-stage aligned recommendations

## License

Proprietary — New York Life Insurance Company

## Azure Pipeline Configuration

```yaml
trigger:
  branches:
    include:
      - main
      - dev

pool:
  vmImage: 'ubuntu-latest'

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: '18.x'
    displayName: 'Install Node.js 18'

  - script: npm install
    displayName: 'Install Dependencies'

  - script: npm run build
    displayName: 'Build Application'

  - task: AzureWebApp@1
    inputs:
      azureSubscription: '$(AZURE_SUBSCRIPTION)'
      appName: '$(AZURE_APP_NAME)'
      package: '$(System.DefaultWorkingDirectory)'
      startUpCommand: 'node server.js'
    displayName: 'Deploy to Azure Web App'
```
