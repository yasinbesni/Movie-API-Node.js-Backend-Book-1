# Bölüm 54 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Aynı Sorgu Kuralları Birçok Yerde Tekrarlanırsa

```text
Document'ı bul
↓
alanlarını değiştir
↓
save()
```

## Örnek 2 — Aynı Sorgu Kuralları Birçok Yerde Tekrarlanırsa

```text
doğrudan update Query'si oluştur
↓
findByIdAndUpdate() / updateOne()
↓
MongoDB güncellemeyi uygulasın
```

## Örnek 3 — Aynı Sorgu Kuralları Birçok Yerde Tekrarlanırsa

```js
const moviesQuery = Movie.find(filter)
  .select({
    title: 1,
    releaseYear: 1,
    voteAverage: 1,
  })
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .skip(skip)
  .limit(limit)
  .lean();
```

## Örnek 4 — Aynı Sorgu Kuralları Birçok Yerde Tekrarlanırsa

```text
Query Helper
↓
açıkça çağırdığımız ortak Query davranışı

Query Middleware
↓
belirli Query'lerde otomatik çalışan ortak kural
```

## Örnek 5 — Birinci Problem: Aynı `select()` ve `sort()` Kodunu Tekrar Yazmak

```text
hangi alanlar dönecek?
↓
select()

hangi sırada dönecek?
↓
sort()
```

## Örnek 6 — Birinci Problem: Aynı `select()` ve `sort()` Kodunu Tekrar Yazmak

```js
Movie.find(filter)
  .select({
    title: 1,
    releaseYear: 1,
    voteAverage: 1,
  })
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  });
```

## Örnek 7 — Birinci Problem: Aynı `select()` ve `sort()` Kodunu Tekrar Yazmak

```js
const highRatedMoviesQuery = Movie.find({
  voteAverage: {
    $gte: 8,
  },
})
  .select({
    title: 1,
    releaseYear: 1,
    voteAverage: 1,
  })
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .lean();
```

## Örnek 8 — Birinci Problem: Aynı `select()` ve `sort()` Kodunu Tekrar Yazmak

```js
Movie.find(filter)
  .select({
    title: 1,
    releaseYear: 1,
    voteAverage: 1,
  })
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  });
```

## Örnek 9 — Birinci Problem: Aynı `select()` ve `sort()` Kodunu Tekrar Yazmak

```js
Movie.find({
  voteAverage: {
    $gte: 8,
  },
})
  .select({
    title: 1,
    releaseYear: 1,
    voteAverage: 1,
  })
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  });
```

## Örnek 10 — Birinci Problem: Aynı `select()` ve `sort()` Kodunu Tekrar Yazmak

```js
.select({
  title: 1,
  releaseYear: 1,
  voteAverage: 1,
})
.sort({
  voteAverage: -1,
  releaseYear: -1,
  _id: 1,
})
```

## Örnek 11 — Query Helper'ı Kendi Query Metodumuz Gibi Düşünelim

```js
find()
select()
sort()
skip()
limit()
lean()
```

## Örnek 12 — Query Helper'ı Kendi Query Metodumuz Gibi Düşünelim

```js
forMovieList()
```

## Örnek 13 — Query Helper'ı Kendi Query Metodumuz Gibi Düşünelim

```js
Movie.find(filter)
  .select({
    title: 1,
    releaseYear: 1,
    voteAverage: 1,
  })
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  });
```

## Örnek 14 — Query Helper'ı Kendi Query Metodumuz Gibi Düşünelim

```js
Movie.find(filter).forMovieList();
```

## Örnek 15 — Query Helper'ı Kendi Query Metodumuz Gibi Düşünelim

```js
forMovieList()
```

## Örnek 16 — `forMovieList()` Query Helper'ını Oluşturalım

```text
src/db/models/movie.js
```

## Örnek 17 — `forMovieList()` Query Helper'ını Oluşturalım

```js
movieSchema.query.forMovieList = function () {
  return this
    .select({
      title: 1,
      releaseYear: 1,
      voteAverage: 1,
    })
    .sort({
      voteAverage: -1,
      releaseYear: -1,
      _id: 1,
    });
};
```

