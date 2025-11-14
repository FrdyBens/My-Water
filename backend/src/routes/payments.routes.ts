import { Router } from 'express';
import { handleCallback, initiatePayment } from '../controllers/payments.controller';

const router = Router();

router.post('/', initiatePayment);
router.post('/callback', handleCallback);

export default router;
