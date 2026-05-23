
import express, {  type Application, type Request, type Response} from "express";
import authRoutes from "./modules/auth/auth.routes";
import issueRoutes from "./modules/issues/issue.routes";
import { globalErrorHandler } from "./middlewers/globalError";



const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(globalErrorHandler);
app.use("/api/auth", authRoutes);
app.use("/api/issues", issueRoutes);



export default app;