## Örnek 18 — `forMovieList()` Query Helper'ını Oluşturalım

```js
movieSchema.query.forMovieList
```

## Örnek 19 — `forMovieList()` Query Helper'ını Oluşturalım

```text
Movie Query'lerine
↓
forMovieList adında
↓
kendi metodumuzu ekle
```

## Örnek 20 — `forMovieList()` Query Helper'ını Oluşturalım

```js
this
```

## Örnek 21 — `forMovieList()` Query Helper'ını Oluşturalım

```js
Movie.find(filter).forMovieList();
```

## Örnek 22 — `forMovieList()` Query Helper'ını Oluşturalım

```js
Movie.find(filter)
```

## Örnek 23 — `forMovieList()` Query Helper'ını Oluşturalım

```js
.forMovieList()
```

## Örnek 24 — `forMovieList()` Query Helper'ını Oluşturalım

```text
Movie.find(filter)
↓
mevcut Query
↓
forMovieList()
↓
this = mevcut Query
↓
select() ekle
↓
sort() ekle
↓
Query'yi geri döndür
```

## Örnek 25 — `forMovieList()` Query Helper'ını Oluşturalım

```js
return this
  .select(...)
  .sort(...);
```

## Örnek 26 — Neden Arrow Function Kullanmadık?

```js
function () {
```

## Örnek 27 — Neden Arrow Function Kullanmadık?

```js
() => {
```

## Örnek 28 — Neden Arrow Function Kullanmadık?

```text
Mongoose bize this verecekse
↓
normal function kullan
```

## Örnek 29 — Tekrar Eden İki Query Şimdi Nasıl Görünüyor?

```js
Movie.find(filter).forMovieList();
```

## Örnek 30 — Tekrar Eden İki Query Şimdi Nasıl Görünüyor?

```js
Movie.find({
  voteAverage: {
    $gte: 8,
  },
}).forMovieList();
```

## Örnek 31 — Tekrar Eden İki Query Şimdi Nasıl Görünüyor?

```js
movieSchema.query.forMovieList = function () {
  return this
    .select({
      title: 1,
      releaseYear: 1,
      voteAverage: 1,
    })
    .sort({
      voteAverage: -1,
      releaseYear: -1,
      _id: 1,
    });
};
```

## Örnek 32 — Tekrar Eden İki Query Şimdi Nasıl Görünüyor?

```text
alan seçimi
+
sıralama
```

## Örnek 33 — Mevcut `getMovies` Query'mizi Güncelleyelim

```js
const moviesQuery = Movie.find(filter)
  .select({
    title: 1,
    releaseYear: 1,
    voteAverage: 1,
  })
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .skip(skip)
  .limit(limit)
  .lean();
```

## Örnek 34 — Mevcut `getMovies` Query'mizi Güncelleyelim

```js
const moviesQuery = Movie.find(filter)
  .forMovieList()
  .skip(skip)
  .limit(limit)
  .lean();
```

## Örnek 35 — Mevcut `getMovies` Query'mizi Güncelleyelim

```text
select
+
sort
```

## Örnek 36 — Mevcut `getMovies` Query'mizi Güncelleyelim

```js
forMovieList()
```

## Örnek 37 — Mevcut `getMovies` Query'mizi Güncelleyelim

```js
const moviesQuery = Movie.find(filter)
  .forMovieList()
  .skip(skip)
  .limit(limit)
  .lean();
```

## Örnek 38 — Mevcut `getMovies` Query'mizi Güncelleyelim

```js
const movies = await moviesQuery.exec();
```

## Örnek 39 — İkinci Problem: `runValidators: true` Değerini Unutmak

```js
const updateMovieQuery = Movie.findByIdAndUpdate(
  movieId,
  {
    $set: fieldsToSet,
  },
  {
    returnDocument: "after",
    runValidators: true,
  },
);
```

## Örnek 40 — İkinci Problem: `runValidators: true` Değerini Unutmak

```js
runValidators: true
```

## Örnek 41 — İkinci Problem: `runValidators: true` Değerini Unutmak

```js
const movie = await Movie.findOneAndUpdate(
  {
    title: "Dune",
  },
  {
    $set: {
      voteAverage: 8.5,
    },
  },
  {
    returnDocument: "after",
    runValidators: true,
  },
).exec();
```

