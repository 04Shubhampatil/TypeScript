import express from "express";
import type { Application, Request, Response } from "express";
import "dotenv/config"
import cors from 'cors'
import BDConnection from './utils/db.ts'
import routes from "./routes/index.ts";
import bodyParser from "body-parser";
import cookieparser from 'cookie-parser'
const app: Application = express();
const port=process.env.PORT


app.use(bodyParser.json());
app.use(cookieparser())
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors({
    origin:process.env.HOST_URL || "*",
    credentials:true
}))


app.get("/",(req:Request,res:Response)=>(
  res.json({

    message:"hello",
    success:true
  })
))
app.use("/api", routes);


app.listen( port, () => {
   BDConnection()
  console.log(`server running port ${port}`);
});
