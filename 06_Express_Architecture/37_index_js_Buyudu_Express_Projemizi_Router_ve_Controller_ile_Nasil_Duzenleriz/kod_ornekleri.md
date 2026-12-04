# Bölüm 37 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — CRUD Kodunun Dosyalara Ayrılması

```text
POST
↓
film oluşturuyor

GET
↓
film okuyor

PATCH
↓
film güncelliyor

DELETE
↓
film siliyor
```

## Örnek 2 — CRUD Kodunun Dosyalara Ayrılması

```text
index.js
```

## Örnek 3 — CRUD Kodunun Dosyalara Ayrılması

```text
Express uygulamasının oluşturulması

express.json()

GET /

GET /movies

GET /movies/:movieId

POST /movies

PATCH /movies/:movieId

DELETE /movies/:movieId

MongoDB bağlantısı

sunucunun başlatılması
```

## Örnek 4 — Görevleri Dosyalara Dağıtmak

```text
routers
controllers
server.js
index.js
```

## Örnek 5 — Görevleri Dosyalara Dağıtmak

```text
db
```

## Örnek 6 — Görevleri Dosyalara Dağıtmak

```text
project
├── src
│   ├── controllers
│   │   └── movies.js
│   ├── db
│   │   ├── initMongoConnection.js
│   │   └── models
│   │       └── movie.js
│   ├── routers
│   │   └── movies.js
│   ├── index.js
│   └── server.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

## Örnek 7 — Görevleri Dosyalara Dağıtmak

```text
Route tanımı
ile
Route çalışınca yapılacak işlem
aynı yerde duruyor
```

## Örnek 8 — Router ve Controller Neden Ayrı?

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

## Örnek 9 — Router ve Controller Neden Ayrı?

```text
Hangi Request?
```

## Örnek 10 — Router ve Controller Neden Ayrı?

```text
GET /movies
```

## Örnek 11 — Router ve Controller Neden Ayrı?

```text
Bu Request geldiğinde ne yapılacak?
```

## Örnek 12 — Router ve Controller Neden Ayrı?

```text
Movie.find({})
↓
filmleri getir
↓
Response gönder
```

## Örnek 13 — Router'ın Görevi Nedir?

```text
GET /
↓
getMovies

POST /
↓
createMovie

PATCH /:movieId
↓
updateMovieById
```

## Örnek 14 — Router'ın Görevi Nedir?

```text
MongoDB'den film getir
```

## Örnek 15 — Router'ın Görevi Nedir?

```text
Bu Request'i
hangi fonksiyona göndereceğim?
```

## Örnek 16 — Router'ın Görevi Nedir?

```text
Router
↓
YÖNLENDİRİR
```

## Örnek 17 — Controller'ın Görevi Nedir?

```text
Request'ten gereken bilgiyi al

MongoDB işlemini yap

gerekli kontrolü yap

uygun HTTP Response'u gönder
```

## Örnek 18 — Controller'ın Görevi Nedir?

```text
req.params.movieId

ObjectId biçimi doğru mu?

Movie.findById(movieId)

film yoksa 404

film varsa 200
```

## Örnek 19 — Controller'ın Görevi Nedir?

```text
GET /movies/:movieId
```

## Örnek 20 — Controller'ın Görevi Nedir?

```text
Bu Route beni çağırdı.
Şimdi ne yapmalıyım?
```

## Örnek 21 — Controller'ın Görevi Nedir?

```text
Controller
↓
İŞLER
```

## Örnek 22 — Router ve Controller'ı Yan Yana Koyalım

```text
ROUTER

Hangi HTTP yöntemi?
Hangi yol?
Hangi Controller?

↓

YÖNLENDİRİR
```

## Örnek 23 — Router ve Controller'ı Yan Yana Koyalım

```text
CONTROLLER

Request'ten ne lazım?
Hangi MongoDB işlemi yapılacak?
Hangi status code dönecek?
Response ne olacak?

