const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Dummy webhook for payment notifications
router.post('/payment', async (req, res) => {
  const { invoice, status } = req.body;

  if (!invoice || !status) {
    return res.status(400).json({ error: 'Invoice and status are required' });
  }

  try {
    const updatedTransaction = await prisma.transaction.update({
      where: {
        invoice,
      },
      data: {
        status: status === 'SUCCESS' ? 'SUCCESS' : 'FAILED',
      },
    });

    console.log(`Webhook received: Invoice ${invoice} updated to ${updatedTransaction.status}`);
    res.status(200).send('Webhook received');
  } catch (error) {
    console.error(`Webhook error for invoice ${invoice}:`, error);
    res.status(404).json({ error: 'Transaction not found or failed to update' });
  }
});

module.exports = router;
