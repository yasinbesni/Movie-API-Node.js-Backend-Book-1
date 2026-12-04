# Bölüm 34 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Dune'ın `_id` Değerini Kullanmak

```json
{
  "_id": "...",
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8
}
```

## Örnek 2 — Dune'ın `_id` Değerini Kullanmak

```text
MongoDB bir document'ı
diğerinden nasıl ayırıyor?
```

## Örnek 3 — Dune'ın `_id` Değerini Kullanmak

```text
68ac1234abcd5678ef901234
```

## Örnek 4 — Dune'ın `_id` Değerini Kullanmak

```http
GET /movies/68ac1234abcd5678ef901234
```

## Örnek 5 — Dune'ın `_id` Değerini Kullanmak

```text
/movies
↓
film kaynağıyla çalışıyoruz

68ac1234abcd5678ef901234
↓
hangi filmi istediğimizi söylüyor
```

## Örnek 6 — Farklı `_id` Değerleri İçin Route Şablonu

```js
app.get("/movies/68ac1234abcd5678ef901234", (req, res) => {
});
```

## Örnek 7 — Farklı `_id` Değerleri İçin Route Şablonu

```js
app.get("/movies/baska-bir-id", (req, res) => {
});
```

## Örnek 8 — Farklı `_id` Değerleri İçin Route Şablonu

```text
/movies/
```

## Örnek 9 — Farklı `_id` Değerleri İçin Route Şablonu

```http
GET /movies/:movieId
```

## Örnek 10 — Farklı `_id` Değerleri İçin Route Şablonu

```text
:movieId
```

## Örnek 11 — Farklı `_id` Değerleri İçin Route Şablonu

```text
/movies/:movieId
```

## Örnek 12 — Farklı `_id` Değerleri İçin Route Şablonu

```text
:movieId
```

## Örnek 13 — Farklı `_id` Değerleri İçin Route Şablonu

```text
Route tanımı
↓
/movies/:movieId

Gerçek Request
↓
/movies/68ac1234abcd5678ef901234

Express'in yakaladığı değer
↓
req.params.movieId
↓
"68ac1234abcd5678ef901234"
```

## Örnek 14 — `:movieId` Ne Anlama Geliyor?

```js
app.get("/movies/:movieId", (req, res) => {
});
```

## Örnek 15 — `:movieId` Ne Anlama Geliyor?

```text
:
```

## Örnek 16 — `:movieId` Ne Anlama Geliyor?

```text
/movies/
↓
sabit bölüm

:movieId
↓
bu konumda gelecek değeri
movieId adıyla yakala
```

## Örnek 17 — `:movieId` Ne Anlama Geliyor?

```http
GET /movies/68ac1234abcd5678ef901234
```

## Örnek 18 — `:movieId` Ne Anlama Geliyor?

```text
68ac1234abcd5678ef901234
```

## Örnek 19 — `:movieId` Ne Anlama Geliyor?

```js
req.params
```

## Örnek 20 — `:movieId` Ne Anlama Geliyor?

```js
req.params
```

## Örnek 21 — `:movieId` Ne Anlama Geliyor?

```js
{
  movieId: "68ac1234abcd5678ef901234"
}
```

## Örnek 22 — Yol Parametresini Postman ile Gözlemlemek

```js
app.get("/movies/:movieId", (req, res) => {
  console.log(req.params);

  res.json({
    params: req.params,
  });
});
```

## Örnek 23 — Yol Parametresini Postman ile Gözlemlemek

```text
BURAYA_KENDI_DUNE_ID_DEGERINIZ
```

## Örnek 24 — Yol Parametresini Postman ile Gözlemlemek

```text
GET http://localhost:3000/movies/BURAYA_KENDI_DUNE_ID_DEGERINIZ
```

## Örnek 25 — Yol Parametresini Postman ile Gözlemlemek

```json
{
  "params": {
    "movieId": "BURAYA_KENDI_DUNE_ID_DEGERINIZ"
  }
}
```

## Örnek 26 — Yol Parametresini Postman ile Gözlemlemek

```js
req.params.movieId
```

## Örnek 27 — Yol Parametresini Postman ile Gözlemlemek

```text
GET /movies/GERCEK_ID
↓
:movieId
↓
Express değeri yakalar
↓
req.params.movieId
```

## Örnek 28 — req.params İçinden movieId'yi Alalım

```js
const { title, releaseYear, voteAverage } = req.body;
```

## Örnek 29 — req.params İçinden movieId'yi Alalım

```js
req.body
```

## Örnek 30 — req.params İçinden movieId'yi Alalım

```js
req.params
```

## Örnek 31 — req.params İçinden movieId'yi Alalım

```js
const { movieId } = req.params;
```

## Örnek 32 — req.params İçinden movieId'yi Alalım

