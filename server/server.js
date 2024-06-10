import express from "express";
import cors from "cors";
import router from "./routes/router.js";

const PORT = process.env.PORT || 5050;
const app = express();

app.use(cors());
app.use(express.json());

// log requests
app.use((req, res, next) => {
  console.log(req.path, req.method)
  next()
})

app.use("/", router);

// start the Express server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
