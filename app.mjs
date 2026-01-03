import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());

app.use(cors());

app.get("/", (req, res) => {
  res.send("Server is okay!");
});

app.post("/sum", (req, res) => {
  const { numberA, numberB } = req.body;

  console.log(numberA);
  console.log(numberB);
  if (numberA === undefined || numberB === undefined)
    return res.status(400).json({
      message: "you must fill in number!",
    });

  if (typeof numberA != "number" || typeof numberB != "number")
    return res.status(400).json({
      message: "value must be number!",
    });

  const result = numberA + numberB;
  console.log(result);
  res.status(200).json({ result });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Internal server error",
  });
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
