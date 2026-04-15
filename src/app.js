// creating server..
import express from "express";
import morgan from "morgan";
import authRouter from "./routes/auth_route.js";
import cookieParser from "cookie-parser";


const app=express();


app.use(express.json());
app.use(morgan("dev")) // METHOD KONSE THI ,, KIS API HIT KIYA
app.use(cookieParser());

app.use("/api/auth",authRouter);


export default app;
                        