import type { Request, Response } from "express";

import express from "express"
import config from "./config/env";
const app = express()
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!')
})

export default app;