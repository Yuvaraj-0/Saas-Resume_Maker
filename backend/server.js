// backend/server.js
import express from "express"
import cors from "cors"
import mongoose from "mongoose";
import dotenv from "dotenv"
import auth from './routers/auth.js'

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));



  // Routes
app.use('/api',auth)
app.use('/api', auth);


app.listen(process.env.PORT, () => console.log("Server running on port 5000"));
