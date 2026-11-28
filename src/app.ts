import type { Request, Response } from "express";
import express from "express"
import { authRouter } from "./modules/auth/auth.route";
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

export default app;