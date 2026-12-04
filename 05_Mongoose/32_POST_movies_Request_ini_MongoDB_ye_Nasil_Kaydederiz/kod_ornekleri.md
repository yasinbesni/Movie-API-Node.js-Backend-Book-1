# Bölüm 32 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Response Geldi... Peki Film Gerçekten Kaydedildi mi?

```js
const movie = new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});

await movie.save();
```

## Örnek 2 — Response Geldi... Peki Film Gerçekten Kaydedildi mi?

```js
new Movie(...)
```

## Örnek 3 — Response Geldi... Peki Film Gerçekten Kaydedildi mi?

```http
POST /movies
```

## Örnek 4 — Mevcut POST Route’unun Davranışı

```js
app.use(express.json());
```

## Örnek 5 — Mevcut POST Route’unun Davranışı

```js
app.post("/movies", (req, res) => {
  res.json({
    message: "Film bilgileri alındı.",
    data: req.body,
  });
});
```

## Örnek 6 — Postman'den Dune'ı Gönderelim

```bash
npm run dev
```

## Örnek 7 — Postman'den Dune'ı Gönderelim

```text
raw
↓
JSON
```

## Örnek 8 — Postman'den Dune'ı Gönderelim

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8
}
```

## Örnek 9 — Postman'den Dune'ı Gönderelim

```json
{
  "message": "Film bilgileri alındı.",
  "data": {
    "title": "Dune",
    "releaseYear": 2021,
    "voteAverage": 8
  }
}
```

## Örnek 10 — Postman'den Dune'ı Gönderelim

```text
Data Explorer
↓
movieApp
↓
movies
```

## Örnek 11 — Express ile Mongoose Arasında Bir Köprü Kurmalıyız

```js
req.body
```

## Örnek 12 — Express ile Mongoose Arasında Bir Köprü Kurmalıyız

```js
new Movie(...)
```

## Örnek 13 — Express ile Mongoose Arasında Bir Köprü Kurmalıyız

```text
req.body
↓
Movie Model
↓
Mongoose Document
↓
save()
↓
MongoDB
```

## Örnek 14 — Ama Önce Movie Model'ini Bu Dosyaya Getirelim

```text
index.js
```

## Örnek 15 — Ama Önce Movie Model'ini Bu Dosyaya Getirelim

```js
import { Movie } from "./src/db/models/movie.js";
```

## Örnek 16 — Ama Önce Movie Model'ini Bu Dosyaya Getirelim

```text
src/db/models/movie.js
↓
export Movie

index.js
↓
import Movie
```

## Örnek 17 — Ama Önce Movie Model'ini Bu Dosyaya Getirelim

```js
Movie
```

## Örnek 18 — Şimdi req.body'den Bir Document Oluşturalım

```js
req.body
```

## Örnek 19 — Şimdi req.body'den Bir Document Oluşturalım

```js
{
  title: "Dune",
  releaseYear: 2021,
  voteAverage: 8
}
```

## Örnek 20 — Şimdi req.body'den Bir Document Oluşturalım

```js
const movie = new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});
```

## Örnek 21 — Şimdi req.body'den Bir Document Oluşturalım

```js
const { title, releaseYear, voteAverage } = req.body;
```

## Örnek 22 — Şimdi req.body'den Bir Document Oluşturalım

```text
req.body içindeki
title
releaseYear
voteAverage
alanlarını al
↓
aynı isimlerde değişkenler oluştur
```

## Örnek 23 — Şimdi req.body'den Bir Document Oluşturalım

```js
title
releaseYear
voteAverage
```

## Örnek 24 — Şimdi req.body'den Bir Document Oluşturalım

```js
const movie = new Movie({
  title,
  releaseYear,
  voteAverage,
});
```

## Örnek 25 — Şimdi req.body'den Bir Document Oluşturalım

```js
{
  title,
}
```

## Örnek 26 — Şimdi req.body'den Bir Document Oluşturalım

```js
{
  title: title,
}
```

## Örnek 27 — Şimdi req.body'den Bir Document Oluşturalım

```text
req.body
↓
destructuring
↓
title, releaseYear, voteAverage
↓
Movie Model
↓
Mongoose Document
```

## Örnek 28 — Eksik Olan Tek Satır

```js
const { title, releaseYear, voteAverage } = req.body;

