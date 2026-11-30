import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

import i18next from "i18next";
import backend from "i18next-fs-backend";
import middleware from "i18next-http-middleware";

i18next
  .use(backend)
  .use(middleware.LanguageDetector)
  .init({
    fallbackLng: "en",
    backend: {
      loadPath: "./locales/{{lng}}.json",
    },
  });

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const api = process.env.API;

app.use(middleware.handle(i18next));

app.get(`${api}/health`, (req, res) => {
  res.send(`<h1>${req.t("validationFailed")}</h1>`);
});

mongoose
  .connect(process.env.CONNECT_STRING)
  .then(() => console.log("Connected to MongoDB Successfully (^_^)"))
  .catch((err) => console.log(err));

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
