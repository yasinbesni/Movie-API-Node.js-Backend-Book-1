# Bölüm 36 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Bir Hata Yaptık: Dune İki Kez Eklendi

```http
POST /movies
```

## Örnek 2 — Bir Hata Yaptık: Dune İki Kez Eklendi

```http
GET /movies
```

## Örnek 3 — Bir Hata Yaptık: Dune İki Kez Eklendi

```http
GET /movies/:movieId
```

## Örnek 4 — Bir Hata Yaptık: Dune İki Kez Eklendi

```http
PATCH /movies/:movieId
```

## Örnek 5 — Bir Hata Yaptık: Dune İki Kez Eklendi

```http
POST /movies
```

## Örnek 6 — Bir Hata Yaptık: Dune İki Kez Eklendi

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 7 — Bir Hata Yaptık: Dune İki Kez Eklendi

```text
Interstellar

Dune
_id: 111...

Dune
_id: 222...
```

## Örnek 8 — "Dune'ı Sil" Demek Yeterli mi?

```text
Dune
```

## Örnek 9 — "Dune'ı Sil" Demek Yeterli mi?

```text
68ac1234abcd5678ef901234
```

## Örnek 10 — "Dune'ı Sil" Demek Yeterli mi?

```http
DELETE /movies/68ac1234abcd5678ef901234
```

## Örnek 11 — "Dune'ı Sil" Demek Yeterli mi?

```text
DELETE
↓
ne yapmak istiyoruz?
↓
silmek

/movies/68ac1234abcd5678ef901234
↓
hangi kaydı?
↓
bu _id değerine sahip filmi
```

## Örnek 12 — "Dune'ı Sil" Demek Yeterli mi?

```text
HTTP yöntemi + URL
```

## Örnek 13 — Route Şablonumuz Zaten Tanıdık

```http
/movies/:movieId
```

## Örnek 14 — Route Şablonumuz Zaten Tanıdık

```js
app.delete("/movies/:movieId", async (req, res) => {
});
```

## Örnek 15 — Route Şablonumuz Zaten Tanıdık

```text
:movieId
```

## Örnek 16 — Route Şablonumuz Zaten Tanıdık

```http
DELETE /movies/68ac1234abcd5678ef901234
```

## Örnek 17 — Route Şablonumuz Zaten Tanıdık

```js
req.params.movieId
```

## Örnek 18 — Hangi Dosyada Çalışıyoruz?

```http
DELETE /movies/:movieId
```

## Örnek 19 — Önce movieId'yi Alalım

```js
const { movieId } = req.params;
```

## Örnek 20 — Önce movieId'yi Alalım

```http
DELETE /movies/68ac1234abcd5678ef901234
```

## Örnek 21 — Önce movieId'yi Alalım

```js
movieId
```

## Örnek 22 — Önce movieId'yi Alalım

```text
68ac1234abcd5678ef901234
```

## Örnek 23 — Önce movieId'yi Alalım

```text
URL
↓
:movieId
↓
req.params
↓
movieId
```

## Örnek 24 — Gönderilen `_id` Değerinin Biçimini Kontrol Edelim

```js
mongoose.isObjectIdOrHexString(movieId)
```

## Örnek 25 — Gönderilen `_id` Değerinin Biçimini Kontrol Edelim

```js
if (!mongoose.isObjectIdOrHexString(movieId)) {
  return res.status(400).json({
    message: "Geçersiz film kimliği.",
  });
}
```

## Örnek 26 — Gönderilen `_id` Değerinin Biçimini Kontrol Edelim

```http
DELETE /movies/abc
```

## Örnek 27 — Gönderilen `_id` Değerinin Biçimini Kontrol Edelim

```text
abc
↓
beklenen ObjectId biçiminde değil
↓
400 Bad Request
```

## Örnek 28 — Mongoose'a "Bu Filmi Sil" Nasıl Deriz?

```js
Movie.findById(movieId)
```

## Örnek 29 — Mongoose'a "Bu Filmi Sil" Nasıl Deriz?

```js
movie.save()
```

## Örnek 30 — Mongoose'a "Bu Filmi Sil" Nasıl Deriz?

