import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import payheroService from '../services/payhero.service';
import googleSheetsService from '../services/googleSheets.service';
import { PaymentRecord } from '../types/billing';

const paymentSchema = Joi.object<PaymentRecord>({
  customerId: Joi.string().required(),
  amountPaid: Joi.number().positive().required(),
  reference: Joi.string().required(),
  paymentMethod: Joi.string().valid('mpesa', 'cash', 'bank').required(),
  paidAt: Joi.string().required(),
  billingMonth: Joi.string().optional()
});

export const initiatePayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error, value } = paymentSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({ message: 'Invalid payment request', details: error.details });
    }
    if (value.paymentMethod === 'mpesa') {
      const response = await payheroService.initiateSTKPush(value);
      await googleSheetsService.logPayment(value);
      return res.status(202).json({ message: 'Payment initiated', response });
    }
    await googleSheetsService.logPayment(value);
    res.status(201).json({ message: 'Payment recorded' });
  } catch (error) {
    next(error);
  }
};

export const handleCallback = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = req.body;
    await googleSheetsService.logPayment({
      customerId: payload.reference,
      amountPaid: Number(payload.amount ?? 0),
      reference: payload.transaction_id ?? 'unknown',
      paymentMethod: 'mpesa',
      paidAt: payload.paid_at ?? new Date().toISOString(),
      billingMonth: payload.billing_month
    });
    res.json({ message: 'Callback received' });
  } catch (error) {
    next(error);
  }
};
