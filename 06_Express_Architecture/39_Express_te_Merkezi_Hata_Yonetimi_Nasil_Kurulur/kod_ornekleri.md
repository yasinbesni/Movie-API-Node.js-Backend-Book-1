# Bölüm 39 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Hata Yanıtlarını Ortak Bir Yerde Yönetmek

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

## Örnek 2 — Bildiğimiz next() Bu Kez Bir Hata Taşırsa Ne Olur?

```js
next();
```

## Örnek 3 — Bildiğimiz next() Bu Kez Bir Hata Taşırsa Ne Olur?

```text
işim bitti
↓
normal akışa devam et
```

## Örnek 4 — Bildiğimiz next() Bu Kez Bir Hata Taşırsa Ne Olur?

```js
next(error);
```

## Örnek 5 — Bildiğimiz next() Bu Kez Bir Hata Taşırsa Ne Olur?

```text
next()
↓
NORMAL AKIŞ
```

## Örnek 6 — Bildiğimiz next() Bu Kez Bir Hata Taşırsa Ne Olur?

```text
next(error)
↓
HATA AKIŞI
```

## Örnek 7 — Bildiğimiz next() Bu Kez Bir Hata Taşırsa Ne Olur?

```js
next(err);
```

## Örnek 8 — Bildiğimiz next() Bu Kez Bir Hata Taşırsa Ne Olur?

```text
boş çağrıldığında
↓
normal akışı sürdürür

hata verilerek çağrıldığında
↓
akışın yönünü değiştirir
```

## Örnek 9 — Hatayı Karşılayan Middleware

```text
Request
↓
Router
↓
Controller
↓
hata
↓
next(error)
↓
???
```

## Örnek 10 — Hatayı Karşılayan Middleware

```js
(req, res, next)
```

## Örnek 11 — Hatayı Karşılayan Middleware

```js
(error, req, res, next)
```

## Örnek 12 — Hatayı Karşılayan Middleware

```text
NORMAL MIDDLEWARE
↓
req
res
next
```

## Örnek 13 — Hatayı Karşılayan Middleware

```text
HATA MIDDLEWARE'İ
↓
error
req
res
next
```

## Örnek 14 — Hatayı Karşılayan Middleware

```js
error
```

## Örnek 15 — İlk Hata Middleware'imizi Yazalım

```js
export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "İstek gövdesi geçerli JSON olmalıdır.",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "İstek gövdesi izin verilen boyutu aşıyor.",
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: "Film bilgileri geçerli değil. Başlığı ve sayısal alanları kontrol edin.",
    });
  }

  console.error(error);

  res.status(500).json({
    message: "Sunucuda beklenmeyen bir hata oluştu.",
  });
};
```

## Örnek 16 — 1. Yanıtın Başlayıp Başlamadığını Kontrol Etmek

```js
app.get("/headers-sent-test", (req, res) => {
  console.log("Yanıttan önce:", res.headersSent);

  res.status(200).json({
    message: "Deneme yanıtı gönderildi.",
  });

  console.log("Yanıttan sonra:", res.headersSent);
});
```

## Örnek 17 — 1. Yanıtın Başlayıp Başlamadığını Kontrol Etmek

```text
Yanıttan önce: false
Yanıttan sonra: true
```

## Örnek 18 — 1. Yanıtın Başlayıp Başlamadığını Kontrol Etmek

```js
if (res.headersSent) {
  return next(error);
}
```

## Örnek 19 — 1. Yanıtın Başlayıp Başlamadığını Kontrol Etmek

```text
Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client
```

## Örnek 20 — errorHandler'ı Uygulamaya Bağlayalım

```text
src/server.js
```

## Örnek 21 — errorHandler'ı Uygulamaya Bağlayalım

```js
import { errorHandler }
  from "./middlewares/errorHandler.js";
```

## Örnek 22 — errorHandler'ı Uygulamaya Bağlayalım

```js
app.use("/movies", moviesRouter);

app.use(errorHandler);
```

