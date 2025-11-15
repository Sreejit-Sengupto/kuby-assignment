import { requireAuth } from '@clerk/express';
import Router from 'express'
import { createBooking, getBookings } from '../../controllers/bookings/bookings.controller';

const router = Router()

router.route("/").post(requireAuth(), createBooking)
router.route("/").get(requireAuth(), getBookings)

export default router;
