import { PORT, MONGO_URI } from "./config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { errors } from "celebrate";
import routes from "./routes/index";

import { NotFoundError } from "./errors/not-found-error";
import { errorhandler } from "./middlewares/errorHandler";
import { requestLogger, errorLogger } from "./middlewares/logger";

const app = express();

mongoose.connect(MONGO_URI);

app.use(requestLogger);

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

app.use("/", routes);

app.use((req, res, next) => {
  next(new NotFoundError("Маршрут не найден"));
});

app.use(errorLogger);
app.use(errors());
app.use(errorhandler);

app.listen(PORT);
