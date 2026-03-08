const mongoose = require('mongoose');

const withdrawalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'USD',
  },
  withdrawalMethod: {
    type: String,
    enum: ['bank_transfer', 'mobile_wallet', 'crypto'],
    required: true,
  },
  bankAccount: {
    accountNumber: String,
    accountName: String,
    bankName: String,
    bankCode: String,
    country: String,
  },
  mobileWallet: {
    provider: String, // MTN, Vodafone, Airtel, etc.
    phoneNumber: String,
    country: String,
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'rejected'],
    default: 'pending',
  },
  processingFee: Number,
  netAmount: Number,
  referenceId: String,
  failureReason: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  processedAt: Date,
}, { timestamps: true });

module.exports = mongoose.model('Withdrawal', withdrawalSchema);