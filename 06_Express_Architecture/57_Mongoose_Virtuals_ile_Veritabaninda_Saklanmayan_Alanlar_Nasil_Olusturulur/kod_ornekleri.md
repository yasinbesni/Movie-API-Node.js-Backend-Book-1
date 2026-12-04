# Bölüm 57 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Saklanan Veriden Yeni Bir Bilgi Hesaplamak

```js
const movieQuery = Movie.findById(movieId)
  .populate({
    path: "director",
    select: {
      name: 1,
      birthYear: 1,
      country: 1,
      _id: 0,
    },
  });
```

## Örnek 2 — Saklanan Veriden Yeni Bir Bilgi Hesaplamak

```json
{
  "name": "Christopher Nolan",
  "birthYear": 1970,
  "country": "United Kingdom"
}
```

## Örnek 3 — Saklanan Veriden Yeni Bir Bilgi Hesaplamak

```text
mevcut yıl - doğum yılı
```

## Örnek 4 — Saklanan Veriden Yeni Bir Bilgi Hesaplamak

```text
2026 - 1970
↓
56
```

## Örnek 5 — Saklanan Veriden Yeni Bir Bilgi Hesaplamak

```js
{
  age: 56,
}
```

## Örnek 6 — Saklanan Veriden Yeni Bir Bilgi Hesaplamak

```text
2027 - 1970
↓
57
```

## Örnek 7 — Saklanan Veriden Yeni Bir Bilgi Hesaplamak

```text
age: 56
```

## Örnek 8 — Saklanan Veriden Yeni Bir Bilgi Hesaplamak

```text
birthYear
↓
1970
```

## Örnek 9 — Önce Kaynak Bilgi ile Türetilmiş Bilgiyi Ayıralım

```text
birthYear
↓
Director'ın kaynak bilgisi
↓
MongoDB'de saklanır
```

## Örnek 10 — Önce Kaynak Bilgi ile Türetilmiş Bilgiyi Ayıralım

```text
age
↓
birthYear + mevcut yıldan hesaplanabilir
↓
her yıl değişebilir
```

## Örnek 11 — Önce Kaynak Bilgi ile Türetilmiş Bilgiyi Ayıralım

```text
MongoDB
↓
birthYear: 1970

Mongoose Document
↓
birthYear: 1970
↓
hesapla
↓
age: 56
```

## Örnek 12 — Virtual Nedir?

```json
{
  "_id": "DIRECTOR_ID",
  "name": "Christopher Nolan",
  "birthYear": 1970,
  "country": "United Kingdom"
}
```

## Örnek 13 — Virtual Nedir?

```text
age
```

## Örnek 14 — Virtual Nedir?

```js
director.age
```

## Örnek 15 — Virtual Nedir?

```text
MongoDB'de saklanan alan
↓
birthYear

Mongoose'un hesapladığı Virtual
↓
age
```

## Örnek 16 — İlk Virtual'ımızı Oluşturalım

```text
src/db/models/director.js
```

## Örnek 17 — İlk Virtual'ımızı Oluşturalım

```js
import mongoose from "mongoose";

const directorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [
        true,
        "Yönetmen adı zorunludur.",
      ],
    },
    birthYear: {
      type: Number,
    },
    country: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);
```

## Örnek 18 — İlk Virtual'ımızı Oluşturalım

```js
directorSchema.virtual("age").get(function () {
  if (
    this.birthYear === undefined ||
    this.birthYear === null
  ) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return currentYear - this.birthYear;
});
```

## Örnek 19 — İlk Virtual'ımızı Oluşturalım

```js
directorSchema.virtual("age")
```

## Örnek 20 — İlk Virtual'ımızı Oluşturalım

```text
Director Document'larında
↓
age adında bir Virtual tanımla
```

## Örnek 21 — İlk Virtual'ımızı Oluşturalım

```js
.get(function () {
  ...
})
```

## Örnek 22 — İlk Virtual'ımızı Oluşturalım

```js
director.age
```

## Örnek 23 — Virtual İçindeki `this` Neyi Gösterir?

```js
this.birthYear
```

## Örnek 24 — Virtual İçindeki `this` Neyi Gösterir?

```js
{
  name: "Christopher Nolan",
  birthYear: 1970,
}
```

## Örnek 25 — Virtual İçindeki `this` Neyi Gösterir?

```js
this.birthYear
```

## Örnek 26 — Virtual İçindeki `this` Neyi Gösterir?

```text
1970
```

## Örnek 27 — Virtual İçindeki `this` Neyi Gösterir?

