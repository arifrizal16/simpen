// Simple environment detection and configuration
export const isProduction = process.env.NODE_ENV === 'production'

export const getAppUrl = () => {
  if (isProduction) {
    // Try to get production URL from env or fallback to current origin
    return process.env.NEXTAUTH_URL || (typeof window !== 'undefined' ? window.location.origin : 'https://p0k5x8e9c511-deploy.space.z.ai')
  }
  return 'http://localhost:3000'
}

export const getAuthConfig = () => {
  const baseUrl = getAppUrl()
  
  return {
    secret: process.env.NEXTAUTH_SECRET || 'fallback-secret-for-development',
    baseUrl,
    useSecureCookies: isProduction,
    debug: !isProduction,
  }
}