## Örnek 42 — İkinci Problem: `runValidators: true` Değerini Unutmak

```js
runValidators: true
```

## Örnek 43 — İkinci Problem: `runValidators: true` Değerini Unutmak

```js
runValidators: true
```

## Örnek 44 — İkinci Problem: `runValidators: true` Değerini Unutmak

```js
Movie.findOneAndUpdate(
  { title: "Dune" },
  {
    $set: {
      voteAverage: 11,
    },
  },
  {
    returnDocument: "after",
  },
);
```

## Örnek 45 — İkinci Problem: `runValidators: true` Değerini Unutmak

```text
voteAverage <= 10
```

## Örnek 46 — Middleware'i “Araya Giren Otomatik Kod” Olarak Düşünelim

```text
Request
↓
middleware
↓
Controller
```

## Örnek 47 — Middleware'i “Araya Giren Otomatik Kod” Olarak Düşünelim

```text
findOneAndUpdate Query'si
↓
Query çalışmadan hemen önce
↓
runValidators: true ekle
↓
Query çalışsın
```

## Örnek 48 — Middleware'i “Araya Giren Otomatik Kod” Olarak Düşünelim

```js
pre()
```

## Örnek 49 — Middleware'i “Araya Giren Otomatik Kod” Olarak Düşünelim

```text
önce
```

## Örnek 50 — `findOneAndUpdate` İçin Middleware Ekleyelim

```text
src/db/models/movie.js
```

## Örnek 51 — `findOneAndUpdate` İçin Middleware Ekleyelim

```js
movieSchema.pre(
  "findOneAndUpdate",
  function () {
    this.setOptions({
      runValidators: true,
    });
  },
);
```

## Örnek 52 — `findOneAndUpdate` İçin Middleware Ekleyelim

```js
movieSchema.pre(
```

## Örnek 53 — `findOneAndUpdate` İçin Middleware Ekleyelim

```text
bir Mongoose işlemi çalışmadan önce
↓
bu kodu çalıştır
```

## Örnek 54 — `findOneAndUpdate` İçin Middleware Ekleyelim

```js
"findOneAndUpdate"
```

## Örnek 55 — `findOneAndUpdate` İçin Middleware Ekleyelim

```text
findOneAndUpdate Query'si
↓
pre middleware
↓
runValidators: true
↓
Query çalışır
```

## Örnek 56 — `findOneAndUpdate` İçin Middleware Ekleyelim

```js
this
```

## Örnek 57 — `findOneAndUpdate` İçin Middleware Ekleyelim

```js
this.setOptions({
  runValidators: true,
});
```

## Örnek 58 — Middleware'in Gerçekten Çalıştığını Terminalde Görelim

```js
movieSchema.pre(
  "findOneAndUpdate",
  function () {
    console.log(
      "Middleware öncesi:",
      this.getOptions().runValidators,
    );

    this.setOptions({
      runValidators: true,
    });

    console.log(
      "Middleware sonrası:",
      this.getOptions().runValidators,
    );
  },
);
```

## Örnek 59 — Middleware'in Gerçekten Çalıştığını Terminalde Görelim

```js
runValidators: true
```

## Örnek 60 — Middleware'in Gerçekten Çalıştığını Terminalde Görelim

```js
const updateMovieQuery = Movie.findByIdAndUpdate(
  movieId,
  {
    $set: fieldsToSet,
  },
  {
    returnDocument: "after",
  },
);
```

## Örnek 61 — Middleware'in Gerçekten Çalıştığını Terminalde Görelim

```http
PATCH http://localhost:3000/movies/MOVIE_ID
```

## Örnek 62 — Middleware'in Gerçekten Çalıştığını Terminalde Görelim

```json
{
  "voteAverage": 8.7
}
```

## Örnek 63 — Middleware'in Gerçekten Çalıştığını Terminalde Görelim

```text
Middleware öncesi: undefined
Middleware sonrası: true
```

## Örnek 64 — Middleware'in Gerçekten Çalıştığını Terminalde Görelim

```text
Query geldi
↓
runValidators henüz yoktu
↓
middleware çalıştı
↓
runValidators true oldu
```

