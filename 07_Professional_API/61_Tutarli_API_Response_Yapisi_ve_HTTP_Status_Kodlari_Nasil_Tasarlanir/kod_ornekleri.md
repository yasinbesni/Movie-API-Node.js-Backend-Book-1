# Bölüm 61 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Response Çalışıyor, Peki Kullanması Kolay mı?

```json
{
  "message": "Filmler getirildi.",
  "page": 1,
  "limit": 2,
  "totalItems": 3,
  "totalPages": 2,
  "hasNext": true,
  "hasPrevious": false,
  "data": [
    {
      "title": "Dune"
    },
    {
      "title": "Luca"
    }
  ]
}
```

## Örnek 2 — Response Çalışıyor, Peki Kullanması Kolay mı?

```text
data
↓
asıl veri?
↓
Movie listesi

page / limit / totalItems / ...
↓
ne hakkında bilgi?
↓
listenin pagination bilgileri
```

## Örnek 3 — Response Çalışıyor, Peki Kullanması Kolay mı?

```js
body.data;
```

## Örnek 4 — Response Çalışıyor, Peki Kullanması Kolay mı?

```js
body.page;
```

## Örnek 5 — Response Çalışıyor, Peki Kullanması Kolay mı?

```text
Movie listesi
↓
data

Movie listesinin pagination bilgileri
↓
meta
```

## Örnek 6 — Response Çalışıyor, Peki Kullanması Kolay mı?

```text
Asıl veri nerede?
↓
data

Listeyle ilgili ek bilgi nerede?
↓
meta
```

## Örnek 7 — Önce Basit Bir Response Sözleşmesi Seçelim

```json
{
  "message": "...",
  "data": {}
}
```

## Örnek 8 — Önce Basit Bir Response Sözleşmesi Seçelim

```json
{
  "message": "...",
  "data": [],
  "meta": {}
}
```

## Örnek 9 — Önce Basit Bir Response Sözleşmesi Seçelim

```json
{
  "message": "..."
}
```

## Örnek 10 — Önce Basit Bir Response Sözleşmesi Seçelim

```json
{
  "message": "...",
  "errors": []
}
```

## Örnek 11 — Önce Basit Bir Response Sözleşmesi Seçelim

```text
message
↓
Response'un kısa açıklaması

data
↓
başarılı işlemin asıl verisi

meta
↓
asıl veriyi açıklayan ek bilgiler

errors
↓
hata ayrıntıları gerekiyorsa
```

## Örnek 12 — Response Sözleşmesini İşleme Göre Esnek Tutalım

```json
{
  "message": "Film bulunamadı."
}
```

## Örnek 13 — Response Sözleşmesini İşleme Göre Esnek Tutalım

```json
{
  "message": "Film bulunamadı.",
  "data": null,
  "meta": null,
  "errors": null
}
```

## Örnek 14 — Response Sözleşmesini İşleme Göre Esnek Tutalım

```text
başarılı işlem
↓
message + data

liste ve ek bilgi
↓
message + data + meta

hata
↓
message

hata ayrıntıları varsa
↓
message + errors
```

## Örnek 15 — Film Listesini Daha Okunabilir Hâle Getirelim

```js
res.status(200).json({
  message: "Filmler getirildi.",
  page,
  limit,
  totalItems,
  totalPages,
  hasNext,
  hasPrevious,
  data: movies,
});
```

## Örnek 16 — Film Listesini Daha Okunabilir Hâle Getirelim

```js
res.status(200).json({
  message: "Filmler getirildi.",
  data: movies,
  meta: {
    page,
    limit,
    totalItems,
    totalPages,
    hasNext,
    hasPrevious,
  },
});
```

## Örnek 17 — Film Listesini Daha Okunabilir Hâle Getirelim

```json
{
  "message": "Filmler getirildi.",
  "data": [
    {
      "title": "Dune"
    },
    {
      "title": "Luca"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 2,
    "totalItems": 3,
    "totalPages": 2,
    "hasNext": true,
    "hasPrevious": false
  }
}
```

## Örnek 18 — Film Listesini Daha Okunabilir Hâle Getirelim

```text
data
↓
filmler

meta
↓
filmlerin nasıl sayfalandırıldığı
```

## Örnek 19 — Bir Response İki Bilgi Taşır: HTTP Status Kodu ve JSON Body

```js
res.status(200).json({
  message: "Film getirildi.",
  data: movie,
});
```

## Örnek 20 — Bir Response İki Bilgi Taşır: HTTP Status Kodu ve JSON Body

```text
HTTP status
↓
200
```

## Örnek 21 — Bir Response İki Bilgi Taşır: HTTP Status Kodu ve JSON Body

```text
Response body
↓
JSON
```

## Örnek 22 — Bir Response İki Bilgi Taşır: HTTP Status Kodu ve JSON Body

```json
{
  "status": 200
}
```

## Örnek 23 — Bir Response İki Bilgi Taşır: HTTP Status Kodu ve JSON Body

```js
response.status;
```

## Örnek 24 — `200 OK`

```http
GET /movies
```

## Örnek 25 — `200 OK`

```http
GET /movies/:movieId
```

## Örnek 26 — `200 OK`

```js
res.status(200).json(...);
```

## Örnek 27 — `200 OK`

```text
200 OK
```

## Örnek 28 — `201 Created`

```http
POST /movies
```

## Örnek 29 — `201 Created`

```js
res.status(201).json({
  message: "Film oluşturuldu.",
  data: movie,
});
```

## Örnek 30 — `201 Created`

```text
yeni bir kaynak oluşturuldu
```

## Örnek 31 — `400 Bad Request`