```js
const currentYear = new Date().getFullYear();
```

## Örnek 28 — Virtual İçindeki `this` Neyi Gösterir?

```js
return currentYear - this.birthYear;
```

## Örnek 29 — Virtual İçindeki `this` Neyi Gösterir?

```text
director.age okunur
↓
Virtual getter çalışır
↓
this.birthYear alınır
↓
mevcut yıl alınır
↓
ikisi çıkarılır
↓
hesaplanan değer döner
```

## Örnek 30 — Neden Normal `function` Kullandık?

```js
function () {
```

## Örnek 31 — Neden Normal `function` Kullandık?

```js
() => {
```

## Örnek 32 — `birthYear` Yoksa Ne Olacak?

```js
birthYear
```

## Örnek 33 — `birthYear` Yoksa Ne Olacak?

```js
if (
  this.birthYear === undefined ||
  this.birthYear === null
) {
  return null;
}
```

## Örnek 34 — `birthYear` Yoksa Ne Olacak?

```text
mevcut yıl - undefined
```

## Örnek 35 — `birthYear` Yoksa Ne Olacak?

```js
age: null
```

## Örnek 36 — Virtual Gerçekten Çalışıyor mu?

```js
const director = await Director.findById(
  directorId,
).exec();
```

## Örnek 37 — Virtual Gerçekten Çalışıyor mu?

```js
console.log(director.birthYear);
console.log(director.age);
```

## Örnek 38 — Virtual Gerçekten Çalışıyor mu?

```text
1970
56
```

## Örnek 39 — Virtual Gerçekten Çalışıyor mu?

```text
birthYear
↓
MongoDB'den geldi

age
↓
MongoDB'den gelmedi
↓
Mongoose Virtual tarafından hesaplandı
```

## Örnek 40 — Virtual Gerçekten Çalışıyor mu?

```json
{
  "name": "Christopher Nolan",
  "birthYear": 1970,
  "country": "United Kingdom"
}
```

## Örnek 41 — Virtual Gerçekten Çalışıyor mu?

```js
age: 56
```

## Örnek 42 — Virtual'ı Response'ta Nasıl Gösteririz?

```js
director.age
```

## Örnek 43 — Virtual'ı Response'ta Nasıl Gösteririz?

```js
console.log(director.age);
```

## Örnek 44 — Virtual'ı Response'ta Nasıl Gösteririz?

```json
{
  "name": "Christopher Nolan",
  "birthYear": 1970,
  "age": 56
}
```

## Örnek 45 — Virtual'ı Response'ta Nasıl Gösteririz?

```js
{
  timestamps: true,
  id: false,
  toJSON: {
    virtuals: true,
  },
}
```

## Örnek 46 — Virtual'ı Response'ta Nasıl Gösteririz?

```js
toJSON: {
  virtuals: true,
}
```

## Örnek 47 — Virtual'ı Response'ta Nasıl Gösteririz?

```text
Director Document'ı
↓
JSON çıktısına dönüştürülürken
↓
Virtual alanları da dahil et
```

## Örnek 48 — Virtual'ı Response'ta Nasıl Gösteririz?

```js
res.status(200).json({
  data: director,
});
```

## Örnek 49 — Virtual'ı Response'ta Nasıl Gösteririz?

```text
MongoDB'de saklanan
↓
birthYear

MongoDB'de saklanmayan
↓
age

Response hazırlanırken
↓
age hesaplanır ve JSON çıktısına eklenir
```

## Örnek 50 — Populate Edilen Director'da Virtual'ı Görelim

```js
.populate({
  path: "director",
  select: {
    name: 1,
    birthYear: 1,
    country: 1,
    _id: 0,
  },
})
```

## Örnek 51 — Populate Edilen Director'da Virtual'ı Görelim

```js
this.birthYear
```

## Örnek 52 — Populate Edilen Director'da Virtual'ı Görelim

```json
{
  "message": "Film getirildi.",
  "data": {
    "title": "Interstellar",
    "releaseYear": 2014,
    "voteAverage": 8.7,
    "director": {
      "name": "Christopher Nolan",
      "birthYear": 1970,
      "country": "United Kingdom",
      "age": 56
    }
  }
}
```

## Örnek 53 — Populate Edilen Director'da Virtual'ı Görelim

```text
name
birthYear
country
↓
Director Document'ının gerçek alanları
```

## Örnek 54 — Populate Edilen Director'da Virtual'ı Görelim

```text
age
↓
Virtual
↓
Response hazırlanırken hesaplanan değer
```

