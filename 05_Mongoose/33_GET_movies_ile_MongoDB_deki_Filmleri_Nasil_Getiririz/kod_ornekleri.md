# Bölüm 33 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Kayıtlı Filmleri API Üzerinden Listelemek

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 2 — İstemcinin Film Listesine Erişmesi

```http
GET /movies
```

## Örnek 3 — Hangi Dosyada Çalışıyoruz?

```text
index.js
```

## Örnek 4 — Hangi Dosyada Çalışıyoruz?

```js
import { Movie } from "./src/db/models/movie.js";
```

## Örnek 5 — Hangi Dosyada Çalışıyoruz?

```text
index.js
↓
Movie Model
↓
movies collection
```

## Örnek 6 — Hangi Dosyada Çalışıyoruz?

```text
Movie Model'e
"filmleri getir"
demek.
```

## Örnek 7 — Önce GET /movies Route'unu Oluşturalım

```js
app.get("/movies", async (req, res) => {
});
```

## Örnek 8 — Movie Model'e "Filmleri Bul" Nasıl Deriz?

```js
find()
```

## Örnek 9 — Movie Model'e "Filmleri Bul" Nasıl Deriz?

```js
Movie
```

## Örnek 10 — Movie Model'e "Filmleri Bul" Nasıl Deriz?

```js
Movie.find({})
```

## Örnek 11 — Movie Model'e "Filmleri Bul" Nasıl Deriz?

```text
Movie
```

## Örnek 12 — Movie Model'e "Filmleri Bul" Nasıl Deriz?

```text
Movie Model
↓
movies collection
```

## Örnek 13 — Movie Model'e "Filmleri Bul" Nasıl Deriz?

```text
bul
```

## Örnek 14 — Movie Model'e "Filmleri Bul" Nasıl Deriz?

```js
{}
```

## Örnek 15 — Movie Model'e "Filmleri Bul" Nasıl Deriz?

```text
özel bir filtre vermiyorum
```

## Örnek 16 — Movie Model'e "Filmleri Bul" Nasıl Deriz?

```js
Movie.find({})
```

## Örnek 17 — Sorgu Sonucunu Bir Değişkende Tutmak

```js
Movie.find({})
```

## Örnek 18 — Sorgu Sonucunu Bir Değişkende Tutmak

```js
const movies = await Movie.find({});
```

## Örnek 19 — Sorgu Sonucunu Bir Değişkende Tutmak

```text
Movie
↓
movies collection ile çalış

find({})
↓
filtre vermeden document'ları ara

await
↓
sorgunun sonucunu bekle

movies
↓
bulunan filmleri burada tut
```

## Örnek 20 — Sorgu Sonucunu Bir Değişkende Tutmak

```text
Interstellar
Dune
```

## Örnek 21 — Sorgu Sonucunu Bir Değişkende Tutmak

```js
[
  {
    title: "Interstellar",
    releaseYear: 2014,
    voteAverage: 8.7,
  },
  {
    title: "Dune",
    releaseYear: 2021,
    voteAverage: 8,
  },
]
```

## Örnek 22 — Sorgu Sonucunu Bir Değişkende Tutmak

```text
dizi
```

## Örnek 23 — Neden Sonuç Bir Dizi?

```js
find({})
```

## Örnek 24 — Neden Sonuç Bir Dizi?

```text
bütün document'ları
```

## Örnek 25 — Neden Sonuç Bir Dizi?

```text
[
  Interstellar,
  Dune
]
```

## Örnek 26 — Neden Sonuç Bir Dizi?

```js
[]
```

## Örnek 27 — Neden Sonuç Bir Dizi?

```text
movies
↓
dizi
```

## Örnek 28 — Sorgu Nesnesi ile Sonuç Dizisi

```js
Movie.find({})
```

## Örnek 29 — Sorgu Nesnesi ile Sonuç Dizisi

```text
Query
```

## Örnek 30 — Sorgu Nesnesi ile Sonuç Dizisi

```text
Movie.find({})
↓
MongoDB'ye sorulacak sorgu hazırlanır

await
↓
sorgunun çalışıp sonucunun gelmesi beklenir

movies
↓
bulunan Document'lar
```

## Örnek 31 — Sorgu Nesnesi ile Sonuç Dizisi

```js
const movies = await Movie.find({});
```

## Örnek 32 — Sorgu Nesnesi ile Sonuç Dizisi

```text
MongoDB'deki filmleri almak.
```

## Örnek 33 — Sonucu HTTP Yanıtına Hazırlamak

```js
const movies = await Movie.find({});
```

## Örnek 34 — Sonucu HTTP Yanıtına Hazırlamak

```text
201 Created
```

