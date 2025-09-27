import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Simple hardcoded credentials for testing
    const validCredentials = [
      { email: 'admin@example.com', password: 'admin123', role: 'ADMIN' },
      { email: 'user@example.com', password: 'admin123', role: 'USER' }
    ]

    const user = validCredentials.find(
      cred => cred.email === email && cred.password === password
    )

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Create a simple token (in production, use proper JWT)
    const token = Buffer.from(JSON.stringify({
      email: user.email,
      role: user.role,
      timestamp: Date.now()
    })).toString('base64')

    return NextResponse.json({
      user: {
        email: user.email,
        role: user.role
      },
      token
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}