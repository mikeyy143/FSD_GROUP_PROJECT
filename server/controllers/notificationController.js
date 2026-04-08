const Notification = require("../models/Notification");

async function getNotifications(req, res) {
  const notifications = await Notification.find().sort({ createdAt: -1 });
  res.json(notifications);
}

module.exports = { getNotifications };

