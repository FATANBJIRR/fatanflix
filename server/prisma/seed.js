const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const games = [
    {
      name: 'Mobile Legends',
      slug: 'mobile-legends',
      image: 'https://placehold.co/300x400/1a1a1a/ffffff/png?text=Mobile+Legends',
      description: 'Mobile Legends: Bang Bang adalah game MOBA mobile yang populer.',
    },
    {
      name: 'Free Fire',
      slug: 'free-fire',
      image: 'https://placehold.co/300x400/1a1a1a/ffffff/png?text=Free+Fire',
      description: 'Free Fire adalah game battle royale yang seru.',
    },
    {
      name: 'PUBG Mobile',
      slug: 'pubg-mobile',
      image: 'https://placehold.co/300x400/1a1a1a/ffffff/png?text=PUBG+Mobile',
      description: 'PUBG Mobile adalah game battle royale mobile yang realistis.',
    },
    {
      name: 'Genshin Impact',
      slug: 'genshin-impact',
      image: 'https://placehold.co/300x400/1a1a1a/ffffff/png?text=Genshin+Impact',
      description: 'Genshin Impact adalah game RPG open-world yang menakjubkan.',
    },
    {
      name: 'Valorant',
      slug: 'valorant',
      image: 'https://placehold.co/300x400/1a1a1a/ffffff/png?text=Valorant',
      description: 'Valorant adalah game FPS taktis 5v5 dari Riot Games.',
    },
  ];

  for (const game of games) {
    await prisma.game.create({
      data: {
        ...game,
        products: {
          create: [
            { name: '100 Diamonds', price: 25000 },
            { name: '200 Diamonds', price: 50000 },
            { name: '500 Diamonds', price: 125000 },
            { name: '1000 Diamonds', price: 250000 },
          ],
        },
      },
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