```js
findByIdAndDelete()
```

## Örnek 31 — Mongoose'a "Bu Filmi Sil" Nasıl Deriz?

```text
find
↓
bul

ById
↓
_id değerine göre

AndDelete
↓
ve sil
```

## Örnek 32 — Mongoose'a "Bu Filmi Sil" Nasıl Deriz?

```js
Movie.findByIdAndDelete(movieId)
```

## Örnek 33 — findByIdAndDelete() Aslında Neyi Arıyor?

```js
Movie.findByIdAndDelete(movieId)
```

## Örnek 34 — findByIdAndDelete() Aslında Neyi Arıyor?

```js
Movie.findOneAndDelete({
  _id: movieId,
});
```

## Örnek 35 — findByIdAndDelete() Aslında Neyi Arıyor?

```text
_id = movieId
```

## Örnek 36 — Silinen Belgenin İşlem Sonucu Olarak Dönmesi

```js
const deletedMovie = await Movie.findByIdAndDelete(movieId);
```

## Örnek 37 — Silinen Belgenin İşlem Sonucu Olarak Dönmesi

```text
deletedMovie
```

## Örnek 38 — Silinen Belgenin İşlem Sonucu Olarak Dönmesi

```json
{
  "_id": "68ac1234abcd5678ef901234",
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 39 — Silinen Belgenin İşlem Sonucu Olarak Dönmesi

```text
deletedMovie değişkeninde Dune'ı görebiliyoruz
```

## Örnek 40 — Silinen Belgenin İşlem Sonucu Olarak Dönmesi

```text
Dune MongoDB'de hâlâ duruyor
```

## Örnek 41 — Silinen Belgenin İşlem Sonucu Olarak Dönmesi

```text
Node.js tarafı
↓
deletedMovie değişkeninde
silinen film bilgisi hâlâ elimizde

MongoDB tarafı
↓
o _id değerine sahip document
artık yok
```

## Örnek 42 — Ya Böyle Bir Film Zaten Yoksa?

```js
const deletedMovie = await Movie.findByIdAndDelete(movieId);
```

## Örnek 43 — Ya Böyle Bir Film Zaten Yoksa?

```js
null
```

## Örnek 44 — Ya Böyle Bir Film Zaten Yoksa?

```text
deletedMovie
↓
null
```

## Örnek 45 — Ya Böyle Bir Film Zaten Yoksa?

```text
Film silindi.
```

## Örnek 46 — Ya Böyle Bir Film Zaten Yoksa?

```js
if (deletedMovie === null) {
  return res.status(404).json({
    message: "Film bulunamadı.",
  });
}
```

## Örnek 47 — Ya Böyle Bir Film Zaten Yoksa?

```text
movieId biçimi doğru
↓
MongoDB'de ara
↓
eşleşen film yok
↓
404 Not Found
```

## Örnek 48 — Başarılı Silmede Hangi Status Code'u Kullanacağız?

```json
{
  "message": "Film silindi.",
  "data": {
    "title": "Dune"
  }
}
```

## Örnek 49 — Başarılı Silmede Hangi Status Code'u Kullanacağız?

```text
200 OK
```

## Örnek 50 — Başarılı Silmede Hangi Status Code'u Kullanacağız?

```js
res.status(200).json({
  message: "Film silindi.",
  data: deletedMovie,
});
```

## Örnek 51 — Başarılı Silmede Hangi Status Code'u Kullanacağız?

```text
silme işlemi başarılı
↓
200 OK
↓
silinen kaydın bilgisini JSON olarak gönder
```

## Örnek 52 — Gövdesiz Başarılı Yanıt: 204 No Content

```text
204 No Content
```

## Örnek 53 — Gövdesiz Başarılı Yanıt: 204 No Content

```js
res.status(204).send();
```

## Örnek 54 — Gövdesiz Başarılı Yanıt: 204 No Content

```text
204 No Content
↓
Response Body yok
```

## Örnek 55 — Gövdesiz Başarılı Yanıt: 204 No Content

```text
200 OK
```

## Örnek 56 — Gövdesiz Başarılı Yanıt: 204 No Content

```text
200 OK
↓
başarılı + Response Body var

