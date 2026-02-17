import {Router} from "express";
import {promises as fs} from "fs"
import {Message, MessageWithoutTime} from "../types";
import {Request, Response} from "express";

const MessageRouter = Router();

MessageRouter.get("/", async (req: Request, res: Response) => {

  res.send("messages");
});

MessageRouter.get("/:id", async (req: Request, res: Response) => {
  res.send(req.params.id);
});

MessageRouter.post("/", async (req: Request, res: Response) => {
  const curTime = new Date().toISOString().replaceAll(":", "-");
  const message: Message = {
    message: req.body.message,
    datetime: curTime,
  };

  try {
    await fs.writeFile(`./messages/${curTime}.json`, JSON.stringify(message));
  } catch (e) {
    console.error(e);
  }

  res.send(message);
});


export default MessageRouter;