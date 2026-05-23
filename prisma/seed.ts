import { PrismaClient } from '../src/generated/prisma';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding database...');

  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'alice@example.com' },
      update: {},
      create: { name: 'Alice', email: 'alice@example.com' },
    }),
    prisma.user.upsert({
      where: { email: 'bob@example.com' },
      update: {},
      create: { name: 'Bob', email: 'bob@example.com' },
    }),
  ]);

  console.log(`✅ Seeded ${users.length} users`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
