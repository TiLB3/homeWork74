import express from "express";

const app = express();
const port = 8000;


const run = async () => {
  try {

    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
    })
  } catch (e) {
    console.error(e);
  }
}

run().catch(console.error);