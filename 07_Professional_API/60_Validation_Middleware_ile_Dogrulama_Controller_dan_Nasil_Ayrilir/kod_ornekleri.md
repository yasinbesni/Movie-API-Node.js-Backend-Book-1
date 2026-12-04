# Bölüm 60 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Aynı Doğrulamayı İki Controller’da Çalıştırmak

```js
const {
  error,
  value,
} = createMovieSchema.validate(
  req.body,
  {
    abortEarly: false,
    convert: false,
  },
);

if (error !== undefined) {
  return res.status(400).json({
    message: "Geçersiz Request Body.",
    errors: error.details.map(
      (detail) => detail.message,
    ),
  });
}
```

## Örnek 2 — Aynı Doğrulamayı İki Controller’da Çalıştırmak

```js
error.details.map(
  (detail) => detail.message,
)
```

## Örnek 3 — Aynı Doğrulamayı İki Controller’da Çalıştırmak

```text
Joi default mesajı
veya
.messages() ile yazdığımız custom mesaj
```

## Örnek 4 — Aynı Doğrulamayı İki Controller’da Çalıştırmak

```js
detail.message
```

## Örnek 5 — Aynı Doğrulamayı İki Controller’da Çalıştırmak

```text
Joi Schema
↓
kural + gerekiyorsa custom hata mesajı

Validation Middleware
↓
Schema'yı çalıştır + oluşan mesajları HTTP Response'a taşı
```

## Örnek 6 — Aynı Doğrulamayı İki Controller’da Çalıştırmak

```text
createMovie
↓
createMovieSchema
```

## Örnek 7 — Aynı Doğrulamayı İki Controller’da Çalıştırmak

```text
updateMovieById
↓
updateMovieSchema
```

## Örnek 8 — Aynı Doğrulamayı İki Controller’da Çalıştırmak

```text
geçerli film verisini al
↓
Movie oluştur
↓
kaydet
↓
Response gönder
```

## Örnek 9 — Önce Sadece POST Validation Kodunu Controller'dan Çıkaralım

```text
src/middlewares/validateBody.js
```

## Örnek 10 — Önce Sadece POST Validation Kodunu Controller'dan Çıkaralım

```js
import {
  createMovieSchema,
} from "../validation/movieSchemas.js";

export const validateCreateMovieBody = (
  req,
  res,
  next,
) => {
  const {
    error,
    value,
  } = createMovieSchema.validate(
    req.body,
    {
      abortEarly: false,
      convert: false,
    },
  );

  if (error !== undefined) {
    return res.status(400).json({
      message: "Geçersiz Request Body.",
      errors: error.details.map(
        (detail) => detail.message,
      ),
    });
  }

  req.body = value;

  next();
};
```

## Örnek 11 — Önce Sadece POST Validation Kodunu Controller'dan Çıkaralım

```text
Request
↓
Validation
↓
Controller
```

## Örnek 12 — Route'a Ekleyip Gerçekten Çalıştığını Görelim

```text
src/routers/movies.js
```

## Örnek 13 — Route'a Ekleyip Gerçekten Çalıştığını Görelim

```js
router.post(
  "/",
  createMovie,
);
```

## Örnek 14 — Route'a Ekleyip Gerçekten Çalıştığını Görelim

```js
import {
  validateCreateMovieBody,
} from "../middlewares/validateBody.js";
```

## Örnek 15 — Route'a Ekleyip Gerçekten Çalıştığını Görelim

```js
router.post(
  "/",
  validateCreateMovieBody,
  createMovie,
);
```

## Örnek 16 — Route'a Ekleyip Gerçekten Çalıştığını Görelim

```text
POST /movies
↓
validateCreateMovieBody
↓
createMovie
```

## Örnek 17 — Route'a Ekleyip Gerçekten Çalıştığını Görelim

```js
next();
```

## Örnek 18 — Route'a Ekleyip Gerçekten Çalıştığını Görelim

