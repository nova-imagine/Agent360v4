import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { secureHeaders } from 'hono/secure-headers'
import { logger } from 'hono/logger'
import { renderer, AppShell } from './renderer'

const app = new Hono()

// Middleware
app.use('*', logger())
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}))
app.use('*', secureHeaders())

// Use renderer middleware for HTML pages
app.use('*', renderer)

// ─── Main Application Route ─────────────────────────────────────────────────
app.get('/', (c) => {
  return c.render(
    <AppShell />,
    { title: 'NOVA Analytics Agent 360 | New York Life' }
  )
})

// ─── API Routes ─────────────────────────────────────────────────────────────
app.get('/api/health', (c) => {
  return c.json({
    status: 'ok',
    app: 'NOVA Analytics Agent 360',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'production',
  })
})

app.get('/api/dashboard', (c) => {
  return c.json({
    kpis: {
      totalClients: 247,
      monthlyRevenue: '$487K',
      totalAUM: '$8.1M',
      renewalsDue: 23,
      activeProspects: 14,
      clientSatisfaction: '94%',
    },
    alerts: [
      { id: 1, client: 'Patricia Nguyen', type: 'lapse', priority: 'urgent', message: 'UL under-funded, lapse in ~68 days' },
      { id: 2, client: 'Sandra Williams', type: 'renewal', priority: 'high', message: 'Term expiry Sep 15 · conversion window closing' },
      { id: 3, client: 'James Whitfield', type: 'ltc', priority: 'medium', message: 'LTC coverage gap $180/day · review due' },
    ],
    aiInsights: [
      { id: 'lapse-patricia', type: 'urgent', message: 'Patricia Nguyen — UL policy under-funded, lapse risk in ~68 days. Schedule call today.' },
      { id: 'fed-rate', type: 'opportunity', message: 'Fed rate +0.25% — Annuity pricing now favorable for 38 clients. Reach out before window closes.' },
      { id: 'annuity-james', type: 'insight', message: 'James Whitfield (52) — Retirement planning window: income annuity conversation aligns with life-stage.' },
    ],
  })
})

app.get('/api/clients', (c) => {
  return c.json({
    total: 247,
    clients: [
      { id: 1, name: 'Patricia Nguyen', segment: 'Mid Market', products: ['UL', 'VUL'], riskScore: 87, riskLevel: 'high', revenue: '$5,800/yr' },
      { id: 2, name: 'Sandra Williams', segment: 'Mid Market', products: ['Term'], riskScore: 79, riskLevel: 'high', revenue: '$8,200/yr' },
      { id: 3, name: 'Kevin Park', segment: 'Emerging', products: ['Term'], riskScore: 61, riskLevel: 'medium', revenue: '$1,800/yr' },
      { id: 4, name: 'Linda Morrison', segment: 'Premium', products: ['WL', 'UMA'], riskScore: 22, riskLevel: 'low', revenue: '$2,800/yr' },
      { id: 5, name: 'Robert Chen', segment: 'High Value', products: ['WL', 'UL'], riskScore: 28, riskLevel: 'low', revenue: '$2,000/yr' },
      { id: 6, name: 'James Whitfield', segment: 'High Value', products: ['UL', 'LTC'], riskScore: 48, riskLevel: 'medium', revenue: '$4,800/yr' },
      { id: 7, name: 'Maria Gonzalez', segment: 'High Value', products: ['WL', 'Annuity'], riskScore: 18, riskLevel: 'low', revenue: '$2,400/yr' },
      { id: 8, name: 'David Thompson', segment: 'Emerging', products: ['Term'], riskScore: 54, riskLevel: 'medium', revenue: '$1,200/yr' },
    ],
  })
})

app.get('/api/opportunities', (c) => {
  return c.json({
    total: 7,
    totalPotential: '$35.2K',
    opportunities: [
      { id: 'annuity-patricia', client: 'Patricia Nguyen', type: 'Annuity Conversion', domain: 'Investments', value: '$3K/yr', description: 'Deferred annuity · age 38 · lock in rates now' },
      { id: 'annuity-james', client: 'James Whitfield', type: 'Income Annuity', domain: 'Retirement', value: '$12K/yr', description: 'Age 52 · retirement in ~13 yrs' },
      { id: 'uma-linda', client: 'Linda Morrison', type: 'UMA Account', domain: 'Advisory', value: '$5K/yr', description: '$500K+ assets · Unified Managed Account' },
      { id: 'estate-robert', client: 'Robert Chen', type: 'Estate Review', domain: 'Advisory', value: '$8K/yr', description: 'Business owner · succession + NQDC gap' },
      { id: '529-david', client: 'David Thompson', type: '529 Plan', domain: 'Investments', value: '$1.2K/yr', description: 'New parent · child college savings' },
      { id: 'disability-patricia', client: 'Patricia Nguyen', type: 'Disability Insurance', domain: 'Insurance', value: '$2K/yr', description: 'No disability coverage · age 38' },
      { id: '401k-alex', client: 'Alex Rivera', type: '401(k) Rollover', domain: 'Retirement', value: '$4K/yr', description: 'Prospect · prior employer plan · $85K' },
    ],
  })
})

app.get('/api/calendar', (c) => {
  return c.json({
    today: [
      { time: '10:30 AM', client: 'Kevin Park', type: 'Insurance', mode: 'Phone', duration: '30 min', notes: 'Pending app response', status: 'now' },
      { time: '12:00 PM', client: 'Patricia Nguyen', type: 'Insurance', mode: 'Phone', duration: '20 min', notes: 'Funding gap urgent', status: 'urgent' },
      { time: '2:00 PM', client: 'Robert Chen', type: 'Insurance', mode: 'Video', duration: '45 min', notes: 'CLM-2026-0041', status: 'scheduled' },
      { time: '4:30 PM', client: 'Alex Rivera', type: 'Investments', mode: 'In Person', duration: '60 min', notes: '401k rollover $85K', status: 'scheduled' },
    ],
    upcoming: [
      { date: 'Apr 11', client: 'Sandra Williams', type: 'Insurance', mode: 'Phone', duration: '30 min' },
      { date: 'Apr 12', client: 'Maria Gonzalez', type: 'Retirement', mode: 'Video', duration: '45 min' },
      { date: 'Apr 15', client: 'Linda Morrison', type: 'Advisory', mode: 'Various', duration: '90 min' },
      { date: 'Apr 18', client: 'James Whitfield', type: 'Retirement', mode: 'Video', duration: '60 min' },
      { date: 'Apr 20', client: 'David Thompson', type: 'Investments', mode: 'In Person', duration: '30 min' },
      { date: 'Apr 22', client: 'Team Review', type: 'Insurance', mode: 'All', duration: '90 min' },
    ],
  })
})

// 404 Handler
app.notFound((c) => {
  return c.html(
    `<!DOCTYPE html><html><head><title>404 - Not Found</title></head><body style="font-family:sans-serif;text-align:center;padding:60px;"><h1>404</h1><p>Page not found.</p><a href="/">← Back to Dashboard</a></body></html>`,
    404
  )
})

// Error Handler
app.onError((err, c) => {
  console.error('App error:', err)
  return c.json({ error: 'Internal Server Error', message: err.message }, 500)
})

export default app
