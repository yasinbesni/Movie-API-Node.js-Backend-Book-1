import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});

app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});

app.get("/about", (req, res) => {
  res.send("Uygulama hakkında bilgiler");
});

app.get("/contact", (req, res) => {
  res.send("İletişim bilgileri");
});

app.post("/movies", (req, res) => {
  res.send("Yeni film ekleme isteği alındı.");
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

app.listen(3000, () => {
  console.log("Server 3000 portunda çalışıyor.");
});