const movie = new Movie({
  title,
  releaseYear,
  voteAverage,
});
```

## Örnek 29 — Eksik Olan Tek Satır

```text
Document oluşturmak
≠
Document'ı MongoDB'ye kaydetmek
```

## Örnek 30 — Eksik Olan Tek Satır

```js
await movie.save();
```

## Örnek 31 — Eksik Olan Tek Satır

```text
req.body
↓
new Movie(...)
↓
Mongoose Document
↓
movie.save()
↓
MongoDB
```

## Örnek 32 — Route Neden async Olmalı?

```js
await movie.save();
```

## Örnek 33 — Route Neden async Olmalı?

```js
async
```

## Örnek 34 — Route Neden async Olmalı?

```js
app.post("/movies", async (req, res) => {
});
```

## Örnek 35 — Route Neden async Olmalı?

```text
POST /movies Request'i geldiğinde
↓
asenkron işlemler yapabilecek
bir Route fonksiyonu çalıştır
```

## Örnek 36 — Başarılı Olursa Ne Döndürelim?

```text
Yeni bir kaynak oluşturduk.
```

## Örnek 37 — Başarılı Olursa Ne Döndürelim?

```text
201
↓
HTTP durum kodu

Created
↓
Oluşturuldu
```

## Örnek 38 — Başarılı Olursa Ne Döndürelim?

```text
POST /movies
↓
Dune MongoDB'ye kaydedildi
↓
yeni bir film kaydı oluştu
↓
201 Created
```

## Örnek 39 — Başarılı Olursa Ne Döndürelim?

```js
res.status(201).json({
  message: "Film oluşturuldu.",
  data: movie,
});
```

## Örnek 40 — Başarılı Olursa Ne Döndürelim?

```text
res.status(201)
↓
Response'un HTTP durum kodunu
201 Created olarak ayarla

.json(...)
↓
Response Body'yi JSON olarak gönder
```

## Örnek 41 — Route'u Tamamlayalım

```js
app.post("/movies", async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        message: "Film bilgilerini bir JSON nesnesi olarak gönderin.",
      });
    }

    const { title, releaseYear, voteAverage } = req.body;

    const movie = new Movie({
      title,
      releaseYear,
      voteAverage,
    });

    await movie.save();

    res.status(201).json({
      message: "Film oluşturuldu.",
      data: movie,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Film bilgileri geçerli değil. Başlığı ve sayısal alanları kontrol edin.",
      });
    }

    console.error(error);

    res.status(500).json({
      message: "Film oluşturulamadı.",
    });
  }
});
```

## Örnek 42 — Route'u Tamamlayalım

```text
req.body
↓
destructuring
↓
new Movie(...)
↓
movie.save()
↓
201 Created
```

## Örnek 43 — index.js Dosyamızın İlgili Tam Hâli

```js
import "dotenv/config";
import express from "express";

import { initMongoConnection } from "./src/db/initMongoConnection.js";
import { Movie } from "./src/db/models/movie.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});

app.post("/movies", async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        message: "Film bilgilerini bir JSON nesnesi olarak gönderin.",
      });
    }

    const { title, releaseYear, voteAverage } = req.body;

    const movie = new Movie({
      title,
      releaseYear,
      voteAverage,
    });

    await movie.save();

    res.status(201).json({
      message: "Film oluşturuldu.",
      data: movie,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Film bilgileri geçerli değil. Başlığı ve sayısal alanları kontrol edin.",
      });
    }

    console.error(error);

    res.status(500).json({
      message: "Film oluşturulamadı.",
    });
  }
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
```

## Örnek 44 — index.js Dosyamızın İlgili Tam Hâli

```text
Movie nereden geldi?
↓
import edildi

req.body nereden geldi?
↓
express.json() hazırladı

title, releaseYear ve voteAverage nereden geldi?
↓
req.body destructuring ile ayrıldı

movie nereden geldi?
↓
new Movie(...) oluşturdu

MongoDB'ye ne gönderdi?
↓
movie.save()

