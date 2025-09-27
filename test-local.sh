#!/bin/bash

echo "🔍 Testing Local vs Production Environment"
echo "========================================"

echo ""
echo "1. Checking Environment Variables:"
echo "📍 Local .env file:"
cat .env | grep -E "(NEXTAUTH_URL|NEXTAUTH_SECRET|DATABASE_URL)"

echo ""
echo "2. Testing Database Connection:"
echo "📍 Running db:seed to test database..."
npm run db:seed

echo ""
echo "3. Testing Simple Login API (Local):"
echo "📍 Starting dev server..."
echo "📝 Open http://localhost:3000/simple-login in browser"
echo "📝 Use credentials: admin@example.com / admin123"

echo ""
echo "4. Testing Normal Login (Local):"
echo "📝 Open http://localhost:3000/login in browser"
echo "📝 Use same credentials"

echo ""
echo "5. Compare with Production:"
echo "🌐 Production: https://p0k5x8e9c511-deploy.space.z.ai/simple-login"
echo "🌐 Production: https://p0k5x8e9c511-deploy.space.z.ai/login"

echo ""
echo "📋 Expected Results:"
echo "- Simple Login should work in BOTH environments"
echo "- Normal Login may work in local but fail in production due to database issues"