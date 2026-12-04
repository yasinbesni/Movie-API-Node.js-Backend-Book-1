# Bölüm 38 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Middleware’i Router–Controller Düzenine Yerleştirmek

```text
Request
↓
middleware
↓
next()
↓
sonraki işlem
```

## Örnek 2 — Middleware’i Router–Controller Düzenine Yerleştirmek

```js
app.use(express.json());
```

## Örnek 3 — Middleware’i Router–Controller Düzenine Yerleştirmek

```text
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

## Örnek 4 — Aynı İşi Her Controller'a Yazmak İster miyiz?

```text
GET /movies
POST /movies
PATCH /movies/...
```

## Örnek 5 — Aynı İşi Her Controller'a Yazmak İster miyiz?

```text
getMovies
↓
log yaz

createMovie
↓
log yaz

updateMovieById
↓
log yaz
```

## Örnek 6 — requestLogger Middleware'ini Ayrı Bir Dosyaya Taşıyalım

```text
src/middlewares
```

## Örnek 7 — requestLogger Middleware'ini Ayrı Bir Dosyaya Taşıyalım

```text
src/middlewares/requestLogger.js
```

## Örnek 8 — requestLogger Middleware'ini Ayrı Bir Dosyaya Taşıyalım

```js
export const requestLogger = (
  req,
  res,
  next,
) => {
  console.log(`${req.method} ${req.originalUrl}`);

  next();
};
```

## Örnek 9 — requestLogger Middleware'ini Ayrı Bir Dosyaya Taşıyalım

```text
ortak işi yap
↓
next()
↓
akış devam etsin
```

## Örnek 10 — requestLogger'ı server.js İçinde Kullanalım

```text
src/server.js
```

## Örnek 11 — requestLogger'ı server.js İçinde Kullanalım

```js
import { requestLogger }
  from "./middlewares/requestLogger.js";
```

## Örnek 12 — requestLogger'ı server.js İçinde Kullanalım

```js
app.use(requestLogger);
```

## Örnek 13 — requestLogger'ı server.js İçinde Kullanalım

```js
import express from "express";

import { requestLogger }
  from "./middlewares/requestLogger.js";
import moviesRouter from "./routers/movies.js";

export const app = express();

app.use(requestLogger);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});

app.use("/movies", moviesRouter);
```

## Örnek 14 — requestLogger'ı server.js İçinde Kullanalım

```text
GET /movies
↓
requestLogger
↓
express.json()
↓
next()
↓
moviesRouter
↓
getMovies Controller
↓
MongoDB
↓
Response
```

## Örnek 15 — Neden requestLogger Controller'ın İçinde Değil?

```text
Bu Route'un asıl işi ne?
```

## Örnek 16 — Neden requestLogger Controller'ın İçinde Değil?

```text
GET /movies
↓
filmleri getir
```

## Örnek 17 — Neden requestLogger Controller'ın İçinde Değil?

```text
Request yolculuğu sırasında
hangi ortak iş yapılacak?
```

## Örnek 18 — Neden requestLogger Controller'ın İçinde Değil?

```text
Request geldi
↓
log yaz
↓
devam et
```

## Örnek 19 — Neden requestLogger Controller'ın İçinde Değil?

```text
Controller
↓
asıl işlem yapılacak?
```

## Örnek 20 — Neden requestLogger Controller'ın İçinde Değil?

```text
Middleware
↓
arada hangi ortak iş yapılacak?
```

## Örnek 21 — Router'ın Görevi de Değişmedi

```text
HTTP yöntemi + yol
↓
hangi Controller?
```

## Örnek 22 — Router'ın Görevi de Değişmedi

```js
router.get("/", getMovies);
```

## Örnek 23 — Router'ın Görevi de Değişmedi

```text
GET /
↓
getMovies
```

## Örnek 24 — Router'ın Görevi de Değişmedi

```text
MIDDLEWARE
İsteği loglar ve next() ile akışı devreder.
↓
ROUTER
GET isteğini ilgili Route ile eşleştirir.
↓
CONTROLLER
Film listesini getirir ve yanıtı gönderir.
```

## Örnek 25 — 1. Uygulama Genelinde Kullanmak

```js
app.use(requestLogger);
```

## Örnek 26 — 2. Belirli Bir Başlangıç Yolunda Kullanmak

```js
app.use("/movies", requestLogger);
```

## Örnek 27 — 2. Belirli Bir Başlangıç Yolunda Kullanmak

```text
GET /movies
PATCH /movies/:movieId
DELETE /movies/:movieId
↓
requestLogger çalışır
```

## Örnek 28 — 2. Belirli Bir Başlangıç Yolunda Kullanmak

```text
GET /
```

## Örnek 29 — 3. Yalnızca Belirli Bir Route'ta Kullanmak

```text
src/routers/movies.js
```

## Örnek 30 — 3. Yalnızca Belirli Bir Route'ta Kullanmak

```js
import { requestLogger }
  from "../middlewares/requestLogger.js";
