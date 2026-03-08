const express = require('express');
const router = express.Router();
const Withdrawal = require('../models/Withdrawal');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Create withdrawal request
router.post('/request', auth, async (req, res) => {
  try {
    const { amount, withdrawalMethod, bankAccount, mobileWallet } = req.body;
    const userId = req.userId;

    // Validate amount
    if (amount < 50) {
      return res.status(400).json({ message: 'Minimum withdrawal is 50' });
    }

    // Get user balance
    const user = await User.findById(userId);
    if (!user || user.wallet.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Create withdrawal request
    const withdrawal = new Withdrawal({
      userId,
      amount,
      withdrawalMethod,
      bankAccount: withdrawalMethod === 'bank_transfer' ? bankAccount : null,
      mobileWallet: withdrawalMethod === 'mobile_wallet' ? mobileWallet : null,
      processingFee: amount * 0.02, // 2% fee
      netAmount: amount - (amount * 0.02),
    });

    await withdrawal.save();

    res.status(201).json({
      message: 'Withdrawal request created',
      withdrawal,
    });
  } catch (error) {
    console.error('Withdrawal request error:', error);
    res.status(500).json({ message: 'Error creating withdrawal request' });
  }
});

// Get withdrawal history
router.get('/history', auth, async (req, res) => {
  try {
    const userId = req.userId;
    const withdrawals = await Withdrawal.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      withdrawals,
      total: withdrawals.length,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching withdrawal history' });
  }
});

// Get withdrawal status
router.get('/:withdrawalId', auth, async (req, res) => {
  try {
    const withdrawal = await Withdrawal.findById(req.params.withdrawalId);

    if (!withdrawal) {
      return res.status(404).json({ message: 'Withdrawal not found' });
    }

    res.status(200).json({ withdrawal });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching withdrawal' });
  }
});

module.exports = router;