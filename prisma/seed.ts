import { config } from 'dotenv'

// Load dari .env (bukan .env.local)
config({ path: '.env' })

import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🚀 Starting database seed...')
  console.log('📊 DATABASE_URL:', process.env.DATABASE_URL)

  if (!process.env.DATABASE_URL) {
    throw new Error('❌ DATABASE_URL not found in environment variables')
  }

  const hashedPassword = await bcrypt.hash('admin123', 12)

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN'
    }
  })

  // Create regular user
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: 'Regular User',
      password: hashedPassword,
      role: 'USER'
    }
  })

  console.log('✅ Users created successfully!')
  console.log('👤 Admin:', admin.email)
  console.log('👤 User:', user.email)
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })