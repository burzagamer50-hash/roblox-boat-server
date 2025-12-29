const express = require("express");
const app = express();

app.use(express.json());

let showMessage = false;

app.get("/check-message", (req, res) => {
  res.json({ show: showMessage });
  showMessage = false;
});

app.post("/show-message", (req, res) => {
  showMessage = true;
  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