↓

İŞLER
```

## Örnek 24 — Router ve Controller'ı Yan Yana Koyalım

```text
GET /movies
↓
Router
↓
getMovies Controller
↓
Movie.find({})
↓
MongoDB
↓
200 Response
```

## Örnek 25 — İlk Controller Dosyamızı Oluşturalım

```text
src/controllers
```

## Örnek 26 — İlk Controller Dosyamızı Oluşturalım

```text
src/controllers/movies.js
```

## Örnek 27 — İlk Controller Dosyamızı Oluşturalım

```text
project
└── src
    └── controllers
        └── movies.js
```

## Örnek 28 — Controller Hangi Dosyayı Kullanacak?

```text
Movie
```

## Örnek 29 — Controller Hangi Dosyayı Kullanacak?

```text
src/db/models/movie.js
```

## Örnek 30 — Controller Hangi Dosyayı Kullanacak?

```text
src/controllers/movies.js
```

## Örnek 31 — Controller Hangi Dosyayı Kullanacak?

```js
import { Movie } from "../db/models/movie.js";
```

## Örnek 32 — Controller Hangi Dosyayı Kullanacak?

```text
src/controllers/movies.js
↓
../
↓
src
↓
db/models/movie.js
```

## Örnek 33 — Controller Hangi Dosyayı Kullanacak?

```text
../
```

## Örnek 34 — Controller Hangi Dosyayı Kullanacak?

```text
db/models/movie.js
```

## Örnek 35 — Controller Hangi Dosyayı Kullanacak?

```text
movie.js
```

## Örnek 36 — Controller Hangi Dosyayı Kullanacak?

```js
import mongoose from "mongoose";
```

## Örnek 37 — Controller Hangi Dosyayı Kullanacak?

```js
import mongoose from "mongoose";

import { Movie } from "../db/models/movie.js";
```

## Örnek 38 — GET /movies İşlemini Controller'a Taşıyalım

```text
src/controllers/movies.js
```

## Örnek 39 — GET /movies İşlemini Controller'a Taşıyalım

```js
export const getMovies = async (req, res) => {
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
};
```

## Örnek 40 — GET /movies İşlemini Controller'a Taşıyalım

```js
export
```

## Örnek 41 — GET /movies İşlemini Controller'a Taşıyalım

```js
getMovies
```

## Örnek 42 — Neden Controller'da `/movies` Yazmıyor?

```text
GET
```

## Örnek 43 — Neden Controller'da `/movies` Yazmıyor?

```text
/movies
```

## Örnek 44 — Neden Controller'da `/movies` Yazmıyor?

```text
Beni çağırdın.
Filmleri getirip Response göndereyim.
```

## Örnek 45 — GET /movies/:movieId Controller'ı

```text
src/controllers/movies.js
```

## Örnek 46 — GET /movies/:movieId Controller'ı

```js
export const getMovieById = async (req, res) => {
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
};
```

## Örnek 47 — GET /movies/:movieId Controller'ı

```text
req.params.movieId
↓
ObjectId kontrolü
↓
Movie.findById(movieId)
↓
404 veya 200
```

## Örnek 48 — POST /movies Controller'ı

```text
src/controllers/movies.js
```

## Örnek 49 — POST /movies Controller'ı

```js
export const createMovie = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        message: "Film bilgilerini bir JSON nesnesi olarak gönderin.",
      });
    }

    const {
      title,
      releaseYear,
      voteAverage,
    } = req.body;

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
};
```

## Örnek 50 — POST /movies Controller'ı

```text
req.body
↓
new Movie(...)
↓
save()
↓
201 Created
```

## Örnek 51 — PATCH /movies/:movieId Controller'ı

```text
src/controllers/movies.js
```

## Örnek 52 — PATCH /movies/:movieId Controller'ı

```js
export const updateMovieById = async (req, res) => {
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
};
```

## Örnek 53 — PATCH /movies/:movieId Controller'ı

```text
findById()
↓
Document'ı değiştir
↓
save()
```

## Örnek 54 — DELETE /movies/:movieId Controller'ı

```js
export const deleteMovieById = async (req, res) => {
  try {
    const { movieId } = req.params;

    if (!mongoose.isObjectIdOrHexString(movieId)) {
      return res.status(400).json({
        message: "Geçersiz film kimliği.",
      });
    }

    const deletedMovie =
      await Movie.findByIdAndDelete(movieId);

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
};
```

## Örnek 55 — DELETE /movies/:movieId Controller'ı

```text
src/controllers/movies.js
```

## Örnek 56 — controllers/movies.js Dosyasının Tam Hâli

```text
src/controllers/movies.js
```

## Örnek 57 — controllers/movies.js Dosyasının Tam Hâli

```js
import mongoose from "mongoose";

import { Movie } from "../db/models/movie.js";

export const getMovies = async (req, res) => {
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
};

export const getMovieById = async (req, res) => {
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
};

export const createMovie = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        message: "Film bilgilerini bir JSON nesnesi olarak gönderin.",
      });
    }

    const {
      title,
      releaseYear,
      voteAverage,
    } = req.body;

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
};

