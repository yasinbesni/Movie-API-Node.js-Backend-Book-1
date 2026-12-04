# Bölüm 19 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Request Route'a Ulaşmadan Önce Ne Olur?

```js
app.use(express.json());
```

## Örnek 2 — Request Route'a Ulaşmadan Önce Ne Olur?

```js
req.body
```

## Örnek 3 — Request Route'a Ulaşmadan Önce Ne Olur?

```text
Postman
↓
JSON Body içeren Request
↓
express.json()
↓
req.body
↓
Route
↓
Response
```

## Örnek 4 — Request Route'a Ulaşmadan Önce Ne Olur?

```js
express.json()
```

## Örnek 5 — Request Route'a Ulaşmadan Önce Ne Olur?

```text
middleware
```

## Örnek 6 — Middleware Nedir?

```text
Request gelir.
↓
Middleware çalışır.
↓
Request üzerinde bir işlem yapılabilir.
↓
Akış devam eder.
↓
Route çalışır.
↓
Response gönderilir.
```

## Örnek 7 — Middleware Nedir?

```text
Request hakkında bilgi okuyabilir,

Request üzerinde işlem yapabilir,

bazı kontroller gerçekleştirebilir,

Response gönderebilir,

veya akışı sonraki adıma bırakabilir.
```

## Örnek 8 — Middleware Nedir?

```text
bilet kontrolünden,

güvenlik kontrolünden,

ve yönlendirme noktasından
```

## Örnek 9 — Middleware Nedir?

```text
Request
↓
Middleware
↓
Middleware
↓
Route
↓
Response
```

## Örnek 10 — İlk Middleware'imizi Oluşturalım

```js
app.use((req, res, next) => {
  console.log("Yeni bir Request geldi.");

  next();
});
```

## Örnek 11 — İlk Middleware'imizi Oluşturalım

```js
import express from "express";

const app = express();

app.use((req, res, next) => {
  console.log("Yeni bir Request geldi.");
  next();
});

app.use(express.json());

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
  const movie = req.body;

  res.json({
    message: "Film bilgileri alındı.",
    data: movie,
  });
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
```

## Örnek 12 — İlk Middleware'imizi Oluşturalım

```bash
npm run dev
```

## Örnek 13 — İlk Middleware'imizi Oluşturalım

```text
http://localhost:3000/movies
```

## Örnek 14 — İlk Middleware'imizi Oluşturalım

```text
Yeni bir Request geldi.
```

## Örnek 15 — İlk Middleware'imizi Oluşturalım

```text
Filmler görüntüleniyor.
```

## Örnek 16 — İlk Middleware'imizi Oluşturalım

```text
Request
↓
Middleware çalıştı.
↓
Terminale mesaj yazıldı.
↓
Route çalıştı.
↓
Response gönderildi.
```

## Örnek 17 — İlk Middleware'imizi Oluşturalım

```js
next
```

## Örnek 18 — next() Ne İşe Yarar?

```js
(req, res, next) => {
  console.log("Yeni bir Request geldi.");

  next();
}
```

## Örnek 19 — next() Ne İşe Yarar?

```js
req
```

## Örnek 20 — next() Ne İşe Yarar?

```js
res
```

## Örnek 21 — next() Ne İşe Yarar?

```js
next
```

## Örnek 22 — next() Ne İşe Yarar?

```js
next();
```

## Örnek 23 — next() Ne İşe Yarar?

```text
Bu middleware'in işi tamamlandı.
↓
Akışa devam et.
```

## Örnek 24 — next() Ne İşe Yarar?

```text
başka bir middleware

veya

eşleşen Route
```

## Örnek 25 — next() Ne İşe Yarar?

```text
GET /movies
↓
Middleware
↓
next()
↓
app.get("/movies")
↓
Response
```

## Örnek 26 — next() Çağrılmazsa Ne Olur?

```js
app.use((req, res, next) => {
  console.log("Yeni bir Request geldi.");
});
```

## Örnek 27 — next() Çağrılmazsa Ne Olur?