## Örnek 55 — Virtual İçin Gerekli Alanı Projection'dan Çıkarmayalım

```js
this.birthYear
```

## Örnek 56 — Virtual İçin Gerekli Alanı Projection'dan Çıkarmayalım

```js
select: {
  name: 1,
  _id: 0,
}
```

## Örnek 57 — Virtual İçin Gerekli Alanı Projection'dan Çıkarmayalım

```js
select: {
  name: 1,
  birthYear: 1,
  _id: 0,
}
```

## Örnek 58 — Virtual İçin Gerekli Alanı Projection'dan Çıkarmayalım

```text
Virtual başka bir alandan hesaplanıyor
↓
o alan Query sonucunda mevcut olmalı
```

## Örnek 59 — Virtual ile `lean()` Birlikte Nasıl Davranır?

```text
Query
↓
Mongoose Document
```

## Örnek 60 — Virtual ile `lean()` Birlikte Nasıl Davranır?

```text
Query
↓
sade JavaScript object
```

## Örnek 61 — Virtual ile `lean()` Birlikte Nasıl Davranır?

```js
const director = await Director.findById(
  directorId,
).exec();

console.log(director.age);
```

## Örnek 62 — Virtual ile `lean()` Birlikte Nasıl Davranır?

```text
56
```

## Örnek 63 — Virtual ile `lean()` Birlikte Nasıl Davranır?

```js
const director = await Director.findById(
  directorId,
)
  .lean()
  .exec();

console.log(director.age);
```

## Örnek 64 — Virtual ile `lean()` Birlikte Nasıl Davranır?

```text
undefined
```

## Örnek 65 — Virtual ile `lean()` Birlikte Nasıl Davranır?

```text
Normal Query
↓
Mongoose Document
↓
Schema üzerindeki Virtual kullanılabilir
↓
director.age
↓
56
```

## Örnek 66 — Virtual ile `lean()` Birlikte Nasıl Davranır?

```text
lean() kullanılan Query
↓
sade JavaScript object
↓
normal Mongoose Virtual'ı yok
↓
director.age
↓
undefined
```

## Örnek 67 — Virtual ile `lean()` Birlikte Nasıl Davranır?

```text
Mongoose Document
↓
Virtual kullanılabilir

sade JavaScript object
↓
normal Mongoose Virtual'ı bulunmaz
```

## Örnek 68 — 56'daki Liste Query'miz Ne Olacak?

```js
const moviesQuery = Movie.find(filter)
  .forMovieList()
  .populate({
    path: "director",
    select: {
      name: 1,
      _id: 0,
    },
  })
  .skip(skip)
  .limit(limit)
  .lean();
```

## Örnek 69 — Virtual ile MongoDB'de Arama Yapabilir miyiz?

```js
Director.find({
  age: 56,
});
```

## Örnek 70 — Virtual ile MongoDB'de Arama Yapabilir miyiz?

```text
age
```

## Örnek 71 — Virtual ile MongoDB'de Arama Yapabilir miyiz?

```text
birthYear
```

## Örnek 72 — Virtual ile MongoDB'de Arama Yapabilir miyiz?

```text
MongoDB Query
↓
saklanan alanlarla çalışır

Mongoose Virtual
↓
Document elde edildikten sonra hesaplanır
```

## Örnek 73 — Virtual ile MongoDB'de Arama Yapabilir miyiz?

```text
veritabanında yeni bir alan oluşturdum
```

## Örnek 74 — Virtual Hangi Durumlarda Anlamlıdır?

```text
birthYear
↓
age
```

## Örnek 75 — Virtual Hangi Durumlarda Anlamlıdır?

```text
firstName
lastName
```

## Örnek 76 — Virtual Hangi Durumlarda Anlamlıdır?

```text
fullName
```

## Örnek 77 — Virtual Hangi Durumlarda Anlamlıdır?

```text
price
vatRate
```

## Örnek 78 — Virtual Hangi Durumlarda Anlamlıdır?

```text
priceWithVat
```

## Örnek 79 — Virtual Hangi Durumlarda Anlamlıdır?

```text
kaynak alanlar zaten var
↓
yeni değer bu alanlardan hesaplanabiliyor
↓
yeni değeri ayrıca saklamak zorunda değiliz
```

## Örnek 80 — Virtual Hangi Durumlarda Anlamlıdır?

```text
Document'a ait anlamlı bir özellik gibi davranan
ve tekrar kullanılabilecek
hesaplanmış değerlerde
```

## Örnek 81 — `director.js` Dosyasının Güncel Hâli