export const updateMovieById = async (req, res) => {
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
};

export const deleteMovieById = async (req, res) => {
  try {
    const { movieId } = req.params;

    if (!mongoose.isObjectIdOrHexString(movieId)) {
      return res.status(400).json({
        message: "Geçersiz film kimliği.",
      });
    }

    const deletedMovie =
      await Movie.findByIdAndDelete(movieId);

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
};
```

## Örnek 58 — Router Dosyamızı Oluşturalım

```text
src/routers
```

## Örnek 59 — Router Dosyamızı Oluşturalım

```text
src/routers/movies.js
```

## Örnek 60 — Router Dosyamızı Oluşturalım

```text
project
└── src
    └── routers
        └── movies.js
```

## Örnek 61 — Controller'ları Router'a Import Edelim

```js
import {
  createMovie,
  deleteMovieById,
  getMovieById,
  getMovies,
  updateMovieById,
} from "../controllers/movies.js";
```

## Örnek 62 — Controller'ları Router'a Import Edelim

```text
src/routers/movies.js
↓
src/controllers/movies.js
```

## Örnek 63 — express.Router() Nedir?

```js
app.get(...)
app.post(...)
app.patch(...)
app.delete(...)
```

## Örnek 64 — express.Router() Nedir?

```js
express.Router()
```

## Örnek 65 — express.Router() Nedir?

```js
import express from "express";
```

## Örnek 66 — express.Router() Nedir?

```js
const router = express.Router();
```

## Örnek 67 — express.Router() Nedir?

```text
app
↓
bütün Express uygulaması

router
↓
belirli bir Route grubunu
ayrı dosyada toplamak için
kullandığımız yapı
```

## Örnek 68 — express.Router() Nedir?

```text
movies
```

## Örnek 69 — İlk Route Eşleştirmemizi Yapalım

```js
getMovies
```

## Örnek 70 — İlk Route Eşleştirmemizi Yapalım

```js
router.get("/", getMovies);
```

## Örnek 71 — İlk Route Eşleştirmemizi Yapalım

```text
GET /
geldiğinde
↓
getMovies çalıştır
```

## Örnek 72 — İlk Route Eşleştirmemizi Yapalım

```text
/movies
```

## Örnek 73 — İlk Route Eşleştirmemizi Yapalım

```text
/
```

## Örnek 74 — Diğer Film Route'larını Ekleyelim

```js
router.get("/:movieId", getMovieById);
```

## Örnek 75 — Diğer Film Route'larını Ekleyelim

```js
router.post("/", createMovie);
```

## Örnek 76 — Diğer Film Route'larını Ekleyelim

```js
router.patch("/:movieId", updateMovieById);
```

## Örnek 77 — Diğer Film Route'larını Ekleyelim

```js
router.delete("/:movieId", deleteMovieById);
```

## Örnek 78 — Diğer Film Route'larını Ekleyelim

```text
Movie.find()

new Movie()

save()

res.status()
```

## Örnek 79 — Diğer Film Route'larını Ekleyelim

```text
HTTP yöntemi
+
yol
+
Controller
```

## Örnek 80 — Router'ı Export Edelim

```js
export default router;
```

## Örnek 81 — routers/movies.js Dosyasının Tam Hâli

```text
src/routers/movies.js
```

## Örnek 82 — routers/movies.js Dosyasının Tam Hâli

```js
import express from "express";

import {
  createMovie,
  deleteMovieById,
  getMovieById,
  getMovies,
  updateMovieById,
} from "../controllers/movies.js";

const router = express.Router();

router.get("/", getMovies);

router.get("/:movieId", getMovieById);

router.post("/", createMovie);

router.patch("/:movieId", updateMovieById);

router.delete("/:movieId", deleteMovieById);

export default router;
```

## Örnek 83 — routers/movies.js Dosyasının Tam Hâli

```text
hangi Route'lar var?

hangi HTTP yöntemlerini kullanıyorlar?

hangi Controller'ları çalıştırıyorlar?
```

## Örnek 84 — Named Export ve Default Export'u Kısaca Hatırlayalım

```js
export const getMovies = async (req, res) => {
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
};
```

## Örnek 85 — Named Export ve Default Export'u Kısaca Hatırlayalım

```js
import {
  getMovies,
} from "../controllers/movies.js";
```

## Örnek 86 — Named Export ve Default Export'u Kısaca Hatırlayalım

```text
export const getMovies = ...
↓
import { getMovies } from ...
```

## Örnek 87 — Named Export ve Default Export'u Kısaca Hatırlayalım

```js
export default router;
```

## Örnek 88 — Named Export ve Default Export'u Kısaca Hatırlayalım

```js
import moviesRouter from "./routers/movies.js";
```

## Örnek 89 — Named Export ve Default Export'u Kısaca Hatırlayalım

```text
export default router
↓
import moviesRouter from ...
```

## Örnek 90 — Named Export ve Default Export'u Kısaca Hatırlayalım

```js
export default router;
```

## Örnek 91 — Named Export ve Default Export'u Kısaca Hatırlayalım

```js
moviesRouter
```

## Örnek 92 — Named Export ve Default Export'u Kısaca Hatırlayalım

```js
export const getMovies = ...
```

## Örnek 93 — Named Export ve Default Export'u Kısaca Hatırlayalım

```js
import { getMovies } from "...";
```

## Örnek 94 — Şimdi server.js Dosyasını Oluşturalım

```text
index.js
```

## Örnek 95 — Şimdi server.js Dosyasını Oluşturalım

```js
const app = express();

app.use(express.json());
```

## Örnek 96 — Şimdi server.js Dosyasını Oluşturalım

```text
src/server.js
```

## Örnek 97 — Şimdi server.js Dosyasını Oluşturalım

```text
project
└── src
    └── server.js
```

## Örnek 98 — server.js Ne İşe Yarayacak?

```text
Express uygulamasını oluştur

uygulamanın genel ayarlarını ekle

Router'ları uygulamaya bağla

app'i export et
```

## Örnek 99 — server.js Ne İşe Yarayacak?

```js
app.use(express.json());
```

## Örnek 100 — server.js Dosyasını Yazalım

```text
src/server.js
```

## Örnek 101 — server.js Dosyasını Yazalım

```js
import express from "express";

import moviesRouter from "./routers/movies.js";
```

## Örnek 102 — server.js Dosyasını Yazalım

```js
export const app = express();
```

## Örnek 103 — server.js Dosyasını Yazalım

```js
app.use(express.json());
```

## Örnek 104 — server.js Dosyasını Yazalım

```js
app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});
```

## Örnek 105 — app.use("/movies", moviesRouter) Ne Demek?

```js
app.use("/movies", moviesRouter);
```

## Örnek 106 — app.use("/movies", moviesRouter) Ne Demek?

```js
router.get("/", getMovies);
```

## Örnek 107 — app.use("/movies", moviesRouter) Ne Demek?

```js
app.use("/movies", moviesRouter);
```

## Örnek 108 — app.use("/movies", moviesRouter) Ne Demek?

```text
/movies
+
/
↓
/movies
```

## Örnek 109 — app.use("/movies", moviesRouter) Ne Demek?

```js
app.use("/movies", moviesRouter);
```

## Örnek 110 — app.use("/movies", moviesRouter) Ne Demek?

```js
router.get("/", getMovies);
```

## Örnek 111 — app.use("/movies", moviesRouter) Ne Demek?

```http
GET /movies
```

## Örnek 112 — :movieId Nasıl Birleşiyor?

```js
router.get("/:movieId", getMovieById);
```

## Örnek 113 — :movieId Nasıl Birleşiyor?

```js
app.use("/movies", moviesRouter);
```

## Örnek 114 — :movieId Nasıl Birleşiyor?

```text
/movies
+
/:movieId
↓
/movies/:movieId
```

## Örnek 115 — :movieId Nasıl Birleşiyor?

```http
GET /movies/68ac1234abcd5678ef901234
```

## Örnek 116 — :movieId Nasıl Birleşiyor?

```text
/movies
↓
moviesRouter

