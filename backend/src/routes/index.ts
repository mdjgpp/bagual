import { Router } from 'express';
import { chatRouter } from './chat';

export const router = Router();

router.get('/', (_req, res) => {
  res.json({ message: 'BAGUAL API', version: '1.0.0' });
});

router.use('/chat', chatRouter);
