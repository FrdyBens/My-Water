import { Router } from 'express';
import billingRouter from './billing.routes';
import paymentsRouter from './payments.routes';

const router = Router();

router.use('/billing', billingRouter);
router.use('/payments', paymentsRouter);

export default router;
