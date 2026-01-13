import express from "express";

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.get("/", (req, res) => {
  res.send(`✅ OK! Node test app running on port ${PORT}`);
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    port: PORT,
    time: new Date().toISOString()
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
