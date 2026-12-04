# Bölüm 42 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Bir Film Ne Zaman Oluşturuldu?

```text
hangi alanlar var?
↓
strict
```

## Örnek 2 — Bir Film Ne Zaman Oluşturuldu?

```text
hangi değerler geçerli?
↓
validation
```

## Örnek 3 — Bir Film Ne Zaman Oluşturuldu?

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 4 — Bir Film Ne Zaman Oluşturuldu?

```text
ne zaman oluşturuldu?
```

## Örnek 5 — Bir Film Ne Zaman Oluşturuldu?

```text
en son ne zaman güncellendi?
```

## Örnek 6 — Bir Film Ne Zaman Oluşturuldu?

```text
createdAt
updatedAt
```

## Örnek 7 — Bir Film Ne Zaman Oluşturuldu?

```text
createdAt değerini biz yazacağız
```

## Örnek 8 — Bir Film Ne Zaman Oluşturuldu?

```text
updatedAt değerini biz değiştireceğiz
```

## Örnek 9 — Bir Film Ne Zaman Oluşturuldu?

```text
timestamps
```

## Örnek 10 — Önce İki Tarihin Görevini Ayıralım

```text
createdAt
updatedAt
```

## Örnek 11 — createdAt

```text
createdAt
↓
2026-09-02T05:30:00.000Z
```

## Örnek 12 — updatedAt

```text
updatedAt
↓
2026-09-02T08:15:00.000Z
```

## Örnek 13 — updatedAt

```text
createdAt
↓
oluşturulma zamanı
```

## Örnek 14 — updatedAt

```text
updatedAt
↓
son güncellenme zamanı
```

## Örnek 15 — Tarih Alanlarını Schema Seçeneğiyle Yönetmek

```js
createdAt: {
  type: Date,
},
updatedAt: {
  type: Date,
},
```

## Örnek 16 — Tarih Alanlarını Schema Seçeneğiyle Yönetmek

```js
timestamps: true
```

## Örnek 17 — timestamps: true Nereye Yazılır?

```js
const movieSchema = new mongoose.Schema({
  title: {
    type: String,
  },
});
```

## Örnek 18 — timestamps: true Nereye Yazılır?

```text
title
releaseYear
voteAverage
```

## Örnek 19 — timestamps: true Nereye Yazılır?

```js
const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);
```

## Örnek 20 — timestamps: true Nereye Yazılır?

```text
ilk nesne
↓
Document alanları

ikinci nesne
↓
Schema seçenekleri
```

## Örnek 21 — Movie Schema'mıza timestamps Ekleyelim

```text
src/db/models/movie.js
```

## Örnek 22 — Movie Schema'mıza timestamps Ekleyelim

```js
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [
        true,
        "Film adı zorunludur.",
      ],
    },
    releaseYear: {
      type: Number,
      min: [
        1888,
        "Film yılı 1888'den küçük olamaz.",
      ],
    },
    voteAverage: {
      type: Number,
      min: [
        0,
        "Film puanı 0'dan küçük olamaz.",
      ],
      max: [
        10,
        "Film puanı 10'dan büyük olamaz.",
      ],
    },
  },
  {
    timestamps: true,
  },
);

export const Movie =
  mongoose.models.Movie ||
  mongoose.model("Movie", movieSchema);
```

## Örnek 23 — Movie Schema'mıza timestamps Ekleyelim

```js
{
  timestamps: true,
}
```

## Örnek 24 — Movie Schema'mıza timestamps Ekleyelim

```text
createdAt
updatedAt
```

## Örnek 25 — Yeni Bir Film Oluşturduğumuzda Ne Olur?

```js
const movie = new Movie({
  title,
  releaseYear,
  voteAverage,
});

await movie.save();
```

## Örnek 26 — Yeni Bir Film Oluşturduğumuzda Ne Olur?

```text
createdAt yok
updatedAt yok
```

## Örnek 27 — Yeni Bir Film Oluşturduğumuzda Ne Olur?

```json
{
  "_id": "...",
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3,
  "createdAt": "2026-09-02T05:30:00.000Z",
  "updatedAt": "2026-09-02T05:30:00.000Z"
}
```

## Örnek 28 — Yeni Bir Film Oluşturduğumuzda Ne Olur?

```text
createdAt
↓
aynı zaman

updatedAt
↓
aynı zaman
```

## Örnek 29 — Yeni Bir Film Oluşturduğumuzda Ne Olur?

```text
az önce oluşturuldu
```

## Örnek 30 — Yeni Bir Film Oluşturduğumuzda Ne Olur?

