const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const { nanoid } = require('nanoid');

const prisma = new PrismaClient();

// Create a new transaction
router.post('/', async (req, res) => {
  const { productId, userId, serverId } = req.body;

  if (!productId || !userId) {
    return res.status(400).json({ error: 'Product ID and User ID are required' });
  }

  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const transaction = await prisma.transaction.create({
      data: {
        invoice: `TOPUP-${nanoid(10)}`,
        userId,
        serverId: serverId || null,
        amount: product.price,
        productId,
        status: 'PENDING',
      },
    });

    // Dummy payment gateway response
    const paymentResponse = {
      transactionId: transaction.id,
      invoice: transaction.invoice,
      status: 'PENDING',
      paymentUrl: `http://localhost:3000/checkout/${transaction.invoice}`, // Redirect to checkout page
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=example', // Dummy QR code
    };

    res.status(201).json(paymentResponse);
  } catch (error) {
    console.error('Failed to create transaction:', error);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

// Get transaction status by invoice
router.get('/:invoice', async (req, res) => {
  try {
    const transaction = await prisma.transaction.findUnique({
      where: {
        invoice: req.params.invoice,
      },
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({
      invoice: transaction.invoice,
      status: transaction.status,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transaction status' });
  }
});

module.exports = router;
