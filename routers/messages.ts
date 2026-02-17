import {Router} from "express";

const MessageRouter = Router();

MessageRouter.get("/", (req, res) => {
  res.send("messages");
});

MessageRouter.get("/:id", (req, res) => {
  res.send(req.params.id);
});

MessageRouter.post("/", (req, res) => {
  res.send("message create");
});


export default MessageRouter;