```text
en son da az önce değişti
```

## Örnek 31 — İlk Kayıttaki İki Tarih

```text
createdAt
↓
oluşturulduğu an

updatedAt
↓
son değişiklik anı
```

## Örnek 32 — Bir Filmi Güncellersek Ne Olur?

```text
findById()
↓
Document'ı değiştir
↓
save()
```

## Örnek 33 — Bir Filmi Güncellersek Ne Olur?

```js
movie.voteAverage = 8.5;

await movie.save();
```

## Örnek 34 — Bir Filmi Güncellersek Ne Olur?

```text
createdAt
↓
ilk oluşturulduğu zamanı korur
```

## Örnek 35 — Bir Filmi Güncellersek Ne Olur?

```text
updatedAt
↓
yeni güncelleme zamanına geçer
```

## Örnek 36 — Bir Filmi Güncellersek Ne Olur?

```text
createdAt → 10:00
updatedAt → 10:00
```

## Örnek 37 — Bir Filmi Güncellersek Ne Olur?

```text
createdAt → 10:00
updatedAt → 12:30
```

## Örnek 38 — Bir Filmi Güncellersek Ne Olur?

```text
createdAt
↓
geçmişi anlatır
↓
Document ilk ne zaman oluştu?
```

## Örnek 39 — Bir Filmi Güncellersek Ne Olur?

```text
updatedAt
↓
değişebilir
↓
Document en son ne zaman güncellendi?
```

## Örnek 40 — Oluşturulma Zamanının Korunması

```text
Document'ın doğum anını
```

## Örnek 41 — Oluşturulma Zamanının Korunması

```text
film kaydı yeniden doğmuş olmaz
```

## Örnek 42 — Oluşturulma Zamanının Korunması

```text
createdAt
↓
korunur
```

## Örnek 43 — Oluşturulma Zamanının Korunması

```text
yeni güncelleme oldu
↓
yenilenir
```

## Örnek 44 — Akışı Baştan Sona Görelim

```text
POST /movies
↓
new Movie(...)
↓
save()
↓
Mongoose timestamps
↓
createdAt oluştur
↓
updatedAt oluştur
↓
MongoDB
```

## Örnek 45 — Akışı Baştan Sona Görelim

```text
PATCH /movies/:movieId
↓
findById()
↓
Document bulundu
↓
alan değişti
↓
save()
↓
createdAt aynı kalır
↓
updatedAt güncellenir
```

## Örnek 46 — Akışı Baştan Sona Görelim

```js
movie.updatedAt = new Date();
```

## Örnek 47 — Tarihlerin Türü Nedir?

```json
{
  "createdAt": "2026-09-02T05:30:00.000Z"
}
```

## Örnek 48 — Tarih Gösterimindeki UTC Bilgisi

```text
2026-09-02T05:30:00.000Z
```

## Örnek 49 — Tarih Gösterimindeki UTC Bilgisi

```text
Z
```

## Örnek 50 — Tarih Gösterimindeki UTC Bilgisi

```text
API'deki UTC zamanı
```

## Örnek 51 — Tarih Gösterimindeki UTC Bilgisi

```text
yerel saat
```

## Örnek 52 — Tarih Gösterimindeki UTC Bilgisi

```text
timestamps yanlış çalıştı
```

## Örnek 53 — Tarih Gösterimindeki UTC Bilgisi

```text
Date saklanır
↓
JSON yanıtında ISO tarih metnine dönüşür
```

## Örnek 54 — createdAt Değerini Kendimiz Değiştirmeli miyiz?

```text
Document ilk ne zaman oluşturuldu?
```

## Örnek 55 — createdAt Değerini Kendimiz Değiştirmeli miyiz?

```text
createdAt
```

## Örnek 56 — createdAt Değerini Kendimiz Değiştirmeli miyiz?

```text
createdAt
updatedAt
↓
Mongoose yönetsin
```

## Örnek 57 — updatedAt Değerini Elle Yazmalı mıyız?

```js
movie.updatedAt = new Date();
```

## Örnek 58 — updatedAt Değerini Elle Yazmalı mıyız?

```js
await movie.save();
```

## Örnek 59 — updatedAt Değerini Elle Yazmalı mıyız?

```text
tekrar eden kod azalır
```

## Örnek 60 — updatedAt Değerini Elle Yazmalı mıyız?

```text
bir Route'ta tarihi güncellemeyi
unutma riski azalır
```

## Örnek 61 — save() Dışında da updatedAt Güncellenir mi?

