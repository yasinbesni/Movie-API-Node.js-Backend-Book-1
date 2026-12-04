# Bölüm 18 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Bir Request Yalnızca Yöntem ve Yoldan mı Oluşur?

```text
POST /movies
```

## Örnek 2 — Bir Request Yalnızca Yöntem ve Yoldan mı Oluşur?

```js
app.post("/movies", (req, res) => {
  res.send("Yeni film ekleme isteği alındı.");
});
```

## Örnek 3 — Bir Request Yalnızca Yöntem ve Yoldan mı Oluşur?

```text
POST
↓
Yeni bir veri oluşturulmak isteniyor.

/movies
↓
İşlem filmler üzerinde yapılacak.
```

## Örnek 4 — Bir Request Yalnızca Yöntem ve Yoldan mı Oluşur?

```text
Başlık

Yayın yılı

Tür

Puan
```

## Örnek 5 — Bir Request Yalnızca Yöntem ve Yoldan mı Oluşur?

```text
POST /movies
```

## Örnek 6 — Bir Request Yalnızca Yöntem ve Yoldan mı Oluşur?

```text
HTTP yöntemi
↓
Ne yapılacak?

Route yolu
↓
Hangi kaynak üzerinde yapılacak?
```

## Örnek 7 — Bir Request Yalnızca Yöntem ve Yoldan mı Oluşur?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": "Science Fiction",
  "rating": 8.7
}
```

## Örnek 8 — Bir Request Yalnızca Yöntem ve Yoldan mı Oluşur?

```text
POST /movies
↓
Yeni film oluşturmak istiyorum.

Film bilgileri
↓
Hangi filmin oluşturulacağını belirtir.
```

## Örnek 9 — Bir Request Yalnızca Yöntem ve Yoldan mı Oluşur?

```text
Request
├── HTTP yöntemi
├── Yol
├── Headers
└── Body
```

## Örnek 10 — Bir Request Yalnızca Yöntem ve Yoldan mı Oluşur?

```text
Request Body
```

## Örnek 11 — Request Body Nedir?

```text
POST /movies
```

## Örnek 12 — Request Body Nedir?

```text
POST
↓
Yeni bir veri oluşturulmak isteniyor.

/movies
↓
İşlem filmler üzerinde yapılacak.
```

## Örnek 13 — Request Body Nedir?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": "Science Fiction",
  "rating": 8.7
}
```

## Örnek 14 — Request Body Nedir?

```text
Request
│
├── HTTP yöntemi
│   └── POST
│
├── Yol
│   └── /movies
│
├── Headers
│   └── Content-Type: application/json
│
└── Body
    ├── title
    ├── releaseYear
    ├── genre
    └── rating
```

## Örnek 15 — Request Body Nedir?

```text
GET /movies
```

## Örnek 16 — Request Body Nedir?

```text
POST

PUT

PATCH
```

## Örnek 17 — Request Body Nedir?

```text
HTTP yöntemi
↓
Ne yapılmak istendiğini belirtir.

Yol
↓
Hangi kaynak üzerinde işlem yapılacağını belirtir.

Body
↓
İşlem için gerekli verileri taşır.
```

## Örnek 18 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```text
JavaScript Object Notation
```

## Örnek 19 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": "Science Fiction",
  "rating": 8.7
}
```

## Örnek 20 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```text
"title"
↓
Anahtar

"Interstellar"
↓
Değer
```

## Örnek 21 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```text
"releaseYear"
↓
Anahtar

2014
↓
Değer
```

## Örnek 22 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```text
İstemci
↓
JSON verisi gönderir.

Sunucu
↓
JSON verisini işler.
```

## Örnek 23 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```js
const movie = {
  title: "Interstellar",
  releaseYear: 2014,
};
```

## Örnek 24 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014
}
```

## Örnek 25 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```text
Anahtarlar çift tırnak içinde yazılır.

Metin değerleri çift tırnak içinde yazılır.

Sayılar tırnak içine alınmaz.

Özelliklerin arasına virgül konur.

Son özellikten sonra virgül konmaz.
```

## Örnek 26 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "isPublished": true
}
```

## Örnek 27 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```json
{
  title: "Interstellar",
  "releaseYear": 2014,
}
```

## Örnek 28 — Veriyi Neden JSON Biçiminde Gönderiyoruz?

```text
title anahtarı çift tırnak içinde değildir.