204 No Content
↓
başarılı + Response Body yok
```

## Örnek 57 — DELETE Route'unu Tamamlayalım

```js
app.delete("/movies/:movieId", async (req, res) => {
  try {
    const { movieId } = req.params;

    if (!mongoose.isObjectIdOrHexString(movieId)) {
      return res.status(400).json({
        message: "Geçersiz film kimliği.",
      });
    }

    const deletedMovie = await Movie.findByIdAndDelete(movieId);

    if (deletedMovie === null) {
      return res.status(404).json({
        message: "Film bulunamadı.",
      });
    }

    res.status(200).json({
      message: "Film silindi.",
      data: deletedMovie,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Film silinemedi.",
    });
  }
});
```

## Örnek 58 — DELETE Route'unu Tamamlayalım

```js
const deletedMovie = await Movie.findByIdAndDelete(movieId);
```

## Örnek 59 — Silme İsteğinin Akışı

```http
DELETE /movies/DUNE_ID
```

## Örnek 60 — Silme İsteğinin Akışı

```js
const { movieId } = req.params;
```

## Örnek 61 — Silme İsteğinin Akışı

```text
uygun değil
↓
400 Bad Request
```

## Örnek 62 — Silme İsteğinin Akışı

```js
const deletedMovie = await Movie.findByIdAndDelete(movieId);
```

## Örnek 63 — Silme İsteğinin Akışı

```text
404 Not Found
```

## Örnek 64 — Silme İsteğinin Akışı

```text
200 OK
```

## Örnek 65 — Silme İsteğinin Akışı

```text
DELETE /movies/DUNE_ID
↓
req.params.movieId
↓
ObjectId kontrolü
↓
Movie.findByIdAndDelete(movieId)
↓
film yoksa 404
↓
film silindiyse 200
↓
silinen film Response'ta
```

## Örnek 66 — Deneme Kaydını Oluşturup Silelim

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 67 — Response'ta Ne Görmeliyiz?

```text
200 OK
```

## Örnek 68 — Response'ta Ne Görmeliyiz?

```json
{
  "message": "Film silindi.",
  "data": {
    "_id": "SILINECEK_DUNE_ID_DEGERI",
    "title": "Dune",
    "releaseYear": 2021,
    "voteAverage": 8.3
  }
}
```

## Örnek 69 — Response'ta Ne Görmeliyiz?

```text
Response'ta silinen film var
≠
MongoDB'de film hâlâ var
```

## Örnek 70 — Gerçekten Silindi mi?

```http
GET http://localhost:3000/movies/SILINECEK_DUNE_ID_DEGERI
```

## Örnek 71 — Gerçekten Silindi mi?

```text
404 Not Found
```

## Örnek 72 — Gerçekten Silindi mi?

```json
{
  "message": "Film bulunamadı."
}
```

## Örnek 73 — Gerçekten Silindi mi?

```http
GET http://localhost:3000/movies
```

## Örnek 74 — Aynı Filmi İkinci Kez Silmeye Çalışırsak?

```http
DELETE /movies/SILINMIS_DUNE_ID_DEGERI
```

## Örnek 75 — Aynı Filmi İkinci Kez Silmeye Çalışırsak?

```js
Movie.findByIdAndDelete(movieId)
```

## Örnek 76 — Aynı Filmi İkinci Kez Silmeye Çalışırsak?

```js
null
```

## Örnek 77 — Aynı Filmi İkinci Kez Silmeye Çalışırsak?

```text
404 Not Found
```

## Örnek 78 — Neden title ile Silmedik?

```text
Dune
_id: 111...

Dune
_id: 222...
```

## Örnek 79 — Neden title ile Silmedik?

```text
title = Dune
```

## Örnek 80 — Neden title ile Silmedik?

```text
_id
```

## Örnek 81 — Neden title ile Silmedik?

```text
tek filmi getirdik
↓
GET /movies/:movieId

filmi güncelledik
↓
PATCH /movies/:movieId