## Örnek 23 — errorHandler'ı Uygulamaya Bağlayalım

```text
normal middleware'ler
↓
Router
↓
Controller
↓
hata olursa
↓
errorHandler
```

## Örnek 24 — server.js Dosyasının Güncel Hâli

```js
import express from "express";

import { errorHandler }
  from "./middlewares/errorHandler.js";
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

app.use(errorHandler);
```

## Örnek 25 — server.js Dosyasının Güncel Hâli

```text
src/middlewares/errorHandler.js
```

## Örnek 26 — server.js Dosyasının Güncel Hâli

```text
hata için ortak adres
↓
errorHandler
```

## Örnek 27 — Önce Eski Yolu Görelim: Express 5'ten Önce Ne Yapılıyordu?

```js
async (req, res) => {
  // ...
}
```

## Örnek 28 — Önce Eski Yolu Görelim: Express 5'ten Önce Ne Yapılıyordu?

```js
await Movie.find({});
```

## Örnek 29 — Önce Eski Yolu Görelim: Express 5'ten Önce Ne Yapılıyordu?

```js
export const getMovies = async (
  req,
  res,
  next,
) => {
  try {
    const movies = await Movie.find({});

    res.status(200).json({
      message: "Filmler getirildi.",
      data: movies,
    });
  } catch (error) {
    next(error);
  }
};
```

## Örnek 30 — Önce Eski Yolu Görelim: Express 5'ten Önce Ne Yapılıyordu?

```text
Movie.find({})
↓
başarılı
↓
200 Response
```

## Örnek 31 — Önce Eski Yolu Görelim: Express 5'ten Önce Ne Yapılıyordu?

```text
Movie.find({})
↓
hata
↓
catch(error)
↓
next(error)
↓
errorHandler
↓
500 Response
```

## Örnek 32 — Önce Eski Yolu Görelim: Express 5'ten Önce Ne Yapılıyordu?

```text
Controller'dan
↓
ortak hata middleware'ine
```

## Örnek 33 — Aynı Köprü Promise Yazımında Nasıl Kuruluyordu?

```js
app.get("/movies", (req, res, next) => {
  return Movie.find({})
    .then((movies) => {
      res.status(200).json({
        message: "Filmler getirildi.",
        data: movies,
      });
    })
    .catch(next);
});
```

## Örnek 34 — Aynı Köprü Promise Yazımında Nasıl Kuruluyordu?

```js
.catch(next);
```

## Örnek 35 — Aynı Köprü Promise Yazımında Nasıl Kuruluyordu?

```text
Promise hata verdi
↓
catch
↓
next(error)
↓
Express hata akışı
```

## Örnek 36 — Aynı Köprü Promise Yazımında Nasıl Kuruluyordu?

```text
asenkron hata
↓
kendimiz yakala
↓
next(error)
↓
errorHandler
```

## Örnek 37 — Express 4’te Tekrarlanan Hata Aktarımı

```text
getMovies
↓
try/catch
↓
next(error)

getMovieById
↓
try/catch
↓
next(error)

createMovie
↓
try/catch
↓
next(error)
```

## Örnek 38 — ctrlWrapper ile Ortak Hata Aktarımı

```text
ctrl
↓
Controller

wrapper
↓
saran yapı
```

## Örnek 39 — ctrlWrapper ile Ortak Hata Aktarımı

```js
export const ctrlWrapper = (controller) => {
  return async (req, res, next) => {
    try {
      await controller(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};
```

## Örnek 40 — ctrlWrapper ile Ortak Hata Aktarımı

```text
Controller'ı çalıştır
↓
hata olursa yakala
↓
next(error)
```

## Örnek 41 — 1. Bir Controller Alıyor

```js
(controller) => {
```

## Örnek 42 — 1. Bir Controller Alıyor

```js
ctrlWrapper(getMovies)
```

## Örnek 43 — 2. Yeni Bir Middleware Döndürüyor

```js
return async (req, res, next) => {
  // ...
};
```

