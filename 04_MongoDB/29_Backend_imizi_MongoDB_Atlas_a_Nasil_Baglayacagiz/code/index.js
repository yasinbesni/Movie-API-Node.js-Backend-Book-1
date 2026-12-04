import "dotenv/config";
import { initMongoConnection } from "./src/db/initMongoConnection.js";

import express from "express";

const app = express();

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.use(express.json());

const logMovieRequest = (req, res, next) => {
  console.log("Movies Route'una Request geldi.");
  next();
};

app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});

app.get("/movies", logMovieRequest, (req, res) => {
  res.send("Filmler görüntüleniyor.");
});

app.get("/about", (req, res) => {
  res.send("Uygulama hakkında bilgiler");
});

app.get("/contact", (req, res) => {
  res.send("İletişim bilgileri");
});

app.post("/movies", (req, res) => {
  const movie = req.body;

  res.json({
    message: "Film bilgileri alındı.",
    data: movie,
  });
});

app.put("/movies/42", (req, res) => {
  res.send("Filmi değiştirme isteği alındı.");
});

app.patch("/movies/42", (req, res) => {
  res.send("Kısmi güncelleme isteği alındı.");
});

app.delete("/movies/42", (req, res) => {
  res.send("Film silme isteği alındı.");
});

const startServer = async () => {
  try {
    await initMongoConnection();

    app.listen(3000, () => {
      console.log("Server 3000 portunda çalışıyor.");
    });
  } catch (error) {
    console.error("Uygulama başlatılamadı:", error.message);
    process.exitCode = 1;
  }
};

startServer();
