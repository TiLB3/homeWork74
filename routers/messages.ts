import {Request, Response, Router} from "express";
import {promises as fs} from "fs"
import {Message} from "../types";

const MessageRouter = Router();

MessageRouter.get("/", async (req: Request, res: Response) => {
  const messagesName = await fs.readdir("./messages");
  const messages: Message[] = [];


  for (let fileName of messagesName.slice(-5)) {
    const message = await fs.readFile("./messages/" + fileName);
    messages.push(JSON.parse(message.toString()));
  }

  messages.reverse();
  res.send(messages);
});

MessageRouter.get("/:id", async (req: Request, res: Response) => {
  const id = req.params.id;
  const messagesName = await fs.readdir("./messages");
  const message = messagesName.find(datetime => datetime === id + ".json");

  if (message) {
    const findMes = await fs.readFile("./messages/" + message);
    res.send(JSON.parse(findMes.toString()));
  }

  res.status(404).send("Not Found by datetime");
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