## Örnek 44 — 3. Asıl Controller'ı Çalıştırıyor

```js
await controller(req, res, next);
```

## Örnek 45 — 3. Asıl Controller'ı Çalıştırıyor

```js
await getMovies(req, res, next);
```

## Örnek 46 — 4. Hata Olursa next(error) Çağırıyor

```js
try {
  await controller(req, res, next);
} catch (error) {
  next(error);
}
```

## Örnek 47 — 4. Hata Olursa next(error) Çağırıyor

```text
Controller çalışır
↓
başarılıysa
↓
normal Response

hata olursa
↓
catch
↓
next(error)
↓
errorHandler
```

## Örnek 48 — Router'da ctrlWrapper Nasıl Kullanılırdı?

```js
router.get("/", getMovies);
```

## Örnek 49 — Router'da ctrlWrapper Nasıl Kullanılırdı?

```js
router.get(
  "/",
  ctrlWrapper(getMovies),
);
```

## Örnek 50 — Router'da ctrlWrapper Nasıl Kullanılırdı?

```text
GET /
↓
ctrlWrapper(getMovies)
↓
getMovies çalışır
↓
başarılıysa Response

hata olursa
↓
wrapper catch
↓
next(error)
↓
errorHandler
```

## Örnek 51 — Router'da ctrlWrapper Nasıl Kullanılırdı?

```text
try/catch + next(error)
```

## Örnek 52 — Express 5’te Otomatik Hata Aktarımı

```js
export const getMovies = async (req, res) => {
  const movies = await Movie.find({});

  res.status(200).json({
    message: "Filmler getirildi.",
    data: movies,
  });
};
```

## Örnek 53 — Express 5’te Otomatik Hata Aktarımı

```js
await Movie.find({});
```

## Örnek 54 — Express 5’te Otomatik Hata Aktarımı

```js
try {
  // ...
} catch (error) {
  next(error);
}
```

## Örnek 55 — Express 5’te Otomatik Hata Aktarımı

```text
EXPRESS 4

async Controller
↓
hata
↓
catch
↓
next(error)
↓
errorHandler
```

## Örnek 56 — Express 5’te Otomatik Hata Aktarımı

```text
EXPRESS 5

async Controller
↓
hata
↓
Promise reddedildi
↓
Express otomatik aktarır
↓
errorHandler
```

## Örnek 57 — Kullanılan Sürümleri Doğrulayalım

```bash
node -v
npm ls express mongoose
```

## Örnek 58 — Express Sürümünü Güncellemek

```bash
npm install express@5
npm ls express
```

## Örnek 59 — Burada İnce Bir Nokta Var: Express 5 Her Asenkron Hatayı Görür mü?

```text
Hayır.
```

## Örnek 60 — Burada İnce Bir Nokta Var: Express 5 Her Asenkron Hatayı Görür mü?

```text
Express'in çalıştırdığı handler
↓
handler bir Promise döndürüyor
↓
o Promise reddediliyor
↓
Express bunu görüyor
↓
hatayı errorHandler'a aktarıyor
```

## Örnek 61 — 1. await Edilen İşlem Hata Verirse — Express Zincirin İçinde

```js
const movies = await Movie.find({});
```

## Örnek 62 — 1. await Edilen İşlem Hata Verirse — Express Zincirin İçinde

```text
Movie.find({})
↓
Promise reddedildi
↓
await bu hatayı async getMovies'a taşıdı
↓
getMovies'ın döndürdüğü Promise reddedildi
↓
Express 5 bunu gördü
↓
hata akışı
↓
errorHandler
```

## Örnek 63 — 1. await Edilen İşlem Hata Verirse — Express Zincirin İçinde

```js
try {
  // ...
} catch (error) {
  next(error);
}
```

## Örnek 64 — 1. await Edilen İşlem Hata Verirse — Express Zincirin İçinde

```text
await edilen Promise
↓
hata
↓
async handler'ın Promise'i reddedilir
↓
Express 5 görür
```

