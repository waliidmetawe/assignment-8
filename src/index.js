// import express from "express";
// import connectDB from "./DB/db.connection.js";
// import collectionRouter from "./modules/collection/collection.controller.js";
// import bookRouter from "./modules/collection/collection.controller.js"
import express from "express";
import connectDB from "./DB/db.connection.js";
import { collectionRouter, bookRouter, logRouter } from "./modules/collection/collection.controller.js"
const app = express();
const port =3000;
app.use(express.json());
connectDB();
app.use("/collection", collectionRouter);
app.use("/books", bookRouter);
app.use("/logs", logRouter);

app.listen(port, () => {
  console.log("Server running on port",port);
});