## Örnek 65 — Middleware'in Gerçekten Çalıştığını Terminalde Görelim

```js
movieSchema.pre(
  "findOneAndUpdate",
  function () {
    this.setOptions({
      runValidators: true,
    });
  },
);
```

## Örnek 66 — Peki Biz `findByIdAndUpdate()` Kullanıyorduk

```js
Movie.findByIdAndUpdate(...)
```

## Örnek 67 — Peki Biz `findByIdAndUpdate()` Kullanıyorduk

```js
"findOneAndUpdate"
```

## Örnek 68 — Peki Biz `findByIdAndUpdate()` Kullanıyorduk

```js
findByIdAndUpdate(id, update, options)
```

## Örnek 69 — Peki Biz `findByIdAndUpdate()` Kullanıyorduk

```js
pre("findOneAndUpdate")
```

## Örnek 70 — Peki Biz `findByIdAndUpdate()` Kullanıyorduk

```text
findByIdAndUpdate(movieId, ...)
↓
_id ile findOneAndUpdate
↓
pre("findOneAndUpdate")
↓
runValidators: true
↓
update Query'si çalışır
```

## Örnek 71 — Validation'ı Postman ile de Doğrulayalım

```js
runValidators: true
```

## Örnek 72 — Validation'ı Postman ile de Doğrulayalım

```http
PATCH http://localhost:3000/movies/MOVIE_ID
```

## Örnek 73 — Validation'ı Postman ile de Doğrulayalım

```json
{
  "voteAverage": 11
}
```

## Örnek 74 — Validation'ı Postman ile de Doğrulayalım

```text
Controller
↓
findByIdAndUpdate()
↓
Query Middleware
↓
runValidators: true
↓
Schema validation
↓
11 geçersiz
```

## Örnek 75 — Query Helper ile Query Middleware'i Yan Yana Koyalım

```js
Movie.find(filter).forMovieList();
```

## Örnek 76 — Query Helper ile Query Middleware'i Yan Yana Koyalım

```js
.forMovieList()
```

## Örnek 77 — Query Helper ile Query Middleware'i Yan Yana Koyalım

```js
.pre(...)
```

## Örnek 78 — Query Helper ile Query Middleware'i Yan Yana Koyalım

```js
Movie.findByIdAndUpdate(...)
```

## Örnek 79 — Query Helper ile Query Middleware'i Yan Yana Koyalım

```text
Query Helper
↓
ben çağırırım

Query Middleware
↓
ilgili Query çalışınca otomatik çalışır
```

## Örnek 80 — Her Tekrarı Helper veya Middleware'e Taşımayalım

```js
.sort({ releaseYear: -1 })
```

## Örnek 81 — Her Tekrarı Helper veya Middleware'e Taşımayalım

```text
forMovieList()
↓
Movie listesine ait ortak alan + sıralama davranışı
```

## Örnek 82 — Her Tekrarı Helper veya Middleware'e Taşımayalım

```text
pre("findOneAndUpdate")
↓
findOneAndUpdate ailesinde update validation'ı açık tut
```

## Örnek 83 — Schema İçindeki Sıra Nasıl Olmalı?

```text
Schema'yı oluştur
↓
Query Helper'ı ekle
↓
Query Middleware'i ekle
↓
Model'ı oluştur
```

## Örnek 84 — Schema İçindeki Sıra Nasıl Olmalı?

```js
const movieSchema = new mongoose.Schema(
  {
    // alanlar
  },
  {
    timestamps: true,
  },
);

movieSchema.query.forMovieList = function () {
  // ortak Query davranışı
};

movieSchema.pre(
  "findOneAndUpdate",
  function () {
    // otomatik Query davranışı
  },
);

export const Movie =
  mongoose.models.Movie ||
  mongoose.model("Movie", movieSchema);
```

## Örnek 85 — `movie.js` Dosyasının Güncel Hâli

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

movieSchema.query.forMovieList = function () {
  return this
    .select({
      title: 1,
      releaseYear: 1,
      voteAverage: 1,
    })
    .sort({
      voteAverage: -1,
      releaseYear: -1,
      _id: 1,
    });
};