/:movieId
↓
getMovieById
```

## Örnek 117 — Bütün Route'ların Yeni Akışı

```text
GET /movies
↓
getMovies

GET /movies/:movieId
↓
getMovieById

POST /movies
↓
createMovie

PATCH /movies/:movieId
↓
updateMovieById

DELETE /movies/:movieId
↓
deleteMovieById
```

## Örnek 118 — Bütün Route'ların Yeni Akışı

```text
API davranışı aynı
↓
kod düzeni değişti
```

## Örnek 119 — server.js Dosyasının Tam Hâli

```text
src/server.js
```

## Örnek 120 — server.js Dosyasının Tam Hâli

```js
import express from "express";

import moviesRouter from "./routers/movies.js";

export const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});

app.use("/movies", moviesRouter);
```

## Örnek 121 — server.js Dosyasının Tam Hâli

```text
Express uygulamasını kur
↓
film Router'ını bağla
↓
app'i export et
```

## Örnek 122 — Uygulamayı Başlatan index.js

```text
server.js
```

## Örnek 123 — Uygulamayı Başlatan index.js

```text
ortam değişkenlerini yükle

MongoDB'ye bağlan

Express uygulamasını başlat
```

## Örnek 124 — Uygulamayı Başlatan index.js

```text
server.js
↓
uygulamayı KUR