```

## Örnek 31 — 3. Yalnızca Belirli Bir Route'ta Kullanmak

```js
router.get(
  "/",
  requestLogger,
  getMovies,
);
```

## Örnek 32 — 3. Yalnızca Belirli Bir Route'ta Kullanmak

```text
GET /
↓
requestLogger
↓
next()
↓
getMovies
```

## Örnek 33 — 3. Yalnızca Belirli Bir Route'ta Kullanmak

```text
requestLogger
```

## Örnek 34 — 3. Yalnızca Belirli Bir Route'ta Kullanmak

```text
getMovies
```

## Örnek 35 — Üç Kullanımı Tek Bakışta Görelim

```text
app.use(requestLogger)
↓
uygulama genelindeki akış
```

## Örnek 36 — Üç Kullanımı Tek Bakışta Görelim

```text
app.use("/movies", requestLogger)
↓
/movies ile başlayan akış
```

## Örnek 37 — Üç Kullanımı Tek Bakışta Görelim

```text
router.get("/", requestLogger, getMovies)
↓
yalnızca belirli Route
```

## Örnek 38 — Üç Kullanımı Tek Bakışta Görelim

```text
nerede kullanacağız?
```

## Örnek 39 — Sıra Neden Hâlâ Önemli?

```js
app.use(requestLogger);
app.use("/movies", moviesRouter);
```

## Örnek 40 — Sıra Neden Hâlâ Önemli?

```text
Request
↓
requestLogger
↓
moviesRouter
```

## Örnek 41 — Sıra Neden Hâlâ Önemli?

```js
app.use("/movies", moviesRouter);
app.use(requestLogger);
```

## Örnek 42 — Sıra Neden Hâlâ Önemli?

```text
hangi middleware?
```

## Örnek 43 — Sıra Neden Hâlâ Önemli?

```text
hangi sırada?
```

## Örnek 44 — Response Gönderilirse Ne Oluyordu?

```text
işini yap
↓
next()
↓
devam et
```

## Örnek 45 — Response Gönderilirse Ne Oluyordu?

```text
Response gönder
↓
akışı burada bitir
```

## Örnek 46 — Middleware Dosyasının Projedeki Yeri

```text
src
├── controllers
│   └── movies.js
├── db
│   ├── initMongoConnection.js
│   └── models
│       └── movie.js
├── middlewares
│   └── requestLogger.js
├── routers
│   └── movies.js
├── index.js
└── server.js
```

## Örnek 47 — Middleware Dosyasının Projedeki Yeri

```text
profesyonel projelerde olur
```

## Örnek 48 — GET /movies Artık Hangi Yoldan Geçiyor?

```text
GET /movies
↓
src/server.js
↓
requestLogger
↓
express.json()
↓
next()
↓
src/routers/movies.js
↓
router.get("/", getMovies)
↓
src/controllers/movies.js
↓
getMovies
↓
Movie Model
↓
MongoDB
↓
200 Response
```

## Örnek 49 — Ortak Hata Yönetimine Hazırlık

```text
getMovies
↓
try/catch

getMovieById
↓
try/catch

createMovie
↓
try/catch

updateMovieById
↓
try/catch

deleteMovieById
↓
try/catch
```

## Örnek 50 — Ortak Hata Yönetimine Hazırlık

```text
Request akışının arasında
çalışabildiğini
```

## Örnek 51 — 🧠 Akılda Kalsın

```text
Middleware
↓
Request akışında ortak iş
```

## Örnek 52 — 🧠 Akılda Kalsın

```text
Router
↓
hedef Controller'ı seç
```

## Örnek 53 — 🧠 Akılda Kalsın

```text
Controller
↓
asıl işlemi yürüt
```

## Örnek 54 — 🧠 Akılda Kalsın

```text
app.use(middleware)
↓
genel
```

## Örnek 55 — 🧠 Akılda Kalsın

```text
app.use("/movies", middleware)
↓
belirli başlangıç yolu
```

## Örnek 56 — 🧠 Akılda Kalsın

```text
router.get("/", middleware, controller)
↓
belirli Route
```