movieSchema.pre(
  "findOneAndUpdate",
  function () {
    this.setOptions({
      runValidators: true,
    });
  },
);

export const Movie =
  mongoose.models.Movie ||
  mongoose.model("Movie", movieSchema);
```

## Örnek 86 — `movie.js` Dosyasının Güncel Hâli

```text
Schema alanları
↓
Movie verisinin yapısı ve validation kuralları

Query Helper
↓
isteyerek çağırdığımız ortak Query davranışı

Query Middleware
↓
belirli Query'lerde otomatik uygulanan ortak kural
```

## Örnek 87 — Controller Tarafındaki Değişiklikleri Birlikte Görelim

```text
select()
+
sort()
```

## Örnek 88 — Controller Tarafındaki Değişiklikleri Birlikte Görelim

```js
.forMovieList()
```

## Örnek 89 — Controller Tarafındaki Değişiklikleri Birlikte Görelim

```js
runValidators: true
```

## Örnek 90 — Controller Tarafındaki Değişiklikleri Birlikte Görelim

```text
forMovieList()
↓
Controller açıkça çağırır

runValidators
↓
Query Middleware otomatik ekler
```

## Örnek 91 — 1. Query Helper'ı Deneyin

```js
movieSchema.query.forMovieList = function () {
  return this
    .select({
      title: 1,
      releaseYear: 1,
      voteAverage: 1,
    })
    .sort({
      voteAverage: -1,
      releaseYear: -1,
      _id: 1,
    });
};
```

## Örnek 92 — 1. Query Helper'ı Deneyin

```js
const moviesQuery = Movie.find(filter)
  .forMovieList()
  .skip(skip)
  .limit(limit)
  .lean();
```

## Örnek 93 — 1. Query Helper'ı Deneyin

```http
GET http://localhost:3000/movies?page=1&limit=5
```

## Örnek 94 — 1. Query Helper'ı Deneyin

```text
_id
title
releaseYear
voteAverage
```

## Örnek 95 — 2. Middleware'in Query'yi Değiştirdiğini Görün

```js
movieSchema.pre(
  "findOneAndUpdate",
  function () {
    console.log(
      "Middleware öncesi:",
      this.getOptions().runValidators,
    );

    this.setOptions({
      runValidators: true,
    });

    console.log(
      "Middleware sonrası:",
      this.getOptions().runValidators,
    );
  },
);
```

## Örnek 96 — 2. Middleware'in Query'yi Değiştirdiğini Görün

```js
runValidators: true
```

## Örnek 97 — 2. Middleware'in Query'yi Değiştirdiğini Görün

```text
Middleware öncesi: undefined
Middleware sonrası: true
```

## Örnek 98 — 2. Middleware'in Query'yi Değiştirdiğini Görün

```json
{
  "voteAverage": 11
}
```

## Örnek 99 — 2. Middleware'in Query'yi Değiştirdiğini Görün

```text
Query Helper'ı Query zincirinde ben çağırırım.

Query Middleware ilgili Query işlemi çalıştığında otomatik devreye girer.
```

## Örnek 100 — 🧠 Akılda Kalsın

```text
tekrar kullanılabilir Query davranışı
↓
anlamlı bir isim ver
↓
Query zincirinde açıkça çağır
```

## Örnek 101 — 🧠 Akılda Kalsın

```js
Movie.find(filter).forMovieList();
```

## Örnek 102 — 🧠 Akılda Kalsın

```text
mevcut Mongoose Query'si
```

## Örnek 103 — 🧠 Akılda Kalsın

```text
belirli Query işlemi
↓
öncesinde veya sonrasında
↓
otomatik davranış çalıştır
```

## Örnek 104 — 🧠 Akılda Kalsın

```js
pre("findOneAndUpdate")
```

## Örnek 105 — 🧠 Akılda Kalsın

```text
Query Helper
↓
ben çağırırım

Query Middleware
↓
ilgili Query çalışınca otomatik çalışır
```

## Örnek 106 — Sonraki Adım

```text
title
releaseYear
voteAverage
```

## Örnek 107 — Sonraki Adım

```text
yönetmen
oyuncular
türler
```

## Örnek 108 — Sonraki Adım

```text
embedding
referencing
```