index.js
↓
uygulamayı BAŞLAT
```

## Örnek 125 — index.js Dosyasını src İçine Taşıyalım

```text
index.js
```

## Örnek 126 — index.js Dosyasını src İçine Taşıyalım

```text
src/index.js
```

## Örnek 127 — index.js Dosyasını src İçine Taşıyalım

```text
project
└── src
    └── index.js
```

## Örnek 128 — index.js Dosyasını src İçine Taşıyalım

```js
import "dotenv/config";

import { initMongoConnection } from "./db/initMongoConnection.js";
import { app } from "./server.js";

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

## Örnek 129 — Import Yolu Neden Değişti?

```js
import { initMongoConnection }
  from "./src/db/initMongoConnection.js";
```

## Örnek 130 — Import Yolu Neden Değişti?

```text
src/index.js
```

## Örnek 131 — Import Yolu Neden Değişti?

```js
import { initMongoConnection }
  from "./db/initMongoConnection.js";
```

## Örnek 132 — Import Yolu Neden Değişti?

```js
import { app } from "./server.js";
```

## Örnek 133 — Uygulamayı Kurmak ve Başlatmak

```text
Express app oluşturur

express.json() ekler

Router'ları bağlar

app'i export eder
```

## Örnek 134 — Uygulamayı Kurmak ve Başlatmak