Response'u kim gönderdi?
↓
res.status(201).json(...)
```

## Örnek 45 — Aynı Dune Request'ini Tekrar Gönderelim

```bash
npm run dev
```

## Örnek 46 — Aynı Dune Request'ini Tekrar Gönderelim

```http
POST http://localhost:3000/movies
```

## Örnek 47 — Aynı Dune Request'ini Tekrar Gönderelim

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8
}
```

## Örnek 48 — Aynı Dune Request'ini Tekrar Gönderelim

```text
Postman
↓
req.body
↓
Response
```

## Örnek 49 — Aynı Dune Request'ini Tekrar Gönderelim

```text
Postman
↓
req.body
↓
Movie
↓
Document
↓
save()
↓
MongoDB
↓
Response
```

## Örnek 50 — Postman'de Ne Görmeliyiz?

```json
{
  "message": "Film oluşturuldu.",
  "data": {
    "title": "Dune",
    "releaseYear": 2021,
    "voteAverage": 8,
    "_id": "..."
  }
}
```

## Örnek 51 — Postman'de Ne Görmeliyiz?

```text
201 Created

ve

kaydedilen Dune verisi
```

## Örnek 52 — Şimdi Atlas'a Bakalım

```text
movieApp
↓
movies
```

## Örnek 53 — Şimdi Atlas'a Bakalım

```text
movies
│
├── Interstellar
└── Dune
```

## Örnek 54 — Şimdi Atlas'a Bakalım

```text
İlk Dune denemesi
↓
Response geldi
↓
MongoDB kaydı yok

İkinci Dune denemesi
↓
Movie oluşturuldu
↓
save() çalıştı
↓
MongoDB kaydı var
```

## Örnek 55 — Send'e Bastığımız Anda Gerçekte Ne Oldu?

```text
POST /movies
```

## Örnek 56 — Send'e Bastığımız Anda Gerçekte Ne Oldu?

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8
}
```

## Örnek 57 — Send'e Bastığımız Anda Gerçekte Ne Oldu?

```js
app.use(express.json());
```

## Örnek 58 — Send'e Bastığımız Anda Gerçekte Ne Oldu?

```js
req.body
```

## Örnek 59 — Send'e Bastığımız Anda Gerçekte Ne Oldu?

```js
new Movie(...)
```

## Örnek 60 — Send'e Bastığımız Anda Gerçekte Ne Oldu?

```js
await movie.save();
```

## Örnek 61 — Send'e Bastığımız Anda Gerçekte Ne Oldu?

```js
res.status(201).json(...)
```

## Örnek 62 — Send'e Bastığımız Anda Gerçekte Ne Oldu?

```text
Postman
↓
POST /movies
↓
JSON Body
↓
express.json()
↓
req.body
↓
Movie Model
↓
Mongoose Document
↓
save()
↓
MongoDB
↓
201 Created
↓
Postman
```

## Örnek 63 — Aynı Route ile Farklı Filmler Ekleme

```text
"Dune"
```

## Örnek 64 — Aynı Route ile Farklı Filmler Ekleme

```text
Request'ten hangi film gelirse
↓
onu Document'a dönüştür
↓
MongoDB'ye kaydet
```

## Örnek 65 — Aynı Route ile Farklı Filmler Ekleme

```text
film oluşturma davranışını
```

## Örnek 66 — Bölüm Özeti

```text
Dune yoktu.
```

## Örnek 67 — Bölüm Özeti

```text
req.body
↓
Response
```

## Örnek 68 — Bölüm Özeti

```js
import { Movie } from "./src/db/models/movie.js";
```

## Örnek 69 — Bölüm Özeti

```js
const { title, releaseYear, voteAverage } = req.body;
```

## Örnek 70 — Bölüm Özeti

```js
const movie = new Movie({
  title,
  releaseYear,
  voteAverage,
});
```

## Örnek 71 — Bölüm Özeti

```js
await movie.save();
```

## Örnek 72 — Bölüm Özeti

```js
res.status(201).json({
  message: "Film oluşturuldu.",
  data: movie,
});
```

## Örnek 73 — Bölüm Özeti

```text
POST /movies
↓
req.body
↓
Movie
↓
Document
↓
save()
↓
MongoDB
↓
201 Created
```
