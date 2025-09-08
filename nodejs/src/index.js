import express from "express";
import cors from "cors";
import response from "./utils/response.js";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/login", (req, res) => {
  console.log(req.body);
  res.send(response.success("接口访问成功!!"));
});

// 引入路由
import readDocs from './controllers/readDocs.js'
app.use('/readDocs', readDocs)

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
