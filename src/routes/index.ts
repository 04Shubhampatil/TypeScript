import { Router } from "express";
import Bookrouter from "../routes/bookRoute.ts";
import UserRouter from "./UserRoute.ts"
const routes = Router();


routes.use("/books", Bookrouter);
routes.use("/user",UserRouter)


export default routes;
