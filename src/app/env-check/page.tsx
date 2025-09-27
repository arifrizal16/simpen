"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function EnvironmentCheckPage() {
  const [envInfo, setEnvInfo] = useState<any>({})
  const [apiTest, setApiTest] = useState<any>({})

  useEffect(() => {
    // Collect environment information
    const info = {
      nodeEnv: process.env.NODE_ENV,
      nextAuthUrl: process.env.NEXTAUTH_URL,
      nextAuthSecret: process.env.NEXTAUTH_SECRET ? "***SET***" : "***NOT SET***",
      databaseUrl: process.env.DATABASE_URL ? "***SET***" : "***NOT SET***",
      hostname: typeof window !== 'undefined' ? window.location.hostname : 'unknown',
      href: typeof window !== 'undefined' ? window.location.href : 'unknown',
      origin: typeof window !== 'undefined' ? window.location.origin : 'unknown',
    }
    setEnvInfo(info)

    // Test API endpoints
    testApis()
  }, [])

  const testApis = async () => {
    const results = {}

    // Test simple login API
    try {
      const response = await fetch('/api/auth/simple-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@test.com', password: 'test' })
      })
      results.simpleLogin = {
        status: response.status,
        ok: response.ok,
        statusText: response.statusText
      }
    } catch (error) {
      results.simpleLogin = { error: error.message }
    }

    // Test NextAuth API
    try {
      const response = await fetch('/api/auth/csrf')
      results.nextAuth = {
        status: response.status,
        ok: response.ok,
        statusText: response.statusText
      }
    } catch (error) {
      results.nextAuth = { error: error.message }
    }

    setApiTest(results)
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Environment Check</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Environment Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 font-mono text-sm">
              <div><strong>NODE_ENV:</strong> {envInfo.nodeEnv}</div>
              <div><strong>Hostname:</strong> {envInfo.hostname}</div>
              <div><strong>Origin:</strong> {envInfo.origin}</div>
              <div><strong>Href:</strong> {envInfo.href}</div>
              <div><strong>NEXTAUTH_URL:</strong> {envInfo.nextAuthUrl}</div>
              <div><strong>NEXTAUTH_SECRET:</strong> {envInfo.nextAuthSecret}</div>
              <div><strong>DATABASE_URL:</strong> {envInfo.databaseUrl}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API Test Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">Simple Login API (/api/auth/simple-login)</h3>
                <pre className="bg-muted p-2 rounded text-xs">
                  {JSON.stringify(apiTest.simpleLogin, null, 2)}
                </pre>
              </div>
              <div>
                <h3 className="font-semibold">NextAuth API (/api/auth/csrf)</h3>
                <pre className="bg-muted p-2 rounded text-xs">
                  {JSON.stringify(apiTest.nextAuth, null, 2)}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Testing Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">1. Simple Login Test</h3>
                <p>Go to <a href="/simple-login" className="text-blue-600 underline">/simple-login</a></p>
                <p>Use: admin@example.com / admin123</p>
              </div>
              <div>
                <h3 className="font-semibold">2. Normal Login Test</h3>
                <p>Go to <a href="/login" className="text-blue-600 underline">/login</a></p>
                <p>Use: admin@example.com / admin123</p>
              </div>
              <div>
                <h3 className="font-semibold">Expected Results:</h3>
                <ul className="list-disc list-inside">
                  <li>Simple Login should work in both local and production</li>
                  <li>Normal Login may work in local but fail in production</li>
                  <li>If Simple Login fails in production, there's a network/deployment issue</li>
                  <li>If Normal Login fails only in production, it's a database/NextAuth issue</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}