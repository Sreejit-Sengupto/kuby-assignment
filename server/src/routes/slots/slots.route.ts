import { requireAuth } from '@clerk/express';
import Router from 'express'
import { createSlot, getSlots } from '../../controllers/slots/slots.controller';

const router = Router()

router.route("/").post(requireAuth(), createSlot)
router.route("/").get(requireAuth(), getSlots)

export default router;