```js
import mongoose from "mongoose";

const directorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [
        true,
        "Yönetmen adı zorunludur.",
      ],
    },
    birthYear: {
      type: Number,
    },
    country: {
      type: String,
    },
  },
  {
    timestamps: true,
    id: false,
    toJSON: {
      virtuals: true,
    },
  },
);

directorSchema.virtual("age").get(function () {
  if (
    this.birthYear === undefined ||
    this.birthYear === null
  ) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return currentYear - this.birthYear;
});

export const Director =
  mongoose.models.Director ||
  mongoose.model("Director", directorSchema);
```

## Örnek 82 — `director.js` Dosyasının Güncel Hâli

```text
Schema alanları
↓
name, birthYear, country
↓
MongoDB'de saklanan bilgiler

Virtual
↓
age
↓
Document üzerinde hesaplanan bilgi

Model
↓
Director
```

## Örnek 83 — Postman ile Sonucu Görelim

```http
GET http://localhost:3000/movies/MOVIE_ID
```

## Örnek 84 — Postman ile Sonucu Görelim

```json
{
  "name": "Christopher Nolan",
  "birthYear": 1970,
  "country": "United Kingdom",
  "age": 56
}
```

## Örnek 85 — Postman ile Sonucu Görelim

```json
{
  "name": "Christopher Nolan",
  "birthYear": 1970,
  "country": "United Kingdom"
}
```

## Örnek 86 — Postman ile Sonucu Görelim

```text
Response'ta var
↓
MongoDB'de yok
↓
Mongoose hesapladı
```

## Örnek 87 — 1. `age` Virtual'ını Ekleyin

```js
directorSchema.virtual("age").get(function () {
  if (
    this.birthYear === undefined ||
    this.birthYear === null
  ) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return currentYear - this.birthYear;
});
```

## Örnek 88 — 2. Önce Document Üzerinde Test Edin

```js
console.log(director.birthYear);
console.log(director.age);
```

## Örnek 89 — 3. Virtual'ı Response'a Ekleyin

```js
id: false,
toJSON: {
  virtuals: true,
},
```

## Örnek 90 — 4. MongoDB'de `age` Olmadığını Kontrol Edin

```text
name
birthYear
country
```

## Örnek 91 — 4. MongoDB'de `age` Olmadığını Kontrol Edin

```text
age
```

## Örnek 92 — 5. `lean()` Farkını Deneyin

```js
const director = await Director.findById(
  directorId,
)
  .lean()
  .exec();
```

## Örnek 93 — 5. `lean()` Farkını Deneyin

```js
console.log(director.age);
```

## Örnek 94 — 5. `lean()` Farkını Deneyin

```text
lean()
↓
Mongoose Document yerine sade object
↓
Mongoose Document Virtual'ı çalışmaz
```

## Örnek 95 — 6. Virtual ile Sorgulanabilen Alanı Ayırt Edin

```js
Director.find({
  age: 56,
});
```

## Örnek 96 — 6. Virtual ile Sorgulanabilen Alanı Ayırt Edin

```text
age MongoDB'de saklanan alan değildir
```

## Örnek 97 — 🧠 Akılda Kalsın

```text
MongoDB'de saklanmayan
↓
Mongoose Document üzerinde hesaplanan
↓
bir özellik
```

## Örnek 98 — 🧠 Akılda Kalsın

```text
birthYear
↓
saklanan kaynak bilgi

age
↓
hesaplanan Virtual
```

## Örnek 99 — 🧠 Akılda Kalsın

```js
directorSchema.virtual("age").get(function () {
  ...
});
```

## Örnek 100 — 🧠 Akılda Kalsın

```js
this
```

## Örnek 101 — 🧠 Akılda Kalsın

```js
toJSON: {
  virtuals: true,
}
```

## Örnek 102 — 🧠 Akılda Kalsın

```text
MongoDB'ye kaydedilmez
MongoDB alanı gibi sorgulanamaz
normal lean() sonucunda gelmez
```

## Örnek 103 — 🧠 Akılda Kalsın

```text
kaynak bilgiyi sakla
↓
gerektiğinde türetilmiş bilgiyi hesapla
```

## Örnek 104 — Sonraki Adım

```js
director.age;
```

## Örnek 105 — Sonraki Adım

```js
movie.isHighRated();
```

## Örnek 106 — Sonraki Adım

```js
Movie.countHighRated();
```

## Örnek 107 — Sonraki Adım

```text
movie.isHighRated()
↓
tek bir Document

Movie.countHighRated()
↓
Model / collection seviyesi
```
