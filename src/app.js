import express from 'express'
import connectDB from './config/db.js'
import router from './routes/url.route.js';
import { redirectController } from './controller/url.controller.js';
const app = express();
await connectDB();

app.use(express.json());
app.get("/",(req,res)=>{
    res.send("backend running successfully")
})
app.use("/api/url",router)
app.get("/:shortCode", redirectController);

export default app;