# Bölüm 35 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Mevcut Bir Filmin Puanını Güncellemek

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8
}
```

## Örnek 2 — Kısmi Güncelleme İçin PATCH

```http
PATCH /movies/:movieId
```

## Örnek 3 — Kısmi Güncelleme İçin PATCH

```json
{
  "voteAverage": 8.3
}
```

## Örnek 4 — URL Bir Şeyi, Body Başka Bir Şeyi Söylüyor

```text
1. Hangi film değişecek?

2. Filmde ne değişecek?
```

## Örnek 5 — URL Bir Şeyi, Body Başka Bir Şeyi Söylüyor

```text
/movies/SIZIN_DUNE_ID_DEGERINIZ
```

## Örnek 6 — URL Bir Şeyi, Body Başka Bir Şeyi Söylüyor

```json
{
  "voteAverage": 8.3
}
```

## Örnek 7 — URL Bir Şeyi, Body Başka Bir Şeyi Söylüyor

```text
URL
↓
hangi film?

Request Body
↓
hangi alan değişecek?
```

## Örnek 8 — Hangi Dosyada Çalışıyoruz?

```text
index.js
```

## Örnek 9 — Hangi Dosyada Çalışıyoruz?

```text
GET /movies
GET /movies/:movieId
POST /movies
```

## Örnek 10 — Hangi Dosyada Çalışıyoruz?

```js
import mongoose from "mongoose";
```

## Örnek 11 — Hangi Dosyada Çalışıyoruz?

```js
import { Movie } from "./src/db/models/movie.js";
```

## Örnek 12 — Hangi Dosyada Çalışıyoruz?

```http
PATCH /movies/:movieId
```

## Örnek 13 — Önce Route'un İskeletini Kuralım

```js
app.patch("/movies/:movieId", async (req, res) => {
});
```

## Örnek 14 — Önce Route'un İskeletini Kuralım

```text
req.params
↓
hangi film?

req.body
↓
hangi değişiklik?
```

## Örnek 15 — Önce Route'un İskeletini Kuralım

```text
req.params
↓
{
  movieId: "DUNE_ID"
}

req.body
↓
{
  voteAverage: 8.3
}
```

## Örnek 16 — Önce Hangi Filmi Güncelleyeceğimizi Bulalım

```js
const { movieId } = req.params;
```

## Örnek 17 — Önce Hangi Filmi Güncelleyeceğimizi Bulalım

```js
if (!mongoose.isObjectIdOrHexString(movieId)) {
  return res.status(400).json({
    message: "Geçersiz film kimliği.",
  });
}
```

## Örnek 18 — Önce Hangi Filmi Güncelleyeceğimizi Bulalım

```text
movieId biçimi yanlış
↓
400 Bad Request
```

## Örnek 19 — Dune'ı Bulalım

```js
const movie = await Movie.findById(movieId);
```

## Örnek 20 — Dune'ı Bulalım

```js
movie === null
```

## Örnek 21 — Dune'ı Bulalım

```js
if (movie === null) {
  return res.status(404).json({
    message: "Film bulunamadı.",
  });
}
```

## Örnek 22 — Dune'ı Bulalım

```text
ObjectId biçimine uygun _id değeri
↓
ama film yok
↓
404 Not Found
```

## Örnek 23 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```js
const movie = await Movie.findById(movieId);
```

## Örnek 24 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```js
movie.voteAverage
```

## Örnek 25 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```text
8
```

## Örnek 26 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```js
movie.voteAverage = 8.3;
```

## Örnek 27 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```text
movie.voteAverage
↓
8.3
```

## Örnek 28 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```text
voteAverage
↓
8
```

## Örnek 29 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```text
Bu değişikliği kaydet.
```

## Örnek 30 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```text
Node.js uygulamasındaki Mongoose Document
voteAverage: 8.3

MongoDB'deki kayıt
voteAverage: 8
```

## Örnek 31 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```js
movie.voteAverage = 8.3;
```

## Örnek 32 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```js
await movie.save();
```

## Örnek 33 — Bellekteki Document ile Kayıtlı Verinin Ayrılması

```text
Dune'ı bul
↓
movie.voteAverage = 8.3
↓
Document değişti
↓
movie.save()
↓
MongoDB'deki kayıt da güncellendi
```

## Örnek 34 — Mevcut Document Üzerinde save() Kullanmak

```js
await movie.save();
```

## Örnek 35 — Mevcut Document Üzerinde save() Kullanmak

```js
movie.voteAverage = 8.3;

await movie.save();
```

## Örnek 36 — Mevcut Document Üzerinde save() Kullanmak

```text
Dune bulundu
↓
movie.voteAverage değişti
↓
Document değişikliği taşıyor
↓
movie.save()
↓
MongoDB güncellendi
```

## Örnek 37 — Yeni Puanı Request Body’den Almak

```js
movie.voteAverage = 8.3;
```

## Örnek 38 — Yeni Puanı Request Body’den Almak

```json
{
  "voteAverage": 8.3
}
```

## Örnek 39 — Yeni Puanı Request Body’den Almak

```js
req.body.voteAverage
```

## Örnek 40 — Gönderilmeyen Alanların Değerlerini Korumak

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8
}
```