## Örnek 65 — 2. async Fonksiyon İçinde throw Kullanırsak — Express Yine Haberdar

```js
export const getMovies = async (req, res) => {
  throw new Error("Test hatası");
};
```

## Örnek 66 — 2. async Fonksiyon İçinde throw Kullanırsak — Express Yine Haberdar

```text
async getMovies
↓
throw new Error(...)
↓
getMovies'in Promise'i reddedilir
↓
Express 5 hata akışına aktarır
↓
errorHandler çalışır
```

## Örnek 67 — 2. async Fonksiyon İçinde throw Kullanırsak — Express Yine Haberdar

```text
GET /movies
↓
filmleri getir
```

## Örnek 68 — 3. Promise'i return Edersek — Express'e Teslim Etmiş Oluruz

```js
app.get("/test", (req, res) => {
  return Promise.resolve()
    .then(() => {
      throw new Error("Test hatası");
    });
});
```

## Örnek 69 — 3. Promise'i return Edersek — Express'e Teslim Etmiş Oluruz

```js
return
```

## Örnek 70 — 3. Promise'i return Edersek — Express'e Teslim Etmiş Oluruz

```text
handler
↓
Promise'i return etti
↓
Promise reddedildi
↓
Express 5 reddedilmeyi gördü
↓
hata akışı
```

## Örnek 71 — 4. Promise'i Ne await Ne de return Edersek?

```js
app.get("/test", (req, res, next) => {
  Promise.resolve()
    .then(() => {
      throw new Error("Test hatası");
    })
    .catch(next);
});
```

## Örnek 72 — 4. Promise'i Ne await Ne de return Edersek?

```text
handler tarafından return edilmiyor
```

## Örnek 73 — 4. Promise'i Ne await Ne de return Edersek?

```text
await edilmiyor
```

## Örnek 74 — 4. Promise'i Ne await Ne de return Edersek?

```js
.catch(next);
```

## Örnek 75 — 4. Promise'i Ne await Ne de return Edersek?

```text
ayrı Promise başladı
↓
Promise reddedildi
↓
Express bunu dönen Promise olarak takip etmiyor
↓
.catch(next)
↓
hatayı Express'e biz verdik
↓
errorHandler
```

## Örnek 76 — 4. Promise'i Ne await Ne de return Edersek?

```js
.catch(next);
```

## Örnek 77 — someAsyncOperation() Neden Promise Döndürüyor?

```js
const someAsyncOperation = () => {
  return Promise.reject(new Error("Test hatası"));
};
```

## Örnek 78 — someAsyncOperation() Neden Promise Döndürüyor?

```text
someAsyncOperation
↓
bir fonksiyon
```

## Örnek 79 — someAsyncOperation() Neden Promise Döndürüyor?

```js
someAsyncOperation();
```

## Örnek 80 — someAsyncOperation() Neden Promise Döndürüyor?

```js
Promise.reject(...)
```

## Örnek 81 — someAsyncOperation() Neden Promise Döndürüyor?

```text
someAsyncOperation
↓
fonksiyon

someAsyncOperation()
↓
fonksiyon çalışır

Promise.reject(...)
↓
Promise oluşur

sonuç
↓
someAsyncOperation() bir Promise döndürür
```

## Örnek 82 — someAsyncOperation() Neden Promise Döndürüyor?

```js
someAsyncOperation()
  .catch(...);
```

## Örnek 83 — someAsyncOperation() Neden Promise Döndürüyor?

```text
someAsyncOperation()
↓
Promise
```

## Örnek 84 — Tek Kuralımızı Yeniden Kullanalım

```text
EVET
```

## Örnek 85 — Tek Kuralımızı Yeniden Kullanalım

```js
app.get("/test", async (req, res) => {
  await someAsyncOperation();
});
```

## Örnek 86 — Tek Kuralımızı Yeniden Kullanalım

```js
app.get("/test", (req, res) => {
  return someAsyncOperation();
});
```

## Örnek 87 — Tek Kuralımızı Yeniden Kullanalım

