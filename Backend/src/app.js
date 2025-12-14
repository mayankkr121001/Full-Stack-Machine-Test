import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({ limit: "16kb" }))
app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use(express.static("public"))
app.use(cookieParser())

import authRoutes from './routes/authRoutes.js'
import taskRoutes from './routes/taskRoutes.js'

app.use('/api/auth', authRoutes);
app.use('/api/task', taskRoutes);


app.get('/__alive', (_req, res) => res.send('ALIVE'));


export { app }