```js
return res.status(400).json(...);
```

## Örnek 19 — Akışı Terminalde Gözümüzle Görelim

```js
console.log("1 - validation çalıştı");
```

## Örnek 20 — Akışı Terminalde Gözümüzle Görelim

```js
console.log("2 - createMovie çalıştı");
```

## Örnek 21 — Geçersiz Request

```json
{
  "title": "   ",
  "releaseYear": "2014"
}
```

## Örnek 22 — Geçersiz Request

```text
1 - validation çalıştı
```

## Örnek 23 — Geçersiz Request

```text
Request
↓
Validation Middleware
↓
hata
↓
400 Response
↓
DUR
```

## Örnek 24 — Geçerli Request

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7
}
```

## Örnek 25 — Geçerli Request

```text
1 - validation çalıştı
2 - createMovie çalıştı
```

## Örnek 26 — Controller Şimdi Nasıl Görünüyor?

```js
export const createMovie = async (req, res) => {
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
};
```

## Örnek 27 — Controller Şimdi Nasıl Görünüyor?

```text
Body'den film alanlarını al
↓
Movie oluştur
↓
kaydet
↓
Response gönder
```

## Örnek 28 — Ama PATCH Geldiğinde Yeni Bir Sorun Çıkıyor

```js
validateCreateMovieBody
```

## Örnek 29 — Ama PATCH Geldiğinde Yeni Bir Sorun Çıkıyor

```js
validateUpdateMovieBody
```

## Örnek 30 — Ama PATCH Geldiğinde Yeni Bir Sorun Çıkıyor

```text
POST
↓
createMovieSchema

PATCH
↓
updateMovieSchema
```

## Örnek 31 — Ama PATCH Geldiğinde Yeni Bir Sorun Çıkıyor

```text
validateCreateMovieBody
↓
20 satır validation kodu

validateUpdateMovieBody
↓
aynı 20 satır validation kodu
```

## Örnek 32 — `validateBody(schema)` ile Aynı Mekanizmayı Tek Yere Toplayalım

```js
export const validateBody = (schema) => {
  return (req, res, next) => {
    const {
      error,
      value,
    } = schema.validate(
      req.body,
      {
        abortEarly: false,
        convert: false,
      },
    );

    if (error !== undefined) {
      return res.status(400).json({
        message: "Geçersiz Request Body.",
        errors: error.details.map(
          (detail) => detail.message,
        ),
      });
    }

    req.body = value;

    next();
  };
};
```

## Örnek 33 — `validateBody(schema)` ile Aynı Mekanizmayı Tek Yere Toplayalım

```js
validateBody(createMovieSchema)
```

## Örnek 34 — `validateBody(schema)` ile Aynı Mekanizmayı Tek Yere Toplayalım

```js
validateBody(updateMovieSchema)
```

## Örnek 35 — `validateBody(schema)` ile Aynı Mekanizmayı Tek Yere Toplayalım

```text
validation mekanizması
↓
validateBody

