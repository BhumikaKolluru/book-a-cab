import express from 'express';
import { createDriver, getDrivers, updateDriver, deleteDriver } from '../controllers/driverController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/', authMiddleware, createDriver);
router.get('/', authMiddleware, getDrivers);
router.put('/:id', authMiddleware, updateDriver);
router.delete('/:id', authMiddleware, deleteDriver);

export default router;
