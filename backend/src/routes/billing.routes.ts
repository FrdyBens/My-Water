import { Router } from 'express';
import { createBillingRecord, getBillingSummary, getCustomers } from '../controllers/billing.controller';

const router = Router();

router.get('/', getBillingSummary);
router.get('/customers', getCustomers);
router.post('/', createBillingRecord);

export default router;
