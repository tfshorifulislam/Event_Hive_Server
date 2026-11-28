import type { Request, Response } from "express";
import express from "express"
import { authRouter } from "./modules/auth/auth.route";
import { eventRouter } from "./modules/event/event.route";
import { bookings_router } from "./modules/booking/booking.route";
import globalErrorHandler from "./middleware/globalErrorHandler";
const app = express()
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

// home route;
app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!')
})

// auth route;
app.use('/api/v1/auth', authRouter)

// event route;
app.use('/api/v1/events', eventRouter);

// Book Event Tickets route
app.use('/api/v1/bookings', bookings_router);



// Global Error Handling Middleware
app.use(globalErrorHandler);

export default app;