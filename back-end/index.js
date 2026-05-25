const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

let clients = [];

app.get("/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  //send initial message

  const intervalId = setInterval(() => {
    const data = {
      price: Math.floor(Math.random() * 1000),
      time: new Date().toLocaleTimeString(),
    };
    console.log("sending", data);

    res.write(`data: ${JSON.stringify(data)}\n\n`);
  }, 5000);

  req.on("close", () => {
    console.log(`client disconnected:`);
    clearInterval(intervalId);
    res.end();
  });
});

app.get("/send", (req, res) => {
  const data = {
    price: Math.floor(Math.random() * 1000),
    time: new Date(),
  };
  clients.forEach((client) => {
    client.res.write(`data:${JSON.stringify(data)}`);
  });

  res.json({
    success: true,
    sent: data,
  });
});

app.listen(5000, () => {
  console.log("server running on port 5000");
});
