import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'

interface MetricCard {
  label: string
  value: string | number
  unit: string
  color: string
}

const mockTrend = [
  { date: 'Jun 28', cycleTime: 32 },
  { date: 'Jun 29', cycleTime: 28 },
  { date: 'Jun 30', cycleTime: 24 },
  { date: 'Jul 1', cycleTime: 20 },
  { date: 'Jul 2', cycleTime: 18 },
  { date: 'Jul 3', cycleTime: 22 },
  { date: 'Jul 4', cycleTime: 16 },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const metrics: MetricCard[] = [
    { label: 'Avg PR Cycle Time', value: '18.4', unit: 'hours', color: 'indigo' },
    { label: 'Deployment Frequency', value: 12, unit: 'this week', color: 'emerald' },
    { label: 'PRs Merged', value: 8, unit: 'this week', color: 'violet' },
    { label: 'Code Churn', value: '18', unit: 'percent', color: 'amber' },
  ]

  const colorMap: Record<string, string> = {
    indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    violet: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  }

  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Navbar */}
      <nav className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-white">DevPulse</span>
          <span className="text-xs bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-500/20">
            Beta
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">{user.email}</span>
          <button
            onClick={logout}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            Sign out
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-white">
            Good morning, {user.fullName?.split(' ')[0] || 'there'} 👋
          </h1>
          <p className="text-gray-400 mt-1">
            Here's your engineering team's performance this week
          </p>
        </div>

        {/* DORA Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map(m => (
            <div
              key={m.label}
              className={`rounded-xl p-5 border ${colorMap[m.color]} bg-opacity-10`}
            >
              <p className="text-xs text-gray-400 mb-2">{m.label}</p>
              <p className="text-3xl font-bold">{m.value}</p>
              <p className="text-xs text-gray-500 mt-1">{m.unit}</p>
            </div>
          ))}
        </div>

        {/* PR Cycle Time Chart */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">PR Cycle Time Trend</h2>
              <p className="text-gray-400 text-sm mt-0.5">Hours from open to merge</p>
            </div>
            <select className="bg-gray-800 border border-gray-700 text-gray-300 text-sm rounded-lg px-3 py-1.5">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={mockTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="date" stroke="#6b7280" tick={{ fontSize: 12 }} />
              <YAxis stroke="#6b7280" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111827',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Line
                type="monotone"
                dataKey="cycleTime"
                stroke="#6366f1"
                strokeWidth={2}
                dot={{ fill: '#6366f1', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Events</h2>
          <div className="space-y-3">
            {[
              { type: 'pull_request', msg: 'PR #42 merged in main branch', time: '2 min ago', color: 'emerald' },
              { type: 'push', msg: '3 commits pushed to feature/auth', time: '18 min ago', color: 'indigo' },
              { type: 'pull_request', msg: 'PR #41 opened for review', time: '1 hr ago', color: 'amber' },
              { type: 'deployment', msg: 'Deployment succeeded on production', time: '3 hr ago', color: 'violet' },
            ].map((event, i) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b border-gray-800 last:border-0">
                <div className={`w-2 h-2 rounded-full bg-${event.color}-400 flex-shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-300 truncate">{event.msg}</p>
                </div>
                <span className="text-xs text-gray-500 flex-shrink-0">{event.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}