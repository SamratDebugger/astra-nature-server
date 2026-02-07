import express from "express";
import cors from "cors";
const app = express();
const port = 5000;

app.use(
  cors({
    origin: ["http://localhost:5173"],
  }),
);

app.use(express.json());

app.get("/api/data", (req, res) => {
  const info = {
    name: "sam",
    role: "admin",
  };
  res.send(info);
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