```text
HAYIR
```

## Örnek 88 — Tek Kuralımızı Yeniden Kullanalım

```js
next(error);
```

## Örnek 89 — Tek Kuralımızı Yeniden Kullanalım

```js
.catch(next);
```

## Örnek 90 — Express 5 otomatik aktarır

```js
app.get("/test", async (req, res) => {
  await someAsyncOperation();
});
```

## Örnek 91 — Express 5 otomatik aktarır

```text
async handler
↓
Promise döndürür
↓
await edilen hata
↓
handler Promise'i reddedilir
↓
Express görür
```

## Örnek 92 — Express 5 yine otomatik aktarır

```js
app.get("/test", (req, res) => {
  return someAsyncOperation();
});
```

## Örnek 93 — Express 5 yine otomatik aktarır

```text
Promise return edildi
↓
Express takip edebilir
```

## Örnek 94 — Hatayı kendimiz aktarıyoruz

```js
app.get("/test", (req, res, next) => {
  someAsyncOperation()
    .catch(next);
});
```

## Örnek 95 — Hatayı kendimiz aktarıyoruz

```text
someAsyncOperation()
↓
Promise döner
```

## Örnek 96 — Hatayı kendimiz aktarıyoruz

```js
return someAsyncOperation();
```

## Örnek 97 — Hatayı kendimiz aktarıyoruz

```text
Promise oluştu
↓
ama handler'ın return değeri olmadı
```

## Örnek 98 — Hatayı kendimiz aktarıyoruz

```js
.catch(next);
```

## Örnek 99 — Hatayı kendimiz aktarıyoruz

```text
Promise reddedilirse
↓
hatayı next'e ver
↓
Express hata akışına geçsin
```

## Örnek 100 — Hatayı kendimiz aktarıyoruz

```text
someAsyncOperation fonksiyonuna
```

## Örnek 101 — Hatayı kendimiz aktarıyoruz

```text
someAsyncOperation() çağrısından
dönen Promise'e
```

## Örnek 102 — O Hâlde "Express 5 Asenkron Hataları Yakalar" Cümlesini Nasıl Okuyacağız?

```text
Express 5
↓
Express handler'ının döndürdüğü Promise
↓
reject olursa
↓
next(error) çağrılmış gibi
hata akışına aktarır
```

## Örnek 103 — O Hâlde "Express 5 Asenkron Hataları Yakalar" Cümlesini Nasıl Okuyacağız?

```text
uygulamanın herhangi bir yerinde
herhangi bir zamanda
bir asenkron hata oluştu
↓
Express 5 mutlaka yakalar
```

## Örnek 104 — O Hâlde "Express 5 Asenkron Hataları Yakalar" Cümlesini Nasıl Okuyacağız?

```text
Express Promise'i GÖRÜYOR mu?
↓
EVET
↓
reddedilmeyi hata akışına aktarır

Express Promise'i GÖRMÜYOR mu?
↓
EVET
↓
hatayı next(error)
veya .catch(next)
ile biz ulaştırırız
```

## Örnek 105 — Şimdi Baştaki Tekrarın Neden Kaybolduğunu Görebiliriz

```js
export const getMovies = async (req, res) => {
  const movies = await Movie.find({});

  res.status(200).json({
    message: "Filmler getirildi.",
    data: movies,
  });
};
```

## Örnek 106 — Şimdi Baştaki Tekrarın Neden Kaybolduğunu Görebiliriz

```text
try yok
catch yok
next(error) yok
```

## Örnek 107 — Şimdi Baştaki Tekrarın Neden Kaybolduğunu Görebiliriz

```text
getMovies
↓
Promise reddedildi
↓
Express 5
↓
errorHandler
↓
500 Response
```

## Örnek 108 — Her Sorun errorHandler'a mı Gitmeli? 400 ve 404 Neden Kalıyor?

```js
if (!mongoose.isObjectIdOrHexString(movieId)) {
  return res.status(400).json({
    message: "Geçersiz film kimliği.",
  });
}
```

