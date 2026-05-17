import express from "express"
import dotenv from "dotenv"
import cors from 'cors'
import connectDb from "./config/db.js"
import errorHandler from "./middleware/errorHandler.js"
import listingRoutes from "./routes/listingRoutes.js"
import managementRoutes from "./routes/managementRoutes.js"

// load .env file
dotenv.config()

// initialize express app
const app = express()

// connect to database
await connectDb()

// important middlewares
app.use(express.json())
app.use(cors({origin: "http://localhost:5173", credentials: true}))

// routes
app.use("/api/listing", listingRoutes)
app.use("/api/manage", managementRoutes)

// Global error handler
app.use(errorHandler)

// start the server
app.listen(process.env.PORT, () => {
    console.log(`server is running at http://localhost:${process.env.PORT}`);
})
