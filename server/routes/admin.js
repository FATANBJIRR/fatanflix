const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/auth');

const prisma = new PrismaClient();

// Protect all routes in this file
router.use(authMiddleware);

// GET Dashboard Stats
router.get('/stats', async (req, res) => {
  try {
    const totalRevenue = await prisma.transaction.aggregate({
      _sum: {
        amount: true,
      },
      where: {
        status: 'SUCCESS',
      },
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const transactionsToday = await prisma.transaction.count({
      where: {
        createdAt: {
          gte: today,
        },
      },
    });

    res.json({
      totalRevenue: totalRevenue._sum.amount || 0,
      transactionsToday,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// GET Transactions
router.get('/transactions', async (req, res) => {
  const { status, date } = req.query;
  const where = {};

  if (status) {
    where.status = status.toUpperCase();
  }

  if (date) {
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);
    where.createdAt = {
      gte: startDate,
      lte: endDate,
    };
  }

  try {
    const transactions = await prisma.transaction.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// Game Management
router.post('/games', async (req, res) => {
  // ... (Add game logic)
  res.status(501).send('Not Implemented');
});
router.put('/games/:id', async (req, res) => {
  // ... (Update game logic)
  res.status(501).send('Not Implemented');
});
router.delete('/games/:id', async (req, res) => {
  // ... (Delete game logic)
  res.status(501).send('Not Implemented');
});


module.exports = router;