## Örnek 41 — Gönderilmeyen Alanların Değerlerini Korumak

```json
{
  "voteAverage": 8.3
}
```

## Örnek 42 — Gönderilmeyen Alanların Değerlerini Korumak

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 43 — Gönderilmeyen Alanların Değerlerini Korumak

```text
title
↓
dokunma

releaseYear
↓
dokunma

voteAverage
↓
güncelle
```

## Örnek 44 — Alanları Okumadan Önce `req.body` Değerini Kontrol Edelim

```js
if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
  return res.status(400).json({
    message: "Film bilgilerini bir JSON nesnesi olarak gönderin.",
  });
}
```

## Örnek 45 — Body'deki Alanları Alalım

```js
const {
  title,
  releaseYear,
  voteAverage,
} = req.body;
```

## Örnek 46 — Body'deki Alanları Alalım

```text
title
↓
undefined

releaseYear
↓
undefined

voteAverage
↓
8.3
```

## Örnek 47 — Neden `if (voteAverage)` Yazmıyoruz?

```js
if (voteAverage) {
  movie.voteAverage = voteAverage;
}
```

## Örnek 48 — Neden `if (voteAverage)` Yazmıyoruz?

```text
0
```

## Örnek 49 — Neden `if (voteAverage)` Yazmıyoruz?

```json
{
  "voteAverage": 0
}
```

## Örnek 50 — Neden `if (voteAverage)` Yazmıyoruz?

```js
if (voteAverage !== undefined) {
  movie.voteAverage = voteAverage;
}
```

## Örnek 51 — Yalnızca Gönderilen Alanları Değiştirelim

```js
if (title !== undefined) {
  movie.title = title;
}

if (releaseYear !== undefined) {
  movie.releaseYear = releaseYear;
}

if (voteAverage !== undefined) {
  movie.voteAverage = voteAverage;
}
```

## Örnek 52 — Yalnızca Gönderilen Alanları Değiştirelim

```json
{
  "voteAverage": 8.3
}
```

## Örnek 53 — Hiç Güncellenecek Alan Gönderilmezse?

```json
{}
```

## Örnek 54 — Hiç Güncellenecek Alan Gönderilmezse?

```js
const hasUpdate =
  title !== undefined ||
  releaseYear !== undefined ||
  voteAverage !== undefined;

if (!hasUpdate) {
  return res.status(400).json({
    message: "Güncellenecek film bilgisi gönderilmedi.",
  });
}
```

## Örnek 55 — Hiç Güncellenecek Alan Gönderilmezse?

```text
Body'de desteklediğimiz hiçbir alan yok
↓
400 Bad Request
```

## Örnek 56 — Değişiklikleri MongoDB'ye Kaydedelim

```js
await movie.save();
```

## Örnek 57 — Değişiklikleri MongoDB'ye Kaydedelim

```text
Document'ı değiştir
↓
save()
↓
MongoDB'ye yaz
```

## Örnek 58 — Başarılı Güncellemede Hangi Status Code?

```text
201 Created
```

## Örnek 59 — Başarılı Güncellemede Hangi Status Code?

```text
200 OK
```

## Örnek 60 — Başarılı Güncellemede Hangi Status Code?

```js
res.status(200).json({
  message: "Film güncellendi.",
  data: movie,
});
```

## Örnek 61 — PATCH Route'unu Tamamlayalım

```js
app.patch("/movies/:movieId", async (req, res) => {
  try {
    const { movieId } = req.params;

    if (!mongoose.isObjectIdOrHexString(movieId)) {
      return res.status(400).json({
        message: "Geçersiz film kimliği.",
      });
    }

    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        message: "Film bilgilerini bir JSON nesnesi olarak gönderin.",
      });
    }

    const movie = await Movie.findById(movieId);

    if (movie === null) {
      return res.status(404).json({
        message: "Film bulunamadı.",
      });
    }

    const {
      title,
      releaseYear,
      voteAverage,
    } = req.body;

    const hasUpdate =
      title !== undefined ||
      releaseYear !== undefined ||
      voteAverage !== undefined;

    if (!hasUpdate) {
      return res.status(400).json({
        message: "Güncellenecek film bilgisi gönderilmedi.",
      });
    }

    if (title !== undefined) {
      movie.title = title;
    }

    if (releaseYear !== undefined) {
      movie.releaseYear = releaseYear;
    }

    if (voteAverage !== undefined) {
      movie.voteAverage = voteAverage;
    }

    await movie.save();

    res.status(200).json({
      message: "Film güncellendi.",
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
      message: "Film güncellenemedi.",
    });
  }
});
```

## Örnek 62 — PATCH Route'unu Tamamlayalım

```text
hangi film?
↓
movieId

hangi alanlar değişecek?
↓
req.body

film bulundu
↓
yalnızca gönderilen alanları değiştir
↓
save()
```

