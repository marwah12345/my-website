const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();

async function hide() {
  // Find the PhD education
  const phd = await db.education.findFirst({
    where: { 
      degree: { contains: 'PhD' }
    }
  });
  
  if (!phd) {
    console.log('PhD education not found');
    return;
  }
  
  console.log('Found PhD education:', phd.degree);
  
  // Add a flag to description to mark it as hidden
  await db.education.update({
    where: { id: phd.id },
    data: {
      description: '[HIDDEN]' + (phd.description || '')
    }
  });
  
  console.log('PhD education marked as hidden');
}

hide()
  .catch(console.error)
  .finally(() => db.$disconnect());
