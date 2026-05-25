import express from "express";
import client from "prom-client";

import delay from "./helper.js";

const app = express();
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ register: client.register });
app.use(express.json())
app.get("/", (req, res) => {
    res.json("simple express server is running by kartik");
});
app.get("/slow", async (req, res) => {
    delay(1000);
    res.json("simple express server is running");
});

app.get("/metrics", async (req, res) => {
    res.setHeader("Content-Type", client.register.contentType);
    const matrics = await client.register.metrics();
    res.send(matrics)
})

app.listen(8080, () => {
    console.log("server running on port 8080");
});