hangi kurallar kullanılacak?
↓
verdiğimiz Joi Schema
```

## Örnek 36 — İki Fonksiyon Neden Var?

```js
export const validateBody = (schema) => {
```

## Örnek 37 — İki Fonksiyon Neden Var?

```js
(req, res, next) => {
  ...
}
```

## Örnek 38 — İki Fonksiyon Neden Var?

```text
validateBody(createMovieSchema)
↓
createMovieSchema bilgisi alınır
↓
(req, res, next) => { ... }
Middleware fonksiyonunu döndürür
```

## Örnek 39 — İki Fonksiyon Neden Var?

```text
Schema ver
↓
o Schema ile çalışan Middleware'i al
```

## Örnek 40 — `validateBody(schema)` İki Farklı Zamanda Nasıl Çalışıyor?

```js
router.post(
  "/",
  validateBody(createMovieSchema),
  createMovie,
);
```

## Örnek 41 — `validateBody(schema)` İki Farklı Zamanda Nasıl Çalışıyor?

```js
validateBody(createMovieSchema)
```

## Örnek 42 — `validateBody(schema)` İki Farklı Zamanda Nasıl Çalışıyor?

```js
(req, res, next) => {
  ...
}
```

## Örnek 43 — `validateBody(schema)` İki Farklı Zamanda Nasıl Çalışıyor?

```text
Uygulama hazırlanırken
↓
validateBody(createMovieSchema)
↓
Middleware hazırlandı
```

## Örnek 44 — `validateBody(schema)` İki Farklı Zamanda Nasıl Çalışıyor?

```text
HTTP Request geldiğinde
↓
req.body doğrulandı
↓
400 veya next()
```

## Örnek 45 — POST ve PATCH Route’larını Ortak Middleware’e Bağlayalım

```text
src/routers/movies.js
```

## Örnek 46 — POST ve PATCH Route’larını Ortak Middleware’e Bağlayalım

```js
import {
  validateBody,
} from "../middlewares/validateBody.js";

import {
  createMovieSchema,
  updateMovieSchema,
} from "../validation/movieSchemas.js";
```

## Örnek 47 — POST ve PATCH Route’larını Ortak Middleware’e Bağlayalım

```js
router.post(
  "/",
  validateBody(createMovieSchema),
  createMovie,
);
```

## Örnek 48 — POST ve PATCH Route’larını Ortak Middleware’e Bağlayalım

```js
router.patch(
  "/:movieId",
  validateBody(updateMovieSchema),
  updateMovieById,
);
```

## Örnek 49 — POST ve PATCH Route’larını Ortak Middleware’e Bağlayalım

```text
POST /movies
↓
createMovieSchema ile Body'yi doğrula
↓
createMovie
```

## Örnek 50 — POST ve PATCH Route’larını Ortak Middleware’e Bağlayalım

```text
PATCH /movies/:movieId
↓
updateMovieSchema ile Body'yi doğrula
↓
updateMovieById
```

## Örnek 51 — `req.body = value` Neden Middleware'de?

```js
const {
  error,
  value,
} = schema.validate(...);
```

## Örnek 52 — `req.body = value` Neden Middleware'de?

```js
req.body = value;
```

## Örnek 53 — `req.body = value` Neden Middleware'de?

```js
next();
```

## Örnek 54 — `req.body = value` Neden Middleware'de?

```text
orijinal req.body
↓
Joi validation
↓
value
↓
req.body = value
↓
next()
↓
Controller
```

## Örnek 55 — Validation Başarısızsa `next()` Neden Çalışmıyor?

```js
if (error !== undefined) {
  return res.status(400).json({
    message: "Geçersiz Request Body.",
    errors: error.details.map(
      (detail) => detail.message,
    ),
  });
}
```

## Örnek 56 — Validation Başarısızsa `next()` Neden Çalışmıyor?

```text
hata var
↓
400 Response gönder
↓
return
↓
Middleware biter
```

## Örnek 57 — Validation Başarısızsa `next()` Neden Çalışmıyor?

```js
next();
```

## Örnek 58 — Önce

```text
Joi Schema çalıştır
↓
options ver
↓
error kontrol et
↓
error.details dönüştür
↓
400 Response hazırla
↓
sonra filmi oluştur
```

## Örnek 59 — Sonra

```js
export const createMovie = async (req, res) => {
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
};
```

## Örnek 60 — Sonra

```text
kodu Controller'dan çıkardık
≠
validation'ı kaldırdık
```

## Örnek 61 — PATCH Controller'da Ne Kayboluyor, Ne Kalıyor?

```js
.min(1)
```

## Örnek 62 — PATCH Controller'da Ne Kayboluyor, Ne Kalıyor?

```js
const hasUpdate =
  title !== undefined ||
  releaseYear !== undefined ||
  voteAverage !== undefined;
```

## Örnek 63 — PATCH Controller'da Ne Kayboluyor, Ne Kalıyor?

```js
const fieldsToSet = {};

if (title !== undefined) {
  fieldsToSet.title = title;
}

if (releaseYear !== undefined) {
  fieldsToSet.releaseYear = releaseYear;
}

if (voteAverage !== undefined) {
  fieldsToSet.voteAverage = voteAverage;
}
```

## Örnek 64 — PATCH Controller'da Ne Kayboluyor, Ne Kalıyor?

```text
hangi alanlar update sorgusuna girecek?
```

## Örnek 65 — PATCH Controller'da Ne Kayboluyor, Ne Kalıyor?

```js
export const updateMovieById = async (req, res) => {
  const { movieId } = req.params;

  if (!mongoose.isObjectIdOrHexString(movieId)) {
    return res.status(400).json({
      message: "Geçersiz film kimliği.",
    });
  }

  const {
    title,
    releaseYear,
    voteAverage,
  } = req.body;

  const fieldsToSet = {};

  if (title !== undefined) {
    fieldsToSet.title = title;
  }

  if (releaseYear !== undefined) {
    fieldsToSet.releaseYear = releaseYear;
  }

  if (voteAverage !== undefined) {
    fieldsToSet.voteAverage = voteAverage;
  }

  const updatedMovie = await Movie.findByIdAndUpdate(
    movieId,
    { $set: fieldsToSet },
    { returnDocument: "after" },
  ).exec();

  if (updatedMovie === null) {
    return res.status(404).json({
      message: "Film bulunamadı.",
    });
  }

  res.status(200).json({
    message: "Film güncellendi.",
    data: updatedMovie,
  });
};
```

## Örnek 66 — Joi Schema

```text
createMovieSchema
updateMovieSchema
```

## Örnek 67 — Joi Schema

```text
Request Body hangi kurallara uymalı?
```

## Örnek 68 — Express Validation Middleware

```text
validateBody(schema)
```

## Örnek 69 — Express Validation Middleware

```text
Joi validation'ı Request ile Controller arasında çalıştır
```

## Örnek 70 — Mongoose Validation

```text
required
min
max
runValidators
```

## Örnek 71 — Mongoose Validation

```text
MongoDB'ye yazılacak Document kurallarını koru
```

## Örnek 72 — Mongoose Validation

```text
HTTP Request
↓
validateBody(createMovieSchema)
↓
Controller
↓
Mongoose validation
↓
MongoDB
```

## Örnek 73 — Express Validation Middleware ile Mongoose Middleware Nerede Çalışır?

```js
movieSchema.pre(
  "findOneAndUpdate",
  function () {
    ...
  },
);
```

## Örnek 74 — Express Validation Middleware ile Mongoose Middleware Nerede Çalışır?

```js
validateBody(schema)
```

## Örnek 75 — Express Validation Middleware ile Mongoose Middleware Nerede Çalışır?

```text
Express Middleware
↓
HTTP Request akışında çalışır
```

## Örnek 76 — Express Validation Middleware ile Mongoose Middleware Nerede Çalışır?

```text
Mongoose Middleware
↓
Mongoose işlemi çevresinde çalışır
```

## Örnek 77 — Neden `validateBody` Joi Schema'larını Kendi İçinde Import Etmiyor?

```js
validateCreateMovieBody
validateUpdateMovieBody
```

## Örnek 78 — Neden `validateBody` Joi Schema'larını Kendi İçinde Import Etmiyor?

```js
validateBody(createMovieSchema)
```

## Örnek 79 — Neden `validateBody` Joi Schema'larını Kendi İçinde Import Etmiyor?

```js
validateBody(updateMovieSchema)
```

## Örnek 80 — Neden `validateBody` Joi Schema'larını Kendi İçinde Import Etmiyor?

```text
nasıl validation yapılır?
↓
validateBody.js

hangi alanlar geçerlidir?
↓
movieSchemas.js

hangi Route hangi Schema'yı kullanır?
↓
movies.js Router
```

## Örnek 81 — Geçersiz POST

```http
POST http://localhost:3000/movies
```

## Örnek 82 — Geçersiz POST

```json
{
  "title": "   ",
  "releaseYear": "2014"
}
```

## Örnek 83 — Geçersiz POST

```text
Request
↓
validateBody(createMovieSchema)
↓
hata
↓
400 Response
↓
createMovie ÇALIŞMAZ
```

## Örnek 84 — Geçerli POST

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 85 — Geçerli POST

```text
validation başarılı
↓
next()
↓
createMovie
↓
201 Created
```

## Örnek 86 — Boş PATCH

```http
PATCH http://localhost:3000/movies/MOVIE_ID
```

## Örnek 87 — Boş PATCH

```json
{}
```

## Örnek 88 — Boş PATCH

```text
updateMovieSchema.min(1)
↓
hata
↓
400
↓
updateMovieById çalışmaz
```

## Örnek 89 — Geçerli PATCH

```json
{
  "voteAverage": 9.1
}
```

## Örnek 90 — Geçerli PATCH

```text
validation başarılı
↓
next()
↓
updateMovieById
↓
findByIdAndUpdate
↓
Mongoose runValidators
↓
200 OK
```

## Örnek 91 — Proje Yapımız Şimdi Ne Anlatıyor?

```text
src
├── constants
│   ├── movie.js
│   └── pagination.js
├── controllers
│   └── movies.js
├── db
│   └── models
│       ├── director.js
│       └── movie.js
├── middlewares
│   ├── errorHandler.js
│   ├── requestLogger.js
│   └── validateBody.js
├── routers
│   └── movies.js
├── utils
├── validation
│   └── movieSchemas.js
├── index.js
└── server.js
```

## Örnek 92 — Proje Yapımız Şimdi Ne Anlatıyor?

```text
validation
↓
Request kuralları

middlewares
↓
Request akışındaki ortak işlemler

controllers
↓
endpoint'in asıl işi

constants
↓
uygulamanın isim verilmiş ortak kararları
```

## Örnek 93 — Validation Middleware Şu Anda Neyi Kontrol Ediyor?

```text
req.body
```

## Örnek 94 — Validation Middleware Şu Anda Neyi Kontrol Ediyor?

```text
req.params
↓
URL içindeki değişken parçalar

req.query
↓
URL sonundaki query parametreleri
```

## Örnek 95 — 🧠 Akılda Kalsın

```text
Controller
↓
validation
↓
film oluştur veya güncelle
```

## Örnek 96 — 🧠 Akılda Kalsın

```text
Request
↓
Validation Middleware
↓
Controller
```

## Örnek 97 — 🧠 Akılda Kalsın

```text
validation mekanizması aynı
↓
Schema değişebilir
```

## Örnek 98 — 🧠 Akılda Kalsın

```text
Middleware'de biter
↓
Controller çalışmaz
```

## Örnek 99 — 🧠 Akılda Kalsın

```text
req.body = value
↓
next()
↓
Controller
```

## Örnek 100 — 🧠 Akılda Kalsın

```text
Joi Schema
↓
kurallar

validateBody
↓
kuralları Request akışında çalıştıran Middleware

Mongoose validation
↓
Document kuralları
```

## Örnek 101 — Sonraki Adım

```json
{
  "message": "Film bulunamadı."
}
```

## Örnek 102 — Sonraki Adım

```json
{
  "message": "Geçersiz Request Body.",
  "errors": []
}
```

## Örnek 103 — Sonraki Adım

```json
{
  "message": "Filmler getirildi.",
  "page": 1,
  "limit": 10,
  "totalItems": 0,
  "totalPages": 0,
  "hasNext": false,
  "hasPrevious": false,
  "data": []
}
```
