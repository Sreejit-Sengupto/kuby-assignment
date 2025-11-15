import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import { clerkMiddleware } from '@clerk/express'

dotenv.config({
    path: './.env'
})

const app = express()

app.use(cors({
    origin: "*"
}))
app.use(express.json())
app.use(express.urlencoded())
app.use(clerkMiddleware())

import slotRouter from './routes/slots/slots.route'
import bookingsRouter from './routes/bookings/bookings.route'
app.use("/api/v1/slots", slotRouter)
app.use("/api/v1/bookings", bookingsRouter)

export { app }
