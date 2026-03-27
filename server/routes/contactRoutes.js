import express from 'express';
import {
  sendMessage,
  getMessages,
  updateMessageStatus,
  deleteMessage,
} from '../controllers/contactController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .post(sendMessage)
  .get(protect, admin, getMessages);

router.route('/:id')
  .put(protect, admin, updateMessageStatus)
  .delete(protect, admin, deleteMessage);

export default router;
