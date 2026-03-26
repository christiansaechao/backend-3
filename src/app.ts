import express from "express";
import cors from "cors";
import Router from "./routers/index";
import Config from "./config";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/", Router);

app.listen(Config.port, () => console.log("Port running on: " + Config.port));