```text
req.params içindeki
movieId değerini al
↓
movieId değişkenine koy
```

## Örnek 33 — req.params İçinden movieId'yi Alalım

```js
movieId
```

## Örnek 34 — req.params İçinden movieId'yi Alalım

```http
GET /movies/abc
```

## Örnek 35 — req.params İçinden movieId'yi Alalım

```text
abc
```

## Örnek 36 — req.params İçinden movieId'yi Alalım

```js
req.params.movieId
```

## Örnek 37 — req.params İçinden movieId'yi Alalım

```js
mongoose.isObjectIdOrHexString(movieId)
```

## Örnek 38 — req.params İçinden movieId'yi Alalım

```js
import mongoose from "mongoose";
```

## Örnek 39 — req.params İçinden movieId'yi Alalım

```js
if (!mongoose.isObjectIdOrHexString(movieId)) {
  return res.status(400).json({
    message: "Geçersiz film kimliği.",
  });
}
```

## Örnek 40 — req.params İçinden movieId'yi Alalım

```text
400 Bad Request
```

## Örnek 41 — req.params İçinden movieId'yi Alalım

```text
movieId biçimi geçersiz
↓
400 Bad Request

movieId biçimi geçerli ama film yok
↓
404 Not Found

film bulundu
↓
200 OK
```

## Örnek 42 — Movie Model'e "Bu _id'yi Bul" Nasıl Deriz?

```js
Movie.find({})
```

## Örnek 43 — Movie Model'e "Bu _id'yi Bul" Nasıl Deriz?

```text
_id = movieId
```

## Örnek 44 — Movie Model'e "Bu _id'yi Bul" Nasıl Deriz?

```js
findById()
```

## Örnek 45 — Movie Model'e "Bu _id'yi Bul" Nasıl Deriz?

```text
find
↓
bul

by
↓
ile / göre

Id
↓
_id değeri
```

## Örnek 46 — Movie Model'e "Bu _id'yi Bul" Nasıl Deriz?

```js
Movie.findById(movieId)
```

## Örnek 47 — Movie Model'e "Bu _id'yi Bul" Nasıl Deriz?

```js
Movie.findById(movieId)
```

## Örnek 48 — Movie Model'e "Bu _id'yi Bul" Nasıl Deriz?

```js
Movie.findOne({
  _id: movieId,
});
```

## Örnek 49 — Bütün Filmler Yerine Tek Bir Film

```js
const movie = await Movie.findById(movieId);
```

## Örnek 50 — Bütün Filmler Yerine Tek Bir Film

```js
const movies = await Movie.find({});
```

## Örnek 51 — Bütün Filmler Yerine Tek Bir Film

```text
movies
↓
çoğul
↓
birden fazla film
↓
dizi
```

## Örnek 52 — Bütün Filmler Yerine Tek Bir Film

```text
movie
↓
tekil
↓
tek film
```

## Örnek 53 — Bütün Filmler Yerine Tek Bir Film

```text
Movie.find({})
↓
birden fazla document
↓
movies

Movie.findById(movieId)
↓
tek bir document
↓
movie
```

## Örnek 54 — `_id` Değeriyle Kayıt Sorgulamak

```js
const { movieId } = req.params;

const movie = await Movie.findById(movieId);
```

## Örnek 55 — `_id` Değeriyle Kayıt Sorgulamak

```text
URL içindeki _id
↓
req.params.movieId
↓
movieId
↓
Movie.findById(movieId)
↓
tek film
```

## Örnek 56 — `_id` Değeriyle Kayıt Sorgulamak

```js
res.status(200).json({
  message: "Film getirildi.",
  data: movie,
});
```

## Örnek 57 — `_id` Değeriyle Kayıt Sorgulamak

```text
GET /movies/DUNE_ID
↓
movieId alınır
↓
MongoDB'de aranır
↓
Dune bulunur
↓
200 OK
↓
Dune Response olarak gönderilir
```

## Örnek 58 — Ya Böyle Bir Film Yoksa?

```js
await Movie.findById(movieId);
```

## Örnek 59 — Ya Böyle Bir Film Yoksa?

```text
movie
↓
null
```

## Örnek 60 — Ya Böyle Bir Film Yoksa?

```js
res.status(200).json({
  message: "Film getirildi.",
  data: movie,
});
```

## Örnek 61 — 404 Not Found Burada Ne Anlama Geliyor?

```text
Sayfa bulunamadı.
```

## Örnek 62 — 404 Not Found Burada Ne Anlama Geliyor?

```text
İstenen kaynak bulunamadı.
```

## Örnek 63 — 404 Not Found Burada Ne Anlama Geliyor?

```text
şu _id değerine sahip filmi getir
```