```js
save()
```

## Örnek 62 — save() Dışında da updatedAt Güncellenir mi?

```text
updateOne()
updateMany()
findOneAndUpdate()
```

## Örnek 63 — save() Dışında da updatedAt Güncellenir mi?

```js
findOneAndUpdate(...)
```

## Örnek 64 — save() Dışında da updatedAt Güncellenir mi?

```text
Document
↓
save()
```

## Örnek 65 — ObjectId'de Zaman Bilgisi Varsa createdAt Neden Var?

```js
const movie = new Movie({
  title: "Dune",
});
```

## Örnek 66 — Tarih Alanlarının İsimleri

```js
{
  timestamps: {
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
}
```

## Örnek 67 — Movie Model Dosyasının Güncel Hâli

```text
src/db/models/movie.js
```

## Örnek 68 — Movie Model Dosyasının Güncel Hâli

```js
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [
        true,
        "Film adı zorunludur.",
      ],
    },
    releaseYear: {
      type: Number,
      min: [
        1888,
        "Film yılı 1888'den küçük olamaz.",
      ],
    },
    voteAverage: {
      type: Number,
      min: [
        0,
        "Film puanı 0'dan küçük olamaz.",
      ],
      max: [
        10,
        "Film puanı 10'dan büyük olamaz.",
      ],
    },
  },
  {
    timestamps: true,
  },
);

export const Movie =
  mongoose.models.Movie ||
  mongoose.model("Movie", movieSchema);
```

## Örnek 69 — Movie Model Dosyasının Güncel Hâli

```text
Document ne zaman oluşturuldu?
Document en son ne zaman güncellendi?
```

## Örnek 70 — Controller Dosyalarını Değiştirmemiz Gerekiyor mu?

```js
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
```

## Örnek 71 — Controller Dosyalarını Değiştirmemiz Gerekiyor mu?

```js
createdAt: new Date()
```

## Örnek 72 — Controller Dosyalarını Değiştirmemiz Gerekiyor mu?

```js
updatedAt: new Date()
```

## Örnek 73 — POST Response'unda Yeni Alanları Görebiliriz

```json
{
  "_id": "...",
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3,
  "createdAt": "2026-09-02T05:30:00.000Z",
  "updatedAt": "2026-09-02T05:30:00.000Z"
}
```

## Örnek 74 — PATCH Sonrasında Neyi Kontrol Edelim?

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 75 — PATCH Sonrasında Neyi Kontrol Edelim?

```text
createdAt
updatedAt
```

## Örnek 76 — PATCH Sonrasında Neyi Kontrol Edelim?

```json
{
  "voteAverage": 8.5
}
```

## Örnek 77 — PATCH Sonrasında Neyi Kontrol Edelim?

```text
createdAt
↓
aynı
```

## Örnek 78 — PATCH Sonrasında Neyi Kontrol Edelim?

```text
updatedAt
↓
daha yeni
```

## Örnek 79 — 🧠 Akılda Kalsın

```js
{
  timestamps: true,
}
```

## Örnek 80 — 🧠 Akılda Kalsın

```text
createdAt
updatedAt
```

## Örnek 81 — 🧠 Akılda Kalsın

```text
createdAt
↓
Document ne zaman oluşturuldu?
```

## Örnek 82 — 🧠 Akılda Kalsın

```text
updatedAt
↓
Document en son ne zaman güncellendi?
```

## Örnek 83 — 🧠 Akılda Kalsın

```text
createdAt
↓
korunur

updatedAt
↓
yenilenir
```

## Örnek 84 — 🧠 Akılda Kalsın

```text
Date
```

## Örnek 85 — Bölüm Özeti

```text
Bu film ne zaman oluşturuldu?
```

## Örnek 86 — Bölüm Özeti

```text
En son ne zaman güncellendi?
```

## Örnek 87 — Bölüm Özeti

```js
timestamps: true
```

## Örnek 88 — Bölüm Özeti

```text
createdAt
updatedAt
```

## Örnek 89 — Bölüm Özeti

```text
createdAt
updatedAt
```

## Örnek 90 — Bölüm Özeti

```text
createdAt
↓
korunur

updatedAt
↓
güncellenir
```

## Örnek 91 — Bölüm Özeti

```text
validation
```

## Örnek 92 — Bölüm Özeti

```text
default
```

## Örnek 93 — Bölüm Özeti

```text
validation
↓
değer uygun mu?

strict
↓
alan Schema'da var mı?

timestamps
↓
Document ne zaman oluşturuldu / güncellendi?
```
