import { PrismaClient, StaffRole } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@cloudstack.dev';
  const name = process.env.SEED_ADMIN_NAME || 'Cloud Stack Admin';
  const id =
    process.env.SEED_ADMIN_SUPABASE_ID ||
    '00000000-0000-0000-0000-000000000001';

  await prisma.staffUser.upsert({
    where: { email },
    update: { name, role: StaffRole.SUPER_ADMIN, isActive: true },
    create: {
      id,
      email,
      name,
      role: StaffRole.SUPER_ADMIN,
      isActive: true,
    },
  });

  console.log(`Seeded SUPER_ADMIN: ${email}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