## Örnek 64 — 404 Not Found Burada Ne Anlama Geliyor?

```text
404 Not Found
```

## Örnek 65 — 404 Not Found Burada Ne Anlama Geliyor?

```text
404
↓
HTTP durum kodu

Not Found
↓
istenen kaynak bulunamadı
```

## Örnek 66 — 404 Not Found Burada Ne Anlama Geliyor?

```text
GET /movies/:movieId
↓
movieId ile film arandı
↓
film yok
↓
404 Not Found
```

## Örnek 67 — movie null ise Route'u Burada Bitirelim

```js
if (movie === null) {
  return res.status(404).json({
    message: "Film bulunamadı.",
  });
}
```

## Örnek 68 — movie null ise Route'u Burada Bitirelim

```js
movie === null
```

## Örnek 69 — movie null ise Route'u Burada Bitirelim

```js
return
```

## Örnek 70 — movie null ise Route'u Burada Bitirelim

```text
film yok
↓
404 gönder
↓
Route'u bitir
```

## Örnek 71 — Film Varsa 200, Yoksa 404

```text
movie bulundu
↓
200 OK
↓
filmi gönder
```

## Örnek 72 — Film Varsa 200, Yoksa 404

```text
movie bulunamadı
↓
404 Not Found
↓
"Film bulunamadı."
```

## Örnek 73 — Film Varsa 200, Yoksa 404

```text
Sorgu çalıştı ama film yok.
```

## Örnek 74 — Film Varsa 200, Yoksa 404

```text
Film bulundu.
```

## Örnek 75 — GET /movies/:movieId Route'unu Tamamlayalım

```js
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
```

## Örnek 76 — GET /movies/:movieId Route'unu Tamamlayalım

```text
movieId'yi URL'den al
↓
ObjectId biçimini kontrol et
↓
biçim yanlışsa 400
↓
Movie.findById(movieId)
↓
film yoksa 404
↓
film varsa 200 + film
```

## Örnek 77 — GET /movies/:movieId Route'unu Tamamlayalım

```js
const { movieId } = req.params;

if (!mongoose.isObjectIdOrHexString(movieId)) {
  return res.status(400).json({
    message: "Geçersiz film kimliği.",
  });
}

const movie = await Movie.findById(movieId);
```

## Örnek 78 — GET /movies/:movieId Route'unu Tamamlayalım

```text
movieId
```

## Örnek 79 — index.js Dosyasının Güncel Hâli

```http
GET /movies
```

## Örnek 80 — index.js Dosyasının Güncel Hâli

```http
POST /movies
```

## Örnek 81 — index.js Dosyasının Güncel Hâli

```http
GET /movies/:movieId
```

## Örnek 82 — index.js Dosyasının Güncel Hâli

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

## Örnek 83 — index.js Dosyasının Güncel Hâli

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
```

## Örnek 84 — Dune'ın Gerçek _id Değerini Alalım

```bash
npm run dev
```

## Örnek 85 — Dune'ın Gerçek _id Değerini Alalım

```http
GET http://localhost:3000/movies
```

## Örnek 86 — Dune'ın Gerçek _id Değerini Alalım

```json
{
  "_id": "SIZIN_DUNE_ID_DEGERINIZ",
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8
}
```

## Örnek 87 — Dune'ın Gerçek _id Değerini Alalım

```text
GET http://localhost:3000/movies/SIZIN_DUNE_ID_DEGERINIZ
```

## Örnek 88 — Bu Kez Dizi Değil, Tek Film Gelmeli

```text
200 OK
```

## Örnek 89 — Bu Kez Dizi Değil, Tek Film Gelmeli

```json
{
  "message": "Film getirildi.",
  "data": {
    "_id": "SIZIN_DUNE_ID_DEGERINIZ",
    "title": "Dune",
    "releaseYear": 2021,
    "voteAverage": 8
  }
}
```

## Örnek 90 — Bu Kez Dizi Değil, Tek Film Gelmeli

```js
data
```

## Örnek 91 — Bu Kez Dizi Değil, Tek Film Gelmeli

```json
[
  { "title": "Interstellar" },
  { "title": "Dune" }
]
```

## Örnek 92 — Bu Kez Dizi Değil, Tek Film Gelmeli

```js
data
```

## Örnek 93 — Bu Kez Dizi Değil, Tek Film Gelmeli

```text
GET /movies
↓
data = []