filmi sildik
↓
DELETE /movies/:movieId
```

## Örnek 82 — Neden title ile Silmedik?

```text
hangi document?
```

## Örnek 83 — Neden title ile Silmedik?

```text
o document üzerinde ne yapacağız?
```

## Örnek 84 — Mongoose'ta Silme İçin Tek Bir Metot Yok

```js
Movie.findByIdAndDelete(movieId)
```

## Örnek 85 — Mongoose'ta Silme İçin Tek Bir Metot Yok

```js
deleteOne(filter)
deleteMany(filter)
findByIdAndDelete(id)
findOneAndDelete(filter)
```

## Örnek 86 — Mongoose'ta Silme İçin Tek Bir Metot Yok

```js
remove()
findByIdAndRemove()
findOneAndRemove()
```

## Örnek 87 — `deleteOne(filter)`

```js
const result = await Movie.deleteOne({
  _id: movieId,
});
```

## Örnek 88 — `deleteOne(filter)`

```js
{
  acknowledged: true,
  deletedCount: 1
}
```

## Örnek 89 — `deleteOne(filter)`

```js
acknowledged: true
```

## Örnek 90 — `deleteOne(filter)`

```text
mutlaka bir document silindi
```

## Örnek 91 — `deleteOne(filter)`

```js
{
  acknowledged: true,
  deletedCount: 0
}
```

## Örnek 92 — `deleteOne(filter)`

```js
deletedCount
```

## Örnek 93 — `deleteOne(filter)`

```text
deletedCount: 1
↓
bir document silindi

deletedCount: 0
↓
hiçbir document silinmedi
```

## Örnek 94 — `deleteOne(filter)`

```js
const result = await Movie.deleteOne({
  _id: movieId,
});

if (result.deletedCount === 0) {
  return res.status(404).json({
    message: "Film bulunamadı.",
  });
}
```

## Örnek 95 — `deleteMany(filter)`

```js
const result = await Movie.deleteMany({
  releaseYear: 2021,
});
```

## Örnek 96 — `deleteMany(filter)`

```js
{
  acknowledged: true,
  deletedCount: 4
}
```

## Örnek 97 — `deleteMany(filter)`

```text
deletedCount: 4
```

## Örnek 98 — `deleteMany(filter)`

```text
deleteOne(filter)
↓
eşleşen bir document'ı sil

deleteMany(filter)
↓
eşleşen bütün document'ları sil
```

## Örnek 99 — `deleteMany(filter)`

```js
Movie.deleteMany({});
```

## Örnek 100 — `findByIdAndDelete(id)`

```js
const deletedMovie =
  await Movie.findByIdAndDelete(movieId);
```

## Örnek 101 — `findByIdAndDelete(id)`

```text
_id ile document'ı bul
↓
sil
↓
silinen Document'ı döndür
```

## Örnek 102 — `findByIdAndDelete(id)`

```js
deletedMovie === null
```

## Örnek 103 — `findByIdAndDelete(id)`

```js
Movie.findOneAndDelete({
  _id: movieId,
});
```

## Örnek 104 — `findOneAndDelete(filter)`

```js
Movie.findOneAndDelete(filter)
```

## Örnek 105 — `findOneAndDelete(filter)`

```js
const deletedMovie = await Movie.findOneAndDelete({
  title: "Dune",
  releaseYear: 2021,
});
```

## Örnek 106 — `findOneAndDelete(filter)`

```text
findByIdAndDelete(id)
↓
özellikle _id ile tek document

findOneAndDelete(filter)
↓
istediğimiz filtreyle tek document
```

## Örnek 107 — Eski Kodlardaki remove() Kullanımı

```js
await Movie.remove({
  title: "Dune",
});
```

## Örnek 108 — Eski Kodlardaki remove() Kullanımı

```js
deleteOne()
deleteMany()
```

## Örnek 109 — Eski Kodlardaki remove() Kullanımı

```text
eski:
remove(filter)