## Örnek 35 — Sonucu HTTP Yanıtına Hazırlamak

```text
200 OK
```

## Örnek 36 — Sonucu HTTP Yanıtına Hazırlamak

```text
200
↓
HTTP durum kodu

OK
↓
Request başarıyla işlendi
```

## Örnek 37 — Sonucu HTTP Yanıtına Hazırlamak

```text
GET /movies
↓
filmler başarıyla bulundu
↓
200 OK
```

## Örnek 38 — Filmleri Response Olarak Gönderelim

```js
movies
```

## Örnek 39 — Filmleri Response Olarak Gönderelim

```js
res.status(200).json({
  message: "Filmler getirildi.",
  data: movies,
});
```

## Örnek 40 — Filmleri Response Olarak Gönderelim

```text
MongoDB
↓
Movie.find({})
↓
movies
↓
200 OK
↓
JSON Response
↓
Postman
```

## Örnek 41 — Filmleri Response Olarak Gönderelim

```text
Request Body → MongoDB
```

## Örnek 42 — Filmleri Response Olarak Gönderelim

```text
MongoDB → Response Body
```

## Örnek 43 — GET /movies Route'unun Tam Hâli

```js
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
```

## Örnek 44 — GET /movies Route'unun Tam Hâli

```text
GET /movies geldi
↓
MongoDB'deki filmleri bul
↓
sonucu movies içine al
↓
200 OK ile JSON olarak gönder
```

## Örnek 45 — GET /movies Route'unun Tam Hâli

```js
const movies = await Movie.find({});
```

## Örnek 46 — index.js Dosyasının Güncel Hâli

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

## Örnek 47 — index.js Dosyasının Güncel Hâli

```text
GET /movies
↓
filmleri getir

POST /movies
↓
yeni film oluştur
```

## Örnek 48 — index.js Dosyasının Güncel Hâli

```text
/movies
```

## Örnek 49 — Şimdi Gerçekten Deneyelim

```bash
npm run dev
```

## Örnek 50 — Şimdi Gerçekten Deneyelim

```text
MongoDB bağlantısı başarılı.
Server 3000 portunda çalışıyor.
```

## Örnek 51 — Şimdi Gerçekten Deneyelim

```text
GET
```

## Örnek 52 — Şimdi Gerçekten Deneyelim

```text
http://localhost:3000/movies
```

## Örnek 53 — Bu Kez Response'ta Gerçek Filmler Var

```text
200 OK
```

## Örnek 54 — Bu Kez Response'ta Gerçek Filmler Var

```json
{
  "message": "Filmler getirildi.",
  "data": [
    {
      "_id": "...",
      "title": "Interstellar",
      "releaseYear": 2014,
      "voteAverage": 8.7
    },
    {
      "_id": "...",
      "title": "Dune",
      "releaseYear": 2021,
      "voteAverage": 8
    }
  ]
}
```

## Örnek 55 — Bu Kez Response'ta Gerçek Filmler Var

```text
önce şu filmi,
sonra bunu getir
```

## Örnek 56 — Bu Kez Response'ta Gerçek Filmler Var

```text
Interstellar
ve
Dune
```

## Örnek 57 — Ekleme ve Listelemeyi Birlikte Sınayalım

```json
{
  "title": "The Martian",
  "releaseYear": 2015,
  "voteAverage": 8
}
```

## Örnek 58 — POST ve GET Artık Birbirini Tamamlıyor

```http
POST /movies
```

## Örnek 59 — POST ve GET Artık Birbirini Tamamlıyor

```text
Request Body
↓
Movie Document
↓
save()
↓
MongoDB
```

## Örnek 60 — POST ve GET Artık Birbirini Tamamlıyor

```http
GET /movies
```

## Örnek 61 — POST ve GET Artık Birbirini Tamamlıyor

```text
MongoDB
↓
Movie.find({})
↓
movies
↓
Response
```

## Örnek 62 — POST ve GET Artık Birbirini Tamamlıyor

```text
POST
→ MongoDB'ye doğru

GET
← MongoDB'den dışarı
```

## Örnek 63 — Boş Koleksiyonun Listeleme Sonucu

```js
const movies = await Movie.find({});
```

## Örnek 64 — Boş Koleksiyonun Listeleme Sonucu

```js
[]
```

## Örnek 65 — Boş Koleksiyonun Listeleme Sonucu

```json
{
  "message": "Filmler getirildi.",
  "data": []
}
```

## Örnek 66 — Boş Koleksiyonun Listeleme Sonucu

```text
Hiç film bulunmaması
```

## Örnek 67 — Boş Koleksiyonun Listeleme Sonucu

```text
sunucuda hata oluşması
```