```text
.env değerlerini yükler

MongoDB bağlantısını başlatır

app.listen() ile sunucuyu çalıştırır
```

## Örnek 135 — Uygulamayı Kurmak ve Başlatmak

```text
server.js
↓
UYGULAMAYI KUR

index.js
↓
UYGULAMAYI BAŞLAT
```

## Örnek 136 — package.json da Yeni Dosya Yolunu Bilmelidir

```text
index.js
```

## Örnek 137 — package.json da Yeni Dosya Yolunu Bilmelidir

```text
src/index.js
```

## Örnek 138 — package.json da Yeni Dosya Yolunu Bilmelidir

```json
{
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js"
  }
}
```

## Örnek 139 — Proje Kökünde Kalan Dosyalar

```text
.env
.gitignore
package.json
package-lock.json
```

## Örnek 140 — Proje Kökünde Kalan Dosyalar

```text
src
```

## Örnek 141 — Proje Kökünde Kalan Dosyalar

```text
project
├── src
│   ├── controllers
│   │   └── movies.js
│   ├── db
│   │   ├── initMongoConnection.js
│   │   └── models
│   │       └── movie.js
│   ├── routers
│   │   └── movies.js
│   ├── index.js
│   └── server.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

## Örnek 142 — Bir GET Request Artık Hangi Dosyalardan Geçiyor?

```http
GET /movies
```

## Örnek 143 — Bir GET Request Artık Hangi Dosyalardan Geçiyor?

```text
Request
↓
src/server.js
↓
app.use("/movies", moviesRouter)
↓
src/routers/movies.js
↓
router.get("/", getMovies)
↓
src/controllers/movies.js
↓
getMovies()
↓
Movie.find({})
↓
MongoDB
↓
200 Response
```

## Örnek 144 — Tek Film Request'i Nasıl İlerliyor?

```http
GET /movies/DUNE_ID
```

## Örnek 145 — Tek Film Request'i Nasıl İlerliyor?

```text
src/server.js
↓
/movies

src/routers/movies.js
↓
GET /:movieId

src/controllers/movies.js
↓
getMovieById

req.params.movieId
↓
Movie.findById(movieId)

MongoDB
↓
404 veya 200
```

## Örnek 146 — Tek Film Request'i Nasıl İlerliyor?

```text
hangi Route?
```

## Örnek 147 — Tek Film Request'i Nasıl İlerliyor?

```text
Route çalışınca ne olacak?
```

## Örnek 148 — POST Request'i Nasıl İlerliyor?

```http
POST /movies
```

## Örnek 149 — POST Request'i Nasıl İlerliyor?

```text
src/server.js
↓
moviesRouter

src/routers/movies.js
↓
POST /

src/controllers/movies.js
↓
createMovie

req.body
↓
new Movie(...)
↓
save()
↓
MongoDB
↓
201 Created
```

## Örnek 150 — Daha Fazla Dosya Daha Fazla Karmaşa mı?

```text
önce
↓
tek index.js

şimdi
↓
birkaç dosya
```

## Örnek 151 — Daha Fazla Dosya Daha Fazla Karmaşa mı?

```text
Film Route'ları nerede?
↓
src/routers/movies.js

Film Request'i geldiğinde yapılan işlem nerede?
↓
src/controllers/movies.js

Movie Model nerede?
↓
src/db/models/movie.js

Express uygulaması nerede kuruluyor?
↓
src/server.js