çoğu çoklu silme senaryosunda güncel:
deleteMany(filter)
```

## Örnek 110 — Eski Kodlardaki remove() Kullanımı

```js
deleteOne(filter)
```

## Örnek 111 — Eski Kodlardaki remove() Kullanımı

```js
remove()
```

## Örnek 112 — Eski findByIdAndRemove() Adının Karşılığı

```js
Movie.findByIdAndRemove(movieId)
```

## Örnek 113 — Eski findByIdAndRemove() Adının Karşılığı

```js
Movie.findByIdAndDelete(movieId)
```

## Örnek 114 — Eski findByIdAndRemove() Adının Karşılığı

```text
findByIdAndRemove()
↓
eski isim

findByIdAndDelete()
↓
güncel isim
```

## Örnek 115 — Eski findByIdAndRemove() Adının Karşılığı

```js
Movie.findByIdAndDelete(movieId)
```

## Örnek 116 — Eski findByIdAndRemove() Adının Karşılığı

```js
findOneAndRemove()
```

## Örnek 117 — Eski findByIdAndRemove() Adının Karşılığı

```js
findOneAndDelete()
```

## Örnek 118 — Eski ve Güncel İsimleri Birlikte Hatırlayalım

```text
ESKİ
remove()
↓
GÜNCEL
deleteOne() / deleteMany()

ESKİ
findByIdAndRemove()
↓
GÜNCEL
findByIdAndDelete()

ESKİ
findOneAndRemove()
↓
GÜNCEL
findOneAndDelete()
```

## Örnek 119 — index.js Dosyasının Güncel Hâli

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

app.delete("/movies/:movieId", async (req, res) => {
  try {
    const { movieId } = req.params;

    if (!mongoose.isObjectIdOrHexString(movieId)) {
      return res.status(400).json({
        message: "Geçersiz film kimliği.",
      });
    }

    const deletedMovie = await Movie.findByIdAndDelete(movieId);

    if (deletedMovie === null) {
      return res.status(404).json({
        message: "Film bulunamadı.",
      });
    }

    res.status(200).json({
      message: "Film silindi.",
      data: deletedMovie,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Film silinemedi.",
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

## Örnek 120 — index.js Dosyasının Güncel Hâli

```text
POST
↓
Create

GET
↓
Read

PATCH
↓
Update

DELETE
↓
Delete
```

## Örnek 121 — index.js Dosyasının Güncel Hâli

```text
CRUD
```

## Örnek 122 — CRUD Artık Bir Kısaltma Değil

```text
C
↓
Create
↓
POST /movies

R
↓
Read
↓
GET /movies
GET /movies/:movieId

U
↓
Update
↓
PATCH /movies/:movieId

D
↓
Delete
↓
DELETE /movies/:movieId
```

## Örnek 123 — CRUD Artık Bir Kısaltma Değil

```text
Movie API
│
├── film oluştur
├── filmleri oku
├── tek filmi oku
├── filmi güncelle
└── filmi sil
```

## Örnek 124 — 🧠 Akılda Kalsın

```http
DELETE /movies/:movieId
```

## Örnek 125 — 🧠 Akılda Kalsın

```text
DELETE
↓
NE yapacağız?
↓
sileceğiz

movieId
↓
HANGİ document?
```

## Örnek 126 — 🧠 Akılda Kalsın

```js
const deletedMovie =
  await Movie.findByIdAndDelete(movieId);
```

## Örnek 127 — 🧠 Akılda Kalsın

```text
_id için gönderilen değer ObjectId biçimine uymuyor
↓
400 Bad Request

_id biçimi geçerli
ama film yok
↓
404 Not Found

film bulundu ve silindi
↓
200 OK
```

## Örnek 128 — 🧠 Akılda Kalsın

```text
MongoDB'de hâlâ bulunduğu
```

## Örnek 129 — Bölüm Özeti

```text
_id
```

## Örnek 130 — Bölüm Özeti

```js
app.delete("/movies/:movieId", ...)
```

## Örnek 131 — Bölüm Özeti

```js
const { movieId } = req.params;
```

## Örnek 132 — Bölüm Özeti

```js
const deletedMovie =
  await Movie.findByIdAndDelete(movieId);
```

## Örnek 133 — Bölüm Özeti

```text
404 Not Found
```

## Örnek 134 — Bölüm Özeti

```text
200 OK
```

## Örnek 135 — Bölüm Özeti

```text
Create
Read
Update
Delete
↓
CRUD
```