GET /movies/:movieId
↓
data = {}
```

## Örnek 94 — Olmayan Bir Film İstersek Ne Olur?

```js
const movie = await Movie.findById(movieId);
```

## Örnek 95 — Olmayan Bir Film İstersek Ne Olur?

```js
movie === null
```

## Örnek 96 — Olmayan Bir Film İstersek Ne Olur?

```js
if (movie === null) {
  return res.status(404).json({
    message: "Film bulunamadı.",
  });
}
```

## Örnek 97 — Olmayan Bir Film İstersek Ne Olur?

```text
404 Not Found
```

## Örnek 98 — Olmayan Bir Film İstersek Ne Olur?

```json
{
  "message": "Film bulunamadı."
}
```

## Örnek 99 — Olmayan Bir Film İstersek Ne Olur?

```text
bir şeyler ters gitti
```

## Örnek 100 — Olmayan Bir Film İstersek Ne Olur?

```text
İstediğin film burada yok.
```

## Örnek 101 — `_id` İçin Geçersiz Bir Değer Göndermek

```http
GET http://localhost:3000/movies/abc
```

## Örnek 102 — `_id` İçin Geçersiz Bir Değer Göndermek

```text
abc
```

## Örnek 103 — `_id` İçin Geçersiz Bir Değer Göndermek

```js
req.params.movieId
```

## Örnek 104 — `_id` İçin Geçersiz Bir Değer Göndermek

```text
abc
```

## Örnek 105 — `_id` İçin Geçersiz Bir Değer Göndermek

```js
if (!mongoose.isObjectIdOrHexString(movieId)) {
  return res.status(400).json({
    message: "Geçersiz film kimliği.",
  });
}
```

## Örnek 106 — `_id` İçin Geçersiz Bir Değer Göndermek

```text
400 Bad Request
```

## Örnek 107 — `_id` İçin Geçersiz Bir Değer Göndermek

```json
{
  "message": "Geçersiz film kimliği."
}
```

## Örnek 108 — `_id` İçin Geçersiz Bir Değer Göndermek

```text
abc
↓
_id için gönderilen değer ObjectId biçimine uymuyor
↓
400 Bad Request

geçerli ObjectId biçimi
ama eşleşen film yok
↓
404 Not Found

geçerli ObjectId
ve film var
↓
200 OK
```

## Örnek 109 — `_id` İçin Geçersiz Bir Değer Göndermek

```text
500 Internal Server Error
```

## Örnek 110 — Neden title ile Aramadık?

```text
Dune — 1984

Dune — 2021
```

## Örnek 111 — Neden title ile Aramadık?

```text
film içeriğinin bir parçasıdır
```

## Örnek 112 — Neden title ile Aramadık?

```text
MongoDB document
↓
_id ile ayırt edilir

GET /movies/:movieId
↓
_id URL üzerinden taşınır

Movie.findById(movieId)
↓
o document bulunur
```

## Örnek 113 — `find({})` ile `findById()` Arasındaki Fark

```js
const movies = await Movie.find({});
```

## Örnek 114 — `find({})` ile `findById()` Arasındaki Fark

```text
bütün filmleri getir
```

## Örnek 115 — `find({})` ile `findById()` Arasındaki Fark

```text
dizi
```

## Örnek 116 — `find({})` ile `findById()` Arasındaki Fark

```js
const movie = await Movie.findById(movieId);
```

## Örnek 117 — `find({})` ile `findById()` Arasındaki Fark

```text
belirli _id değerine sahip
tek filmi getir
```

## Örnek 118 — `find({})` ile `findById()` Arasındaki Fark

```text
tek Document
veya
null
```

## Örnek 119 — `find({})` ile `findById()` Arasındaki Fark

```text
find({})
↓
çoklu sonuç

findById(id)
↓
tek sonuç
```

## Örnek 120 — `find({})` ile `findById()` Arasındaki Fark

```text
bütün filmleri bulabiliyor

tek filmi bulabiliyor

yeni film oluşturabiliyor
```

## Örnek 121 — Bölüm Özeti

```text
Dune
```

## Örnek 122 — Bölüm Özeti

```text
_id
```

## Örnek 123 — Bölüm Özeti

```js
app.get("/movies/:movieId", ...)
```

## Örnek 124 — Bölüm Özeti

```js
req.params
```

## Örnek 125 — Bölüm Özeti

```js
const { movieId } = req.params;
```

## Örnek 126 — Bölüm Özeti

```js
mongoose.isObjectIdOrHexString(movieId)
```

## Örnek 127 — Bölüm Özeti

```text
400 Bad Request
```

## Örnek 128 — Bölüm Özeti

```js
const movie = await Movie.findById(movieId);
```

## Örnek 129 — Bölüm Özeti

```text
200 OK
```

## Örnek 130 — Bölüm Özeti

```text
404 Not Found
```

## Örnek 131 — Bölüm Özeti

```json
{
  "message": "Film bulunamadı."
}
```

## Örnek 132 — Bölüm Özeti

```text
GET /movies
↓
bütün filmler

GET /movies/:movieId
↓
tek film

POST /movies
↓
yeni film
```