Son özellikten sonra gereksiz virgül vardır.
```

## Örnek 29 — Postman'de Body Bölümü Nasıl Kullanılır?

```bash
npm run dev
```

## Örnek 30 — Postman'de Body Bölümü Nasıl Kullanılır?

```text
POST
```

## Örnek 31 — Postman'de Body Bölümü Nasıl Kullanılır?

```text
http://localhost:3000/movies
```

## Örnek 32 — Postman'de Body Bölümü Nasıl Kullanılır?

```text
POST http://localhost:3000/movies
```

## Örnek 33 — Postman'de Body Bölümü Nasıl Kullanılır?

```text
raw
```

## Örnek 34 — Postman'de Body Bölümü Nasıl Kullanılır?

```text
JSON
```

## Örnek 35 — Postman'de Body Bölümü Nasıl Kullanılır?

```text
Body
↓
raw
↓
JSON
```

## Örnek 36 — Postman'de Body Bölümü Nasıl Kullanılır?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": "Science Fiction",
  "rating": 8.7
}
```

## Örnek 37 — Postman'de Body Bölümü Nasıl Kullanılır?

```text
HTTP yöntemi
↓
POST

URL
↓
http://localhost:3000/movies

Body türü
↓
raw — JSON

Gönderilen veri
↓
Film bilgileri
```

## Örnek 38 — İlk JSON Verimizi Gönderelim

```js
app.post("/movies", (req, res) => {
  res.send("Film bilgileri alındı.");
});
```

## Örnek 39 — İlk JSON Verimizi Gönderelim

```js
import express from "express";

const app = express();

app.post("/movies", (req, res) => {
  res.send("Film bilgileri alındı.");
});

app.listen(3000, () => {
  console.log("Server 3000 portunda çalışıyor.");
});
```

## Örnek 40 — İlk JSON Verimizi Gönderelim

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": "Science Fiction",
  "rating": 8.7
}
```

## Örnek 41 — İlk JSON Verimizi Gönderelim

```text
POST /movies
```

## Örnek 42 — İlk JSON Verimizi Gönderelim

```text
Film bilgileri alındı.
```

## Örnek 43 — İlk JSON Verimizi Gönderelim

```js
app.post("/movies", (req, res) => {
  res.send("Film bilgileri alındı.");
});
```

## Örnek 44 — Sunucu Verinin JSON Olduğunu Nasıl Anlar?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014
}
```

## Örnek 45 — Sunucu Verinin JSON Olduğunu Nasıl Anlar?

```text
Content-Type: application/json
```

## Örnek 46 — Sunucu Verinin JSON Olduğunu Nasıl Anlar?

```text
Request Body içindeki veri
↓
JSON biçimindedir.
```

## Örnek 47 — Sunucu Verinin JSON Olduğunu Nasıl Anlar?

```text
Body
↓
raw
↓
JSON
```

## Örnek 48 — Sunucu Verinin JSON Olduğunu Nasıl Anlar?

```text
Content-Type
↓
application/json
```

## Örnek 49 — Sunucu Verinin JSON Olduğunu Nasıl Anlar?

```text
Content-Type
↓
Verinin JSON olduğunu söyler.

Express
↓
JSON verisini ayrıca işlemelidir.
```

## Örnek 50 — Express Gönderilen Veriyi Neden Göremiyor?

```text
req
```

## Örnek 51 — Express Gönderilen Veriyi Neden Göremiyor?

```js
req.body
```

## Örnek 52 — Express Gönderilen Veriyi Neden Göremiyor?

```js
app.post("/movies", (req, res) => {
  console.log(req.body);

  res.send("Film bilgileri alındı.");
});
```

## Örnek 53 — Express Gönderilen Veriyi Neden Göremiyor?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": "Science Fiction",
  "rating": 8.7
}
```

## Örnek 54 — Express Gönderilen Veriyi Neden Göremiyor?

```text
undefined
```

## Örnek 55 — Express Gönderilen Veriyi Neden Göremiyor?

```text
Postman
↓
JSON verisi gönderir.

Express
↓
Request'i karşılar.

req.body
↓
Henüz hazırlanmadığı için undefined değerindedir.
```

## Örnek 56 — express.json() Ne Yapar?

```js
console.log(req.body);
```

## Örnek 57 — express.json() Ne Yapar?

```text
undefined
```

## Örnek 58 — express.json() Ne Yapar?

```js
express.json()
```

## Örnek 59 — express.json() Ne Yapar?

```js
req.body
```

## Örnek 60 — express.json() Ne Yapar?

```text
Request Body içindeki JSON
↓
express.json() tarafından okunur.
↓
JavaScript nesnesine dönüştürülür.
↓
req.body üzerinden erişilebilir hâle gelir.
```

## Örnek 61 — express.json() Uygulamaya Nasıl Eklenir?

```js
import express from "express";