Uygulama nerede başlıyor?
↓
src/index.js
```

## Örnek 152 — Şimdi Uygulamayı Çalıştıralım

```bash
npm run dev
```

## Örnek 153 — Şimdi Uygulamayı Çalıştıralım

```http
GET http://localhost:3000/movies
```

## Örnek 154 — Şimdi Uygulamayı Çalıştıralım

```http
GET http://localhost:3000/movies/SIZIN_FILM_ID_DEGERINIZ
```

## Örnek 155 — Şimdi Uygulamayı Çalıştıralım

```http
POST http://localhost:3000/movies
```

## Örnek 156 — Şimdi Uygulamayı Çalıştıralım

```http
PATCH http://localhost:3000/movies/SIZIN_FILM_ID_DEGERINIZ
```

## Örnek 157 — Şimdi Uygulamayı Çalıştıralım

```http
DELETE http://localhost:3000/movies/SILINECEK_FILM_ID_DEGERINIZ
```

## Örnek 158 — Şimdi Uygulamayı Çalıştıralım

```text
kodun düzenini değiştirdik
↓
API'nin dışarıdan görünen davranışını bozmadık
```

## Örnek 159 — Import Hatası Alırsak Nereye Bakacağız?

```js
import { Movie } from "../db/models/movie.js";
```

## Örnek 160 — Import Hatası Alırsak Nereye Bakacağız?

```js
import {
  createMovie,
  deleteMovieById,
  getMovieById,
  getMovies,
  updateMovieById,
} from "../controllers/movies.js";
```

## Örnek 161 — Import Hatası Alırsak Nereye Bakacağız?

```js
import moviesRouter from "./routers/movies.js";
```

## Örnek 162 — Import Hatası Alırsak Nereye Bakacağız?

```js
import { initMongoConnection } from "./db/initMongoConnection.js";
import { app } from "./server.js";
```

## Örnek 163 — Import Hatası Alırsak Nereye Bakacağız?

```text
src/db/models/movie.js
```

## Örnek 164 — Import Hatası Alırsak Nereye Bakacağız?

```text
src/db/models/Movie.js
```

## Örnek 165 — Import Hatası Alırsak Nereye Bakacağız?

```text
movie.js
```

## Örnek 166 — Import Hatası Alırsak Nereye Bakacağız?

```bash
git mv src/db/models/Movie.js src/db/models/movie-temp.js
git mv src/db/models/movie-temp.js src/db/models/movie.js
```

## Örnek 167 — Import Hatası Alırsak Nereye Bakacağız?

```text
movie.js
```

## Örnek 168 — 🧠 Akılda Kalsın

```text
Request
↓
server.js
↓
Router
↓
Controller
↓
Movie Model
↓
MongoDB
```

## Örnek 169 — 🧠 Akılda Kalsın

```text
Router
↓
hangi Request
hangi Controller?

Controller
↓
Request geldiğinde
ne yapılacak?

Movie Model
↓
MongoDB işlemleri

server.js
↓
Express uygulamasını kur

index.js
↓
MongoDB'ye bağlan
ve uygulamayı başlat
```

## Örnek 170 — 🧠 Akılda Kalsın

```text
Router
↓
YÖNLENDİR

Controller
↓
İŞLE
```

## Örnek 171 — Bölüm Özeti

```text
index.js
```

## Örnek 172 — Bölüm Özeti

```text
src/routers/movies.js
```

## Örnek 173 — Bölüm Özeti

```text
HTTP yöntemi
+
Route
+
Controller
```

## Örnek 174 — Bölüm Özeti

```text
src/controllers/movies.js
```

## Örnek 175 — Bölüm Özeti

```text
src/server.js
```

## Örnek 176 — Bölüm Özeti

```text
src/index.js
```

## Örnek 177 — Bölüm Özeti

```text
src
├── controllers
│   └── movies.js
├── db
│   ├── initMongoConnection.js
│   └── models
│       └── movie.js
├── routers
│   └── movies.js
├── index.js
└── server.js
```

## Örnek 178 — Bölüm Özeti

```text
Request
↓
server.js
↓
Router
↓
Controller
↓
Movie Model
↓
MongoDB
```
