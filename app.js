import express from "express";
import pqrsRouter from "./project/routes/pqrsRoutes.js";
const app = express()
const port = 3002;

app.use(express.json());


app.get("/",(req, res)=> {
    res.json({
        "mensaje": "Hola mundo"
    });
});

app.use("/api", pqrsRouter);

app.listen(port, "0.0.0.0", () => {
    console.log(`El servidor esta siendo escuchado por el puerto:):  ${port}`)
});