```js
next();
```

## Örnek 28 — next() Çağrılmazsa Ne Olur?

```js
res.send()
```

## Örnek 29 — next() Çağrılmazsa Ne Olur?

```text
Request
↓
Middleware
↓
Akış burada kalır.
```

## Örnek 30 — next() Çağrılmazsa Ne Olur?

```text
1
next()
↓
Akışı devam ettir.

veya

2
Response gönder.
↓
Request'i burada sonuçlandır.
```

## Örnek 31 — next() Çağrılmazsa Ne Olur?

```js
app.use((req, res, next) => {
  res.send("Request burada sonlandırıldı.");
});
```

## Örnek 32 — next() Çağrılmazsa Ne Olur?

```js
next();
```

## Örnek 33 — next() Çağrılmazsa Ne Olur?

```text
Middleware
↓
next()
↓
Akış devam eder.
```

## Örnek 34 — next() Çağrılmazsa Ne Olur?

```text
Middleware
↓
Response gönderir.
↓
Akış burada sonuçlanır.
```

## Örnek 35 — next() Çağrılmazsa Ne Olur?

```text
ne next() çağırır

ne de Response gönderirse
```

## Örnek 36 — Middleware'lerin Sırası Neden Önemlidir?

```js
app.use((req, res, next) => {
  console.log("Middleware çalıştı.");
  next();
});

app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 37 — Middleware'lerin Sırası Neden Önemlidir?

```text
Request
↓
Middleware
↓
Route
↓
Response
```

## Örnek 38 — Middleware'lerin Sırası Neden Önemlidir?

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});

app.use((req, res, next) => {
  console.log("Middleware çalıştı.");
  next();
});
```

## Örnek 39 — Middleware'lerin Sırası Neden Önemlidir?

```js
res.send("Filmler görüntüleniyor.");
```

## Örnek 40 — Middleware'lerin Sırası Neden Önemlidir?

```text
Kod sırası
↓
Request'in hangi yapılardan
geçeceğini etkileyebilir.
```

## Örnek 41 — Middleware'lerin Sırası Neden Önemlidir?

```js
app.use(express.json());
```

## Örnek 42 — Bir Middleware Bütün Request'lerde Çalışabilir mi?

```js
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);

  next();
});
```

## Örnek 43 — Bir Middleware Bütün Request'lerde Çalışabilir mi?

```text
GET /movies
POST /movies
GET /about
```

## Örnek 44 — Bir Middleware Bütün Request'lerde Çalışabilir mi?

```text
GET /movies
POST /movies
GET /about
```

## Örnek 45 — Bir Middleware Bütün Request'lerde Çalışabilir mi?

```js
app.get("/movies", (req, res) => {
  console.log("Request geldi.");
  res.send("Filmler görüntüleniyor.");
});

app.get("/about", (req, res) => {
  console.log("Request geldi.");
  res.send("Uygulama hakkında bilgiler");
});
```

## Örnek 46 — Bir Middleware Bütün Request'lerde Çalışabilir mi?

```js
app.use((req, res, next) => {
  console.log("Request geldi.");
  next();
});
```

## Örnek 47 — Bir Middleware Bütün Request'lerde Çalışabilir mi?

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});

app.get("/about", (req, res) => {
  res.send("Uygulama hakkında bilgiler");
});
```

## Örnek 48 — Middleware'i Belirli Bir Route'ta Kullanabilir miyiz?

```js
const logMovieRequest = (req, res, next) => {
  console.log("Movies Route'una Request geldi.");

  next();
};
```

## Örnek 49 — Middleware'i Belirli Bir Route'ta Kullanabilir miyiz?

```js
app.get(
  "/movies",
  logMovieRequest,
  (req, res) => {
    res.send("Filmler görüntüleniyor.");
  },
);
```

## Örnek 50 — Middleware'i Belirli Bir Route'ta Kullanabilir miyiz?

```text
GET /movies
↓
logMovieRequest
↓
next()
↓
Route handler
↓
Response
```

## Örnek 51 — Middleware'i Belirli Bir Route'ta Kullanabilir miyiz?

```js
app.get("/about", (req, res) => {
  res.send("Uygulama hakkında bilgiler");
});
```

## Örnek 52 — Middleware'i Belirli Bir Route'ta Kullanabilir miyiz?

```text
app.use(middleware)
↓
Middleware'i genel akışa ekleyebilir.