## Örnek 109 — Her Sorun errorHandler'a mı Gitmeli? 400 ve 404 Neden Kalıyor?

```text
400 Bad Request
```

## Örnek 110 — Her Sorun errorHandler'a mı Gitmeli? 400 ve 404 Neden Kalıyor?

```js
if (movie === null) {
  return res.status(404).json({
    message: "Film bulunamadı.",
  });
}
```

## Örnek 111 — Her Sorun errorHandler'a mı Gitmeli? 400 ve 404 Neden Kalıyor?

```text
404 Not Found
```

## Örnek 112 — Her Sorun errorHandler'a mı Gitmeli? 400 ve 404 Neden Kalıyor?

```text
beklenmeyen teknik hata
↓
Express hata akışı
↓
errorHandler
↓
500
```

## Örnek 113 — Her Sorun errorHandler'a mı Gitmeli? 400 ve 404 Neden Kalıyor?

```text
GEÇERSİZ İSTEK
↓
Controller
↓
400
```

## Örnek 114 — Her Sorun errorHandler'a mı Gitmeli? 400 ve 404 Neden Kalıyor?

```text
FİLM YOK
↓
Controller
↓
404
```

## Örnek 115 — Her Sorun errorHandler'a mı Gitmeli? 400 ve 404 Neden Kalıyor?

```text
BEKLENMEYEN HATA
↓
errorHandler
↓
500
```

## Örnek 116 — Controller Dosyasının Güncel Hâli

```js
import mongoose from "mongoose";

import { Movie } from "../db/models/movie.js";

export const getMovies = async (req, res) => {
  const movies = await Movie.find({});

  res.status(200).json({
    message: "Filmler getirildi.",
    data: movies,
  });
};

export const getMovieById = async (req, res) => {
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
};

export const createMovie = async (req, res) => {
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
};

export const updateMovieById = async (req, res) => {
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
};

export const deleteMovieById = async (req, res) => {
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
};
```

## Örnek 117 — Controller Dosyasının Güncel Hâli

```text
asıl işlem
↓
try/catch
↓
500 yönetimi
```

## Örnek 118 — next(error) Artık Gereksiz mi?

```text
next()
↓
normal akış
```

## Örnek 119 — next(error) Artık Gereksiz mi?

```text
next(error)
↓
hata akışı
```

## Örnek 120 — next(error) Artık Gereksiz mi?

```text
Express 5 + reddedilen handler Promise'i
↓
Express otomatik aktarır
```

## Örnek 121 — try/catch Artık Kullanılmayacak mı?

```js
try {
  await someAsyncOperation();
} catch (error) {
  next(error);
}
```

## Örnek 122 — Proje Yapımız Şimdi Nasıl?

```text
src
├── controllers
│   └── movies.js
├── db
│   ├── initMongoConnection.js
│   └── models
│       └── movie.js
├── middlewares
│   ├── errorHandler.js
│   └── requestLogger.js
├── routers
│   └── movies.js
├── index.js
└── server.js
```

## Örnek 123 — Proje Yapımız Şimdi Nasıl?

```text
Request
↓
requestLogger
↓
Router
↓
Controller
↓
başarılıysa Response

beklenmeyen hata varsa
↓
errorHandler
↓
500 Response
```

## Örnek 124 — 🧠 Akılda Kalsın

```js
next();
```

## Örnek 125 — 🧠 Akılda Kalsın

```js
next(error);
```

## Örnek 126 — 🧠 Akılda Kalsın

```js
(error, req, res, next)
```

## Örnek 127 — 🧠 Akılda Kalsın

```text
Express'in çalıştırdığı handler
↓
Promise döndürür
↓
Promise reddedilir
↓
Express hatayı errorHandler'a aktarır
```

## Örnek 128 — 🧠 Akılda Kalsın

```text
geçersiz istek → 400
kaynak bulunamadı → 404
beklenmeyen teknik hata → errorHandler → 500
```