```json
{
  "title": "Dune",
  "releaseYear": "2021"
}
```

## Örnek 32 — `404 Not Found`

```text
000000000000000000000001
```

## Örnek 33 — `404 Not Found`

```text
404 Not Found
```

## Örnek 34 — `500 Internal Server Error`

```text
client yanlış bir şey gönderdi
```

## Örnek 35 — `500 Internal Server Error`

```text
sunucu Request'i işlerken beklenmeyen bir problem yaşadı
```

## Örnek 36 — `400` ile `404` Arasındaki Farkı Somutlaştıralım

```http
GET /movies/abc
```

## Örnek 37 — `400` ile `404` Arasındaki Farkı Somutlaştıralım

```text
Request parametresi geçersiz
↓
400
```

## Örnek 38 — `400` ile `404` Arasındaki Farkı Somutlaştıralım

```http
GET /movies/000000000000000000000001
```

## Örnek 39 — `400` ile `404` Arasındaki Farkı Somutlaştıralım

```js
movie === null
```

## Örnek 40 — `400` ile `404` Arasındaki Farkı Somutlaştıralım

```text
Request anlaşılır
↓
ama kaynak yok
↓
404
```

## Örnek 41 — `400` ile `404` Arasındaki Farkı Somutlaştıralım

```text
400
↓
Request'i düzelt

404
↓
aranan kaynak yok
```

## Örnek 42 — DELETE İşleminde `200` mü, `204` mü?

```js
res.status(200).json({
  message: "Film silindi.",
  data: deletedMovie,
});
```

## Örnek 43 — DELETE İşleminde `200` mü, `204` mü?

```text
204 No Content
```

## Örnek 44 — DELETE İşleminde `200` mü, `204` mü?

```text
silinen Movie'yi ve mesajı göstermek
```

## Örnek 45 — DELETE İşleminde `200` mü, `204` mü?

```text
hangi HTTP methodunu kullandım?
```

## Örnek 46 — Joi Hataları Bu Sözleşmede Nereye Oturuyor?

```json
{
  "title": "   ",
  "releaseYear": "2014"
}
```

## Örnek 47 — Joi Hataları Bu Sözleşmede Nereye Oturuyor?

```json
{
  "message": "Geçersiz Request Body.",
  "errors": [
    "title yalnızca boşluklardan oluşamaz.",
    "releaseYear Number olmalıdır."
  ]
}
```

## Örnek 48 — Joi Hataları Bu Sözleşmede Nereye Oturuyor?

```text
message
↓
Request'in genel olarak neden başarısız olduğunu söyler

errors
↓
hangi validation kurallarının başarısız olduğunu ayrıntılı gösterir
```

## Örnek 49 — Joi Hataları Bu Sözleşmede Nereye Oturuyor?

```text
Joi Schema
↓
hata mesajını üretir

Validation Middleware
↓
validation'ı çalıştırır ve mesajları toplar

Response sözleşmesi
↓
ayrıntılı hata listesinin errors alanında duracağını belirler
```

## Örnek 50 — `getMovieById` Response'unu Kontrol Edelim

```js
res.status(200).json({
  message: "Film getirildi.",
  data: movie,
});
```

## Örnek 51 — `getMovieById` Response'unu Kontrol Edelim

```js
return res.status(404).json({
  message: "Film bulunamadı.",
});
```

## Örnek 52 — `getMovieById` Response'unu Kontrol Edelim

```text
success: true
success: false
```

## Örnek 53 — Tanımlanmamış URL’lerde de JSON Yanıtı Gönderelim

```js
app.use((req, res) => {
  res.status(404).json({
    message: "İstenen kaynak bulunamadı.",
  });
});

app.use(errorHandler);
```

## Örnek 54 — Postman ile Response'ları Yan Yana Açalım

```http
GET /movies
```

## Örnek 55 — Postman ile Response'ları Yan Yana Açalım

```http
GET /movies/:movieId
```

## Örnek 56 — Postman ile Response'ları Yan Yana Açalım

```http
POST /movies
```

## Örnek 57 — Postman ile Response'ları Yan Yana Açalım

```http
PATCH /movies/:movieId
```

## Örnek 58 — Postman ile Response'ları Yan Yana Açalım

```text
1. HTTP status ne söylüyor?
2. Asıl veri hangi alanda?
3. Ek bilgi veya hata ayrıntısı nerede?
```

## Örnek 59 — Response Helper Ne Zaman Anlamlı Olur?

```js
res.status(200).json({
  message: "Film getirildi.",
  data: movie,
});
```

## Örnek 60 — Response Helper Ne Zaman Anlamlı Olur?

```js
sendSuccess(...);
sendError(...);
```

## Örnek 61 — 🧠 Akılda Kalsın

```text
her Response tamamen aynı olsun
```

## Örnek 62 — 🧠 Akılda Kalsın

```text
başarılı işlem
↓
message + data

liste
↓
message + data + meta

hata
↓
message

ayrıntılı hata varsa
↓
message + errors
```

## Örnek 63 — 🧠 Akılda Kalsın

```text
200
↓
başarılı ve body var

201
↓
yeni kaynak oluşturuldu

400
↓
Request tarafında problem

404
↓
kaynak bulunamadı

500
↓
beklenmeyen sunucu problemi
```

## Örnek 64 — Sonraki Adım

```text
req'den bilgi al
↓
status seç
↓
Response gönder
```

## Örnek 65 — Sonraki Adım

```text
Mongoose Query oluşturuyor
countDocuments() çalıştırıyor
populate() yapıyor
pagination hesaplıyor
Movie oluşturuyor
Movie güncelliyor
```
