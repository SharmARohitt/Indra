'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Play, RotateCcw, AlertCircle } from 'lucide-react'

const scenarios = [
  {
    id: 'short-circuit',
    name: 'Short Circuit Fault',
    description: 'Simulate a three-phase short circuit on Busbar 1',
    severity: 'critical',
    duration: '5-10 seconds',
    parameters: {
      location: 'Busbar 1',
      type: '3-Phase',
      impedance: '0.01 Ω'
    }
  },
  {
    id: 'overload',
    name: 'Transformer Overload',
    description: 'Simulate load exceeding transformer rating by 120%',
    severity: 'warning',
    duration: '15-30 minutes',
    parameters: {
      asset: 'Transformer T1',
      loadPercent: '120%',
      rampTime: '5 min'
    }
  },
  {
    id: 'heating',
    name: 'Transformer Heating',
    description: 'Gradual temperature rise due to cooling system failure',
    severity: 'warning',
    duration: '30-60 minutes',
    parameters: {
      asset: 'Transformer T2',
      targetTemp: '95°C',
      rateOfRise: '2°C/min'
    }
  },
  {
    id: 'breaker-failure',
    name: 'Circuit Breaker Failure',
    description: 'Breaker fails to trip during fault condition',
    severity: 'critical',
    duration: '10-20 seconds',
    parameters: {
      asset: 'Circuit Breaker CB1',
      faultType: 'Trip coil failure',
      backupTime: '150 ms'
    }
  },
]

export default function SimulationPage() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [simulationProgress, setSimulationProgress] = useState(0)
  const [simulationLog, setSimulationLog] = useState<string[]>([])

  const handleRunSimulation = () => {
    setIsRunning(true)
    setSimulationProgress(0)
    setSimulationLog([])

    const scenario = scenarios.find(s => s.id === selectedScenario)
    if (!scenario) return

    // Simulate progress
    const logs = [
      `[00:00] Initializing simulation: ${scenario.name}`,
      `[00:01] Loading digital twin state...`,
      `[00:02] Applying fault conditions...`,
      `[00:03] Monitoring system response...`,
      `[00:05] Protection relay activated`,
      `[00:06] Circuit breaker tripped`,
      `[00:07] Fault isolated`,
      `[00:10] System stabilized`,
      `[00:12] Simulation complete`
    ]

    let currentLog = 0
    const interval = setInterval(() => {
      if (currentLog < logs.length) {
        setSimulationLog(prev => [...prev, logs[currentLog]])
        setSimulationProgress(((currentLog + 1) / logs.length) * 100)
        currentLog++
      } else {
        clearInterval(interval)
        setIsRunning(false)
      }
    }, 1000)
  }

  const handleReset = () => {
    setSelectedScenario(null)
    setIsRunning(false)
    setSimulationProgress(0)
    setSimulationLog([])
  }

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
              <h1 className="text-2xl font-bold">Fault Simulation</h1>
              <p className="text-sm text-gray-400">Test System Response & Protection Logic</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Scenario Selection */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Select Simulation Scenario</CardTitle>
                <CardDescription>Choose a fault scenario to simulate system behavior</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {scenarios.map((scenario) => (
                    <motion.button
                      key={scenario.id}
                      onClick={() => !isRunning && setSelectedScenario(scenario.id)}
                      className={`text-left p-4 rounded-lg border transition-all ${
                        selectedScenario === scenario.id
                          ? 'bg-indra-blue/20 border-indra-blue'
                          : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                      } ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
                      whileHover={!isRunning ? { scale: 1.02 } : {}}
                      whileTap={!isRunning ? { scale: 0.98 } : {}}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold">{scenario.name}</h3>
                        <Badge variant={scenario.severity === 'critical' ? 'destructive' : 'warning'}>
                          {scenario.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-400 mb-3">{scenario.description}</p>
                      <div className="text-xs text-gray-500">
                        Duration: {scenario.duration}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Simulation Log */}
            {simulationLog.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Simulation Log</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-950 rounded-lg p-4 font-mono text-sm space-y-1 max-h-64 overflow-y-auto">
                      {simulationLog.map((log, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="text-green-400"
                        >
                          {log}
                        </motion.div>
                      ))}
                    </div>
                    {isRunning && (
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-400">Progress</span>
                          <span className="font-semibold">{Math.round(simulationProgress)}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-indra-cyan"
                            initial={{ width: 0 }}
                            animate={{ width: `${simulationProgress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Control Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Simulation Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedScenario && (
                  <div className="p-4 bg-slate-800/50 rounded-lg space-y-2">
                    <h4 className="font-semibold text-sm text-gray-300">Selected Scenario</h4>
                    <p className="text-lg font-bold">
                      {scenarios.find(s => s.id === selectedScenario)?.name}
                    </p>
                    <div className="pt-3 border-t border-slate-700 space-y-2">
                      <h5 className="text-xs font-semibold text-gray-400 uppercase">Parameters</h5>
                      {Object.entries(scenarios.find(s => s.id === selectedScenario)?.parameters || {}).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-sm">
                          <span className="text-gray-400">{key}:</span>
                          <span className="font-medium">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Button
                  className="w-full"
                  size="lg"
                  disabled={!selectedScenario || isRunning}
                  onClick={handleRunSimulation}
                >
                  <Play className="w-4 h-4 mr-2" />
                  {isRunning ? 'Running...' : 'Run Simulation'}
                </Button>

                <Button
                  className="w-full"
                  variant="outline"
                  size="lg"
                  disabled={isRunning}
                  onClick={handleReset}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-yellow-500/10 border-yellow-500/30">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-yellow-400">
                  <AlertCircle className="w-5 h-5" />
                  <span>Safety Notice</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-300 space-y-2">
                <p>
                  This is a digital twin simulation running in a sandboxed environment.
                </p>
                <p>
                  No physical equipment will be affected. All protective systems remain active in the real substation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