const app = express();
```

## Örnek 62 — express.json() Uygulamaya Nasıl Eklenir?

```js
app.use(express.json());
```

## Örnek 63 — express.json() Uygulamaya Nasıl Eklenir?

```js
import express from "express";

const app = express();

app.use(express.json());
```

## Örnek 64 — express.json() Uygulamaya Nasıl Eklenir?

```js
express.json()
```

## Örnek 65 — express.json() Uygulamaya Nasıl Eklenir?

```js
app.use()
```

## Örnek 66 — express.json() Uygulamaya Nasıl Eklenir?

```js
app.use(express.json());
```

## Örnek 67 — Request Geldiğinde Ne Olur?

```js
import express from "express";

const app = express();

app.use(express.json());

app.post("/movies", (req, res) => {
  console.log(req.body);

  res.send("Film bilgileri alındı.");
});

app.listen(3000, () => {
  console.log("Server 3000 portunda çalışıyor.");
});
```

## Örnek 68 — Request Geldiğinde Ne Olur?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": "Science Fiction",
  "rating": 8.7
}
```

## Örnek 69 — Request Geldiğinde Ne Olur?

```text
Postman JSON Body gönderir.
↓
Request Express uygulamasına ulaşır.
↓
express.json() Body içindeki JSON'u okur.
↓
Veriyi JavaScript nesnesine dönüştürür.
↓
Sonucu req.body içine yerleştirir.
↓
POST /movies Route'u çalışır.
```

## Örnek 70 — Request Geldiğinde Ne Olur?

```js
console.log(req.body);
```

## Örnek 71 — Request Geldiğinde Ne Olur?

```js
{
  title: "Interstellar",
  releaseYear: 2014,
  genre: "Science Fiction",
  rating: 8.7
}
```

## Örnek 72 — Kodların Sırası Neden Önemlidir?

```js
const app = express();

app.use(express.json());

app.post("/movies", (req, res) => {
  console.log(req.body);
  res.send("Film bilgileri alındı.");
});
```

## Örnek 73 — Kodların Sırası Neden Önemlidir?

```text
Önce JSON Body okunur.
↓
req.body hazırlanır.
↓
Ardından Route çalışır.
```

## Örnek 74 — Kodların Sırası Neden Önemlidir?

```js
const app = express();

app.post("/movies", (req, res) => {
  console.log(req.body);
  res.send("Film bilgileri alındı.");
});

app.use(express.json());
```

## Örnek 75 — Kodların Sırası Neden Önemlidir?

```text
Yanlış sıra

Route çalışır.
↓
req.body kullanılmak istenir.
↓
express.json() henüz çalışmamıştır.
```

## Örnek 76 — Kodların Sırası Neden Önemlidir?

```text
express.json()
↓
Request Body içindeki JSON verisini okur
ve JavaScript nesnesine dönüştürür.

app.use(express.json())
↓
Bu görevi Express uygulamasına ekler.

req.body
↓
İşlenen verilere ulaşmamızı sağlar.
```

## Örnek 77 — Kodların Sırası Neden Önemlidir?

```text
Request
↓
express.json()
↓
Route
```

## Örnek 78 — req.body ile Veriye Nasıl Ulaşırız?

```js
app.use(express.json());
```

## Örnek 79 — req.body ile Veriye Nasıl Ulaşırız?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": "Science Fiction",
  "rating": 8.7
}
```

## Örnek 80 — req.body ile Veriye Nasıl Ulaşırız?

```js
console.log(req.body);
```

## Örnek 81 — req.body ile Veriye Nasıl Ulaşırız?

```js
{
  title: "Interstellar",
  releaseYear: 2014,
  genre: "Science Fiction",
  rating: 8.7
}
```

## Örnek 82 — req.body ile Veriye Nasıl Ulaşırız?

```js
req.body.title
```

## Örnek 83 — req.body ile Veriye Nasıl Ulaşırız?

```js
req.body.releaseYear
```

## Örnek 84 — req.body ile Veriye Nasıl Ulaşırız?

```js
req.body.genre;
req.body.rating;
```

## Örnek 85 — req.body ile Veriye Nasıl Ulaşırız?

```js
app.post("/movies", (req, res) => {
  console.log(req.body.title);
  console.log(req.body.releaseYear);
  console.log(req.body.genre);
  console.log(req.body.rating);

  res.send("Film bilgileri alındı.");
});
```

## Örnek 86 — req.body ile Veriye Nasıl Ulaşırız?

```text
Interstellar