Route içinde middleware
↓
Belirli bir Route'un akışına eklenebilir.
```

## Örnek 53 — express.json() Neden Bir Middleware'dir?

```js
app.use(express.json());
```

## Örnek 54 — express.json() Neden Bir Middleware'dir?

```js
express.json()
```

## Örnek 55 — express.json() Neden Bir Middleware'dir?

```js
req.body
```

## Örnek 56 — express.json() Neden Bir Middleware'dir?

```text
JSON Body içeren Request
↓
express.json()
↓
Body işlenir.
↓
req.body hazırlanır.
↓
next adım
↓
Route
```

## Örnek 57 — express.json() Neden Bir Middleware'dir?

```js
app.use(express.json());

app.post("/movies", (req, res) => {
  console.log(req.body);

  res.json({
    message: "Film bilgileri alındı.",
    data: req.body,
  });
});
```

## Örnek 58 — express.json() Neden Bir Middleware'dir?

```js
app.use(express.json());
```

## Örnek 59 — express.json() Neden Bir Middleware'dir?

```text
app.use(...)
↓
Middleware'i uygulama akışına ekle.

express.json()
↓
JSON Body'yi işleyen hazır middleware.
```

## Örnek 60 — express.json() Neden Bir Middleware'dir?

```text
Request
↓
Middleware
↓
Route
↓
Response
```

## Örnek 61 — express.json() Neden Bir Middleware'dir?

```text
Request üzerinde işlem yapabilir,

akışı next() ile devam ettirebilir,

veya gerektiğinde Response göndererek
akışı sonlandırabilir.
```

## Örnek 62 — Birlikte Deneyelim

```js
import express from "express";

const app = express();

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.use(express.json());

const logMovieRequest = (req, res, next) => {
  console.log("Movies Route'una Request geldi.");
  next();
};

app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});

app.get("/movies", logMovieRequest, (req, res) => {
  res.send("Filmler görüntüleniyor.");
});

app.get("/about", (req, res) => {
  res.send("Uygulama hakkında bilgiler");
});

app.get("/contact", (req, res) => {
  res.send("İletişim bilgileri");
});

app.post("/movies", (req, res) => {
  const movie = req.body;

  res.json({
    message: "Film bilgileri alındı.",
    data: movie,
  });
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
```

## Örnek 63 — Bölüm Özeti

```js
app.use((req, res, next) => {
  console.log("Yeni bir Request geldi.");

  next();
});
```

## Örnek 64 — Bölüm Özeti

```text
Akışı bir sonraki uygun
middleware veya Route handler'a
devam ettirdiğini
```

## Örnek 65 — Bölüm Özeti

```text
next() çağırabileceğini

veya

Response göndererek
Request'i sonuçlandırabileceğini
```

## Örnek 66 — Bölüm Özeti

```text
Request
↓
Kodda önce karşılaştığı uygun yapı
↓
Sonraki uygun yapı
↓
Response
```

## Örnek 67 — Bölüm Özeti

```js
app.use(middleware);
```

## Örnek 68 — Bölüm Özeti

```js
express.json()
```

## Örnek 69 — Bölüm Özeti

```js
req.body
```

## Örnek 70 — Sonraki Adım

```text
Request
↓
Middleware
↓
Route
↓
Response
```

## Örnek 71 — Sonraki Adım

```json
{
  "title": "Interstellar",
  "releaseYear": 2014
}
```

## Örnek 72 — Sonraki Adım

```text
Request ile veri gelir.
↓
Backend veriyi işler.
↓
?
↓
Veri daha sonra tekrar kullanılabilmeli.
```

## Örnek 73 — Sonraki Adım

```text
Veritabanı
```
