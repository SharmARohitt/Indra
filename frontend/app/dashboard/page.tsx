'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'
import {
  ArrowLeft,
  Activity,
  Zap,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({
    totalAssets: 48,
    activeAssets: 46,
    criticalAlerts: 2,
    warningAlerts: 5,
    averageHealthIndex: 87,
    totalLoad: 1250,
    systemEfficiency: 94.2
  })

  const powerData = [
    { time: '00:00', load: 850, capacity: 1500 },
    { time: '04:00', load: 720, capacity: 1500 },
    { time: '08:00', load: 1120, capacity: 1500 },
    { time: '12:00', load: 1380, capacity: 1500 },
    { time: '16:00', load: 1450, capacity: 1500 },
    { time: '20:00', load: 1280, capacity: 1500 },
  ]

  const assetHealth = [
    { name: 'Transformers', health: 92 },
    { name: 'Breakers', health: 88 },
    { name: 'Isolators', health: 95 },
    { name: 'Busbars', health: 98 },
    { name: 'CT/CVT', health: 85 },
  ]

  const recentAlerts = [
    {
      id: 1,
      asset: 'Transformer T2',
      severity: 'warning',
      message: 'Temperature exceeds 80°C',
      timestamp: '2 mins ago'
    },
    {
      id: 2,
      asset: 'Circuit Breaker CB3',
      severity: 'critical',
      message: 'SF6 pressure below threshold',
      timestamp: '15 mins ago'
    },
    {
      id: 3,
      asset: 'Reactor R1',
      severity: 'warning',
      message: 'Unusual vibration detected',
      timestamp: '1 hour ago'
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">Operations Dashboard</h1>
              <p className="text-sm text-gray-400">Real-time SCADA Monitoring & Analytics</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="success" className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span>Live</span>
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 space-y-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-gradient-to-br from-indra-blue/20 to-transparent border-indra-blue/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400">Total Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-indra-cyan">{metrics.totalAssets}</div>
                <p className="text-xs text-gray-500 mt-1">{metrics.activeAssets} active</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="bg-gradient-to-br from-red-500/20 to-transparent border-red-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400">Critical Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-red-400">{metrics.criticalAlerts}</div>
                <p className="text-xs text-gray-500 mt-1">Requires immediate action</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="bg-gradient-to-br from-indra-green/20 to-transparent border-indra-green/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400">Health Index</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-indra-green">{metrics.averageHealthIndex}%</div>
                <p className="text-xs text-gray-500 mt-1">System average</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="bg-gradient-to-br from-voltage-400/20 to-transparent border-voltage-400/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-400">System Efficiency</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-voltage-400">{metrics.systemEfficiency}%</div>
                <p className="text-xs text-gray-500 mt-1">Current performance</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Load Profile Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="w-5 h-5 text-indra-cyan" />
                <span>24-Hour Load Profile</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={powerData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="load" stroke="#00D4FF" strokeWidth={2} name="Current Load (MW)" />
                  <Line type="monotone" dataKey="capacity" stroke="#00FF88" strokeWidth={2} strokeDasharray="5 5" name="Capacity (MW)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Asset Health Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-indra-green" />
                <span>Asset Health Index</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={assetHealth} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" />
                  <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                  />
                  <Bar dataKey="health" fill="#00FF88" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
              <span>Recent Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start space-x-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700"
                >
                  {alert.severity === 'critical' ? (
                    <AlertCircle className="w-5 h-5 text-red-400 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold">{alert.asset}</h4>
                      <Badge variant={alert.severity === 'critical' ? 'destructive' : 'warning'}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-400">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.timestamp}</p>
                  </div>
                  <Button size="sm" variant="outline">
                    Acknowledge
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