2014

Science Fiction

8.7
```

## Örnek 87 — req.body ile Veriye Nasıl Ulaşırız?

```js
app.post("/movies", (req, res) => {
  const title = req.body.title;
  const releaseYear = req.body.releaseYear;
  const genre = req.body.genre;
  const rating = req.body.rating;

  console.log(title);
  console.log(releaseYear);
  console.log(genre);
  console.log(rating);

  res.send("Film bilgileri alındı.");
});
```

## Örnek 88 — req.body ile Veriye Nasıl Ulaşırız?

```js
app.post("/movies", (req, res) => {
  const { title, releaseYear, genre, rating } = req.body;

  console.log(title);
  console.log(releaseYear);
  console.log(genre);
  console.log(rating);

  res.send("Film bilgileri alındı.");
});
```

## Örnek 89 — req.body ile Veriye Nasıl Ulaşırız?

```js
const { title, releaseYear, genre, rating } = req.body;
```

## Örnek 90 — req.body ile Veriye Nasıl Ulaşırız?

```text
Eksik

Yanlış

Beklenmeyen

veya zararlı
```

## Örnek 91 — Gönderilen Veriyi Response Olarak Geri Döndürelim

```js
app.post("/movies", (req, res) => {
  const movie = req.body;

  res.json({
    message: "Film bilgileri alındı.",
    data: movie,
  });
});
```

## Örnek 92 — Gönderilen Veriyi Response Olarak Geri Döndürelim

```js
const movie = req.body;
```

## Örnek 93 — Gönderilen Veriyi Response Olarak Geri Döndürelim

```js
res.json()
```

## Örnek 94 — Gönderilen Veriyi Response Olarak Geri Döndürelim

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": "Science Fiction",
  "rating": 8.7
}
```

## Örnek 95 — Gönderilen Veriyi Response Olarak Geri Döndürelim

```json
{
  "message": "Film bilgileri alındı.",
  "data": {
    "title": "Interstellar",
    "releaseYear": 2014,
    "genre": "Science Fiction",
    "rating": 8.7
  }
}
```

## Örnek 96 — Gönderilen Veriyi Response Olarak Geri Döndürelim

```text
Postman
↓
JSON Body gönderir.

express.json()
↓
JSON verisini işler.

req.body
↓
İşlenen veriyi taşır.

Route
↓
Veriyi kullanır.

res.json()
↓
JSON Response gönderir.
```

## Örnek 97 — Gönderilen Veriyi Response Olarak Geri Döndürelim

```text
Request Body'den veriyi aldık

ve

Response olarak geri gönderdik.
```

## Örnek 98 — Body Boş, Eksik veya Hatalıysa Ne Olur?

```json
{}
```

## Örnek 99 — Body Boş, Eksik veya Hatalıysa Ne Olur?

```json
{
  "title": "Interstellar"
}
```

## Örnek 100 — Bölüm Sonunda index.js

```js
import express from "express";

const app = express();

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

## Örnek 101 — Bölüm Özeti

```text
Request
├── HTTP yöntemi
├── Yol
├── Headers
└── Body
```

## Örnek 102 — Bölüm Özeti

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": "Science Fiction",
  "rating": 8.7
}
```

## Örnek 103 — Bölüm Özeti

```text
Body
↓
raw
↓
JSON
```

## Örnek 104 — Bölüm Özeti

```text
Content-Type: application/json
```

## Örnek 105 — Bölüm Özeti

```js
app.use(express.json());
```

## Örnek 106 — Bölüm Özeti

```js
req.body
```

## Örnek 107 — Bölüm Özeti

```js
req.body.title;
req.body.releaseYear;
req.body.genre;
req.body.rating;
```

## Örnek 108 — Bölüm Özeti

```js
res.json({
  message: "Film bilgileri alındı.",
  data: req.body,
});
```

## Örnek 109 — Bölüm Özeti

```text
Postman
↓
JSON Body

express.json()
↓
Body'yi işler.

req.body
↓
Veriye ulaşılır.

Route
↓
Veri kullanılır.

res.json()
↓
Response gönderilir.
```

## Örnek 110 — Sonraki Adım

```js
app.use(express.json());
```

## Örnek 111 — Sonraki Adım

```text
Request
↓
express.json()
↓
Route
↓
Response
```
