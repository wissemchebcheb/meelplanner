const express = require("express");
const webpush = require("web-push");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

let subscriptions = [];

const vapidKeys = {
  publicKey: "TA_PUBLIC_KEY",
  privateKey: "TA_PRIVATE_KEY"
};

webpush.setVapidDetails(
  "mailto:test@test.com",
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

// save subscription
app.post("/subscribe", (req, res) => {
  subscriptions.push(req.body);
  res.send("ok");
});

// send notification
app.post("/send", async (req, res) => {
  const payload = JSON.stringify({
    title: "🍽️ Meal Planner",
    body: "C’est l’heure de manger !"
  });

  for (let sub of subscriptions) {
    await webpush.sendNotification(sub, payload);
  }

  res.send("sent");
});

app.listen(3000, () => console.log("Server running"));