## Örnek 63 — Şimdi Postman'de Deneyelim

```bash
npm run dev
```

## Örnek 64 — Şimdi Postman'de Deneyelim

```http
GET http://localhost:3000/movies
```

## Örnek 65 — Şimdi Postman'de Deneyelim

```text
PATCH
```

## Örnek 66 — Şimdi Postman'de Deneyelim

```text
http://localhost:3000/movies/SIZIN_DUNE_ID_DEGERINIZ
```

## Örnek 67 — Şimdi Postman'de Deneyelim

```json
{
  "voteAverage": 8.3
}
```

## Örnek 68 — Response'ta Ne Görmeliyiz?

```text
200 OK
```

## Örnek 69 — Response'ta Ne Görmeliyiz?

```json
{
  "message": "Film güncellendi.",
  "data": {
    "_id": "SIZIN_DUNE_ID_DEGERINIZ",
    "title": "Dune",
    "releaseYear": 2021,
    "voteAverage": 8.3
  }
}
```

## Örnek 70 — Response'ta Ne Görmeliyiz?

```json
{
  "voteAverage": 8.3
}
```

## Örnek 71 — Gerçekten MongoDB'de Değişti mi?

```http
GET http://localhost:3000/movies/SIZIN_DUNE_ID_DEGERINIZ
```

## Örnek 72 — Aynı Route ile Başlığı da Değiştirebilir miyiz?

```json
{
  "title": "Dune: Çöl Gezegeni"
}
```

## Örnek 73 — Aynı Route ile Başlığı da Değiştirebilir miyiz?

```json
{
  "title": "Dune: Çöl Gezegeni",
  "voteAverage": 8.3
}
```

## Örnek 74 — Aynı Route ile Başlığı da Değiştirebilir miyiz?

```text
title
↓
değişir

voteAverage
↓
değişir

releaseYear
↓
aynı kalır
```

## Örnek 75 — Neden req.body'yi Olduğu Gibi Document'a Vermedik?

```text
title
releaseYear
voteAverage
```

## Örnek 76 — index.js Dosyasının Güncel Hâli

```js
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

import { initMongoConnection } from "./src/db/initMongoConnection.js";
import { Movie } from "./src/db/models/movie.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});

app.get("/movies", async (req, res) => {
  try {
    const movies = await Movie.find({});

    res.status(200).json({
      message: "Filmler getirildi.",
      data: movies,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Filmler getirilemedi.",
    });
  }
});

app.get("/movies/:movieId", async (req, res) => {
  try {
    const { movieId } = req.params;

    if (!mongoose.isObjectIdOrHexString(movieId)) {
      return res.status(400).json({
        message: "Geçersiz film kimliği.",
      });
    }

    const movie = await Movie.findById(movieId);

    if (movie === null) {
      return res.status(404).json({
        message: "Film bulunamadı.",
      });
    }

    res.status(200).json({
      message: "Film getirildi.",
      data: movie,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Film getirilemedi.",
    });
  }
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

app.patch("/movies/:movieId", async (req, res) => {
  try {
    const { movieId } = req.params;

    if (!mongoose.isObjectIdOrHexString(movieId)) {
      return res.status(400).json({
        message: "Geçersiz film kimliği.",
      });
    }

    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        message: "Film bilgilerini bir JSON nesnesi olarak gönderin.",
      });
    }

    const movie = await Movie.findById(movieId);

    if (movie === null) {
      return res.status(404).json({
        message: "Film bulunamadı.",
      });
    }

    const {
      title,
      releaseYear,
      voteAverage,
    } = req.body;

    const hasUpdate =
      title !== undefined ||
      releaseYear !== undefined ||
      voteAverage !== undefined;

    if (!hasUpdate) {
      return res.status(400).json({
        message: "Güncellenecek film bilgisi gönderilmedi.",
      });
    }

    if (title !== undefined) {
      movie.title = title;
    }

    if (releaseYear !== undefined) {
      movie.releaseYear = releaseYear;
    }

    if (voteAverage !== undefined) {
      movie.voteAverage = voteAverage;
    }

    await movie.save();

    res.status(200).json({
      message: "Film güncellendi.",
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
      message: "Film güncellenemedi.",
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

## Örnek 77 — index.js Dosyasının Güncel Hâli

```text
GET /movies
↓
bütün filmleri getir

GET /movies/:movieId
↓
tek filmi getir

POST /movies
↓
yeni film oluştur

PATCH /movies/:movieId
↓
mevcut filmin belirli alanlarını güncelle
```

## Örnek 78 — Bölüm Özeti

```text
8
↓
8.3
```

## Örnek 79 — Bölüm Özeti

```http
PATCH /movies/:movieId
```

## Örnek 80 — Bölüm Özeti

```js
const movie = await Movie.findById(movieId);
```

## Örnek 81 — Bölüm Özeti

```js
await movie.save();
```

## Örnek 82 — Bölüm Özeti

```text
200 OK
```
