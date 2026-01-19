const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET all games
router.get('/', async (req, res) => {
  try {
    const games = await prisma.game.findMany({
      include: {
        products: true,
      },
    });
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch games' });
  }
});

// GET game by slug
router.get('/:slug', async (req, res) => {
  try {
    const game = await prisma.game.findUnique({
      where: {
        slug: req.params.slug,
      },
      include: {
        products: true,
      },
    });
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch game' });
  }
});

module.exports = router;
