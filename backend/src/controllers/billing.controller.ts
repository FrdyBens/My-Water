import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import googleSheetsService from '../services/googleSheets.service';
import { BillingRecord } from '../types/billing';

const billingSchema = Joi.object<BillingRecord>({
  customerId: Joi.string().required(),
  customerName: Joi.string().required(),
  serviceAddress: Joi.string().required(),
  meterNumber: Joi.string().required(),
  billingMonth: Joi.string().required(),
  amountDue: Joi.number().min(0).required(),
  dueDate: Joi.string().required(),
  status: Joi.string().valid('pending', 'paid', 'overdue').required()
});

export const getBillingSummary = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const records = await googleSheetsService.getBillingRecords();
    res.json({ records });
  } catch (error) {
    next(error);
  }
};

export const createBillingRecord = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error, value } = billingSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({ message: 'Invalid data', details: error.details });
    }
    await googleSheetsService.upsertBillingRecord(value);
    res.status(201).json({ message: 'Billing record created' });
  } catch (error) {
    next(error);
  }
};

export const getCustomers = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const customers = await googleSheetsService.getCustomers();
    res.json({ customers });
  } catch (error) {
    next(error);
  }
};
