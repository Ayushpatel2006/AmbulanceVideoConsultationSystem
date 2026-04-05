const express = require("express");
const router = express.Router();

// ✅ Token API (for video call)
router.get("/get-token", (req, res) => {
  const channel = req.query.channel;

  res.json({
    token: null, 
    channelName: channel
  });
});

module.exports = router;