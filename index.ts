import express from "express";
import MessageRouter from "./routers/messages";

const app = express();
const port = 8001;


const run = async () => {
  try {
    app.use(express.json());
    app.use("/messages", MessageRouter);


    app.get("/", (req, res) => {
      res.send("Welcome to the MesApi!");
    });
    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
    })
  } catch (e) {
    console.error(e);
  }
}

run().catch(console.error);