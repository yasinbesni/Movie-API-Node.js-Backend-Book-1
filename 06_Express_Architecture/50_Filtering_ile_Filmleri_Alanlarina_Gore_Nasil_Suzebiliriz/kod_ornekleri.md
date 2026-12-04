# Bölüm 50 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Yalnızca 2021 Yılındaki Filmleri Görmek İstiyoruz

```text
parsePaginationParams()
↓
page ve limit değerlerini al

countDocuments()
↓
sayım Query'sini oluştur

find()
↓
liste Query'sini oluştur

sort + skip + limit
↓
liste Query'sini hazırla

exec()
↓
Query'leri çalıştır

calculatePaginationData()
↓
totalPages, hasNext ve hasPrevious hesapla
```

## Örnek 2 — Yalnızca 2021 Yılındaki Filmleri Görmek İstiyoruz

```js
Movie.find({});
```

## Örnek 3 — Filtreleme Nedir?

```text
releaseYear = 2021
```

## Örnek 4 — Filtreleme Nedir?

```text
Dune
Film A
Film B
Film D
```

## Örnek 5 — Filtreleme Nedir?

```text
Document oluşturmaz
Document güncellemez
Document silmez
```

## Örnek 6 — Filtreleme Nedir?

```text
hangi Document'lar sorgu sonucuna girecek?
```

## Örnek 7 — `find({})` İçindeki Boş Nesne Ne Anlatıyordu?

```js
Movie.find({});
```

## Örnek 8 — `find({})` İçindeki Boş Nesne Ne Anlatıyordu?

```js
{}
```

## Örnek 9 — `find({})` İçindeki Boş Nesne Ne Anlatıyordu?

```js
Movie.find({
  releaseYear: 2021,
});
```

## Örnek 10 — `find({})` İçindeki Boş Nesne Ne Anlatıyordu?

```text
releaseYear
↓
kontrol edilen alan

2021
↓
aranan değer
```

## Örnek 11 — Bu Bir Eşitlik Filtresidir

```js
{
  releaseYear: 2021,
}
```

## Örnek 12 — Bu Bir Eşitlik Filtresidir

```text
releaseYear = 2021
```

## Örnek 13 — Bu Bir Eşitlik Filtresidir

```js
===
```

## Örnek 14 — Bu Bir Eşitlik Filtresidir

```js
Movie.find({
  title: "Dune",
});
```

## Örnek 15 — Kullanıcı Yılı Query Parameter Olarak Göndersin

```http
GET /movies?page=2&limit=10
```

## Örnek 16 — Kullanıcı Yılı Query Parameter Olarak Göndersin

```http
GET /movies?year=2021
```

## Örnek 17 — Kullanıcı Yılı Query Parameter Olarak Göndersin

```js
req.query.year
```

## Örnek 18 — Kullanıcı Yılı Query Parameter Olarak Göndersin

```text
Query parameter
↓
year

Movie alanı
↓
releaseYear
```

## Örnek 19 — Kullanıcı Yılı Query Parameter Olarak Göndersin

```text
year
↓
releaseYear filtresi
```

## Örnek 20 — Filtre Kurallarını da Controller'a Yığmayalım

```text
src/utils/parsePaginationParams.js
```

## Örnek 21 — Filtre Kurallarını da Controller'a Yığmayalım

```text
src/utils/calculatePaginationData.js
```

## Örnek 22 — Filtre Kurallarını da Controller'a Yığmayalım

```text
src/utils/buildMovieFilter.js
```

## Örnek 23 — Filtre Kurallarını da Controller'a Yığmayalım

```text
filter query'lerini oku
↓
değerleri kontrol et
↓
Mongoose'un kullanacağı filter nesnesini oluştur
```

## Örnek 24 — Önce Sayısal Filtre Değerini Hazırlayan Küçük Fonksiyon

```js
const parseFilterNumber = (value) => {
  if (
    typeof value !== "string" ||
    value.trim() === ""
  ) {
    return null;
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return null;
  }

  return number;
};
```

## Örnek 25 — Önce Sayısal Filtre Değerini Hazırlayan Küçük Fonksiyon

```text
"2021"
↓
2021

"8.3"
↓
8.3
```

## Örnek 26 — Önce Sayısal Filtre Değerini Hazırlayan Küçük Fonksiyon

```js
Number.isFinite(number)
```

## Örnek 27 — Önce Sayısal Filtre Değerini Hazırlayan Küçük Fonksiyon

```js
Number.isFinite(2021); // true
Number.isFinite(8.3);  // true
Number.isFinite(NaN);  // false
Number.isFinite(Infinity); // false
```

## Örnek 28 — Önce Sayısal Filtre Değerini Hazırlayan Küçük Fonksiyon

```js
const number = Number(value);
```

## Örnek 29 — Önce Sayısal Filtre Değerini Hazırlayan Küçük Fonksiyon

```text
Number.isFinite()
↓
Değer geçerli ve sonlu bir sayı mı?
↓
8.3 gibi ondalıklı sayıları da kabul eder.

Number.isSafeInteger()
↓
Değer güvenli bir tam sayı mı?
↓
8.3 gibi ondalıklı sayıları kabul etmez.
```

## Örnek 30 — Önce Sayısal Filtre Değerini Hazırlayan Küçük Fonksiyon

```js
null
```

## Örnek 31 — Önce Sayısal Filtre Değerini Hazırlayan Küçük Fonksiyon

```js
value.trim() === ""
```

## Örnek 32 — Önce Sayısal Filtre Değerini Hazırlayan Küçük Fonksiyon

```js
Number("");
```

## Örnek 33 — `year` Filtresini Oluşturalım

```js
export const buildMovieFilter = (query) => {
  const filter = {};

  if (query.year !== undefined) {
    const year = parseFilterNumber(query.year);

    if (
      !Number.isSafeInteger(year) ||
      year < 1888
    ) {
      return {
        filter: null,
        error:
          "year 1888 veya daha büyük tam sayı olmalıdır.",
      };
    }

    filter.releaseYear = year;
  }

  return {
    filter,
    error: null,
  };
};
```

## Örnek 34 — `year` Filtresini Oluşturalım

```text
başarılıysa
filter → kullanılabilir filtre
error  → null

başarısızsa
filter → null
error  → kullanıcıya gönderilecek hata mesajı
```

## Örnek 35 — `year` Filtresini Oluşturalım

```js
const filter = {};
```

## Örnek 36 — `year` Filtresini Oluşturalım

```http
GET /movies?year=2021
```

## Örnek 37 — `year` Filtresini Oluşturalım

```js
filter.releaseYear = year;
```

## Örnek 38 — `year` Filtresini Oluşturalım

```js
{
  releaseYear: 2021,
}
```

## Örnek 39 — Peki “Puanı En Az 8 Olanlar” Nasıl Seçilir?

```text
voteAverage = 8
```

## Örnek 40 — Peki “Puanı En Az 8 Olanlar” Nasıl Seçilir?

```text
8.0
8.3
8.7
9.0
```

## Örnek 41 — Peki “Puanı En Az 8 Olanlar” Nasıl Seçilir?

```js
$gte
```

## Örnek 42 — Peki “Puanı En Az 8 Olanlar” Nasıl Seçilir?

```text
greater than or equal
↓
büyük veya eşit
```

## Örnek 43 — Peki “Puanı En Az 8 Olanlar” Nasıl Seçilir?

```js
{
  voteAverage: {
    $gte: 8,
  },
}
```

## Örnek 44 — Minimum Puanı da Yardımcı Fonksiyona Ekleyelim

```text
minVoteAverage
```

## Örnek 45 — Minimum Puanı da Yardımcı Fonksiyona Ekleyelim

```http
GET /movies?minVoteAverage=8
```

## Örnek 46 — Minimum Puanı da Yardımcı Fonksiyona Ekleyelim

```http
GET /movies?year=2021&minVoteAverage=8
```

## Örnek 47 — Minimum Puanı da Yardımcı Fonksiyona Ekleyelim

```js
if (query.minVoteAverage !== undefined) {
  const minVoteAverage = parseFilterNumber(query.minVoteAverage);

  if (
    minVoteAverage === null ||
    minVoteAverage < 0 ||
    minVoteAverage > 10
  ) {
    return {
      filter: null,
      error:
        "minVoteAverage 0 ile 10 arasında sayı olmalıdır.",
    };
  }

  filter.voteAverage = {
    $gte: minVoteAverage,
  };
}
```

## Örnek 48 — Minimum Puanı da Yardımcı Fonksiyona Ekleyelim

```text
8.3
8.75
```

## Örnek 49 — Minimum Puanı da Yardımcı Fonksiyona Ekleyelim

```text
0 ile 10
```

## Örnek 50 — `buildMovieFilter.js` Dosyasının Tam Hâli

```text
src/utils/buildMovieFilter.js
```

## Örnek 51 — `buildMovieFilter.js` Dosyasının Tam Hâli

```js
const parseFilterNumber = (value) => {
  if (
    typeof value !== "string" ||
    value.trim() === ""
  ) {
    return null;
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return null;
  }

  return number;
};

export const buildMovieFilter = (query) => {
  const filter = {};

  if (query.year !== undefined) {
    const year = parseFilterNumber(query.year);

    if (
      !Number.isSafeInteger(year) ||
      year < 1888
    ) {
      return {
        filter: null,
        error:
          "year 1888 veya daha büyük tam sayı olmalıdır.",
      };
    }

    filter.releaseYear = year;
  }

  if (query.minVoteAverage !== undefined) {
    const minVoteAverage = parseFilterNumber(query.minVoteAverage);

    if (
      minVoteAverage === null ||
      minVoteAverage < 0 ||
      minVoteAverage > 10
    ) {
      return {
        filter: null,
        error:
          "minVoteAverage 0 ile 10 arasında sayı olmalıdır.",
      };
    }

    filter.voteAverage = {
      $gte: minVoteAverage,
    };
  }

  return {
    filter,
    error: null,
  };
};
```

## Örnek 52 — Filtre Nesnesi Hangi Hâllere Gelebilir?

```http
GET /movies
```

## Örnek 53 — Filtre Nesnesi Hangi Hâllere Gelebilir?

```js
{}
```

## Örnek 54 — Filtre Nesnesi Hangi Hâllere Gelebilir?

```http
GET /movies?year=2021
```

## Örnek 55 — Filtre Nesnesi Hangi Hâllere Gelebilir?

```js
{
  releaseYear: 2021,
}
```

## Örnek 56 — Filtre Nesnesi Hangi Hâllere Gelebilir?

```http
GET /movies?minVoteAverage=8
```

## Örnek 57 — Filtre Nesnesi Hangi Hâllere Gelebilir?

```js
{
  voteAverage: {
    $gte: 8,
  },
}
```

## Örnek 58 — Filtre Nesnesi Hangi Hâllere Gelebilir?

```http
GET /movies?year=2021&minVoteAverage=8
```

## Örnek 59 — Filtre Nesnesi Hangi Hâllere Gelebilir?

```js
{
  releaseYear: 2021,
  voteAverage: {
    $gte: 8,
  },
}
```

## Örnek 60 — Filtre Nesnesi Hangi Hâllere Gelebilir?

```text
releaseYear = 2021
VE
voteAverage >= 8
```

## Örnek 61 — `countDocuments()` da Aynı Filtreyi Kullanmalı

```js
await Movie.countDocuments({});
```

## Örnek 62 — `countDocuments()` da Aynı Filtreyi Kullanmalı

```http
GET /movies?year=2021
```

## Örnek 63 — `countDocuments()` da Aynı Filtreyi Kullanmalı

```js
const totalItems = await Movie.countDocuments({});

const movies = await Movie.find(filter);
```

## Örnek 64 — `countDocuments()` da Aynı Filtreyi Kullanmalı

```js
const countQuery = Movie.countDocuments(filter);

const moviesQuery = Movie.find(filter);
```

## Örnek 65 — `countDocuments()` da Aynı Filtreyi Kullanmalı

```text
filter
↓
aynı koşullar

countQuery
↓
filtreye uyan kaç film var?

moviesQuery
↓
filtreye uyan hangi filmler var?
```

## Örnek 66 — Controller'da Önceki Yardımcıları Yeniden Kullanıyoruz

```text
parsePaginationParams()
↓
page ve limit

buildMovieFilter()
↓
iki Query'nin de kullanacağı filter

countDocuments(filter)
↓
sayım Query'si

find(filter)
↓
liste Query'si

calculatePaginationData()
↓
pagination metadata
```

## Örnek 67 — Controller'da Önceki Yardımcıları Yeniden Kullanıyoruz

```text
src/controllers/movies.js
```

## Örnek 68 — Controller'da Önceki Yardımcıları Yeniden Kullanıyoruz

```js
import {
  parsePaginationParams,
} from "../utils/parsePaginationParams.js";

import {
  calculatePaginationData,
} from "../utils/calculatePaginationData.js";

import {
  buildMovieFilter,
} from "../utils/buildMovieFilter.js";
```

## Örnek 69 — `getMovies` Controller'ının Güncel Hâli

```js
import {
  parsePaginationParams,
} from "../utils/parsePaginationParams.js";

import {
  calculatePaginationData,
} from "../utils/calculatePaginationData.js";

import {
  buildMovieFilter,
} from "../utils/buildMovieFilter.js";

export const getMovies = async (req, res) => {
  const {
    page,
    limit,
  } = parsePaginationParams(req.query);

  const {
    filter,
    error,
  } = buildMovieFilter(req.query);

  if (error !== null) {
    return res.status(400).json({
      message: error,
    });
  }

  const skip = (page - 1) * limit;

  const countQuery = Movie.countDocuments(filter);

  const moviesQuery = Movie.find(filter)
    .sort({
      voteAverage: -1,
      releaseYear: -1,
      _id: 1,
    })
    .skip(skip)
    .limit(limit);

  const totalItems = await countQuery.exec();

  const movies = await moviesQuery.exec();

  const {
    totalPages,
    hasNext,
    hasPrevious,
  } = calculatePaginationData(totalItems, limit, page);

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
};
```

## Örnek 70 — `getMovies` Controller'ının Güncel Hâli

```text
filter
↙          ↘
countQuery  moviesQuery
```

## Örnek 71 — `getMovies` Controller'ının Güncel Hâli

```text
Query'leri hazırla
↓
exec() ile çalıştır
↓
sonuçları al
```

## Örnek 72 — Postman ile Deneyelim

```http
GET http://localhost:3000/movies?year=2021
```

## Örnek 73 — Postman ile Deneyelim

```http
GET http://localhost:3000/movies?minVoteAverage=8
```

## Örnek 74 — Postman ile Deneyelim

```http
GET http://localhost:3000/movies?year=2021&minVoteAverage=8
```

## Örnek 75 — Postman ile Deneyelim

```http
GET http://localhost:3000/movies?year=2021&minVoteAverage=8&page=2&limit=10
```

## Örnek 76 — Filtreye Uyan Film Yoksa 404 mü?

```text
totalItems = 0
totalPages = 0
hasNext = false
hasPrevious = false
data = []
```

## Örnek 77 — Geçersiz Filtre Değeri Ne Olur?

```http
GET /movies?year=abc
```

## Örnek 78 — Geçersiz Filtre Değeri Ne Olur?

```js
buildMovieFilter()
```

## Örnek 79 — Geçersiz Filtre Değeri Ne Olur?

```http
400 Bad Request
```

## Örnek 80 — Geçersiz Filtre Değeri Ne Olur?

```http
GET /movies?minVoteAverage=11
```

## Örnek 81 — Geçersiz Filtre Değeri Ne Olur?

```text
default değere dön
```

## Örnek 82 — Geçersiz Filtre Değeri Ne Olur?

```text
400 Bad Request
```

## Örnek 83 — Neden `Movie.find(req.query)` Yazmıyoruz?

```js
Movie.find(req.query);
```

## Örnek 84 — Neden `Movie.find(req.query)` Yazmıyoruz?

```http
GET /movies?year=2021&minVoteAverage=8&page=2&limit=10
```

## Örnek 85 — Neden `Movie.find(req.query)` Yazmıyoruz?

```text
year
minVoteAverage
page
limit
```

## Örnek 86 — Neden `Movie.find(req.query)` Yazmıyoruz?

```js
filter
```

## Örnek 87 — 🧠 Akılda Kalsın

```text
hangi Document'lar sorgu sonucuna girecek?
```

## Örnek 88 — 🧠 Akılda Kalsın

```js
{
  releaseYear: 2021,
}
```

## Örnek 89 — 🧠 Akılda Kalsın

```js
{
  voteAverage: {
    $gte: 8,
  },
}
```

## Örnek 90 — 🧠 Akılda Kalsın

```text
src/utils/buildMovieFilter.js
```

## Örnek 91 — 🧠 Akılda Kalsın

```text
parsePaginationParams()
↓
page + limit

buildMovieFilter()
↓
filter

calculatePaginationData()
↓
pagination metadata
```

## Örnek 92 — 🧠 Akılda Kalsın

```js
const countQuery = Movie.countDocuments(filter);

const moviesQuery = Movie.find(filter);
```

## Örnek 93 — 🧠 Akılda Kalsın

```js
const totalItems = await countQuery.exec();

const movies = await moviesQuery.exec();
```

## Örnek 94 — Sonraki Adım

```text
yıl
minimum puan
```

## Örnek 95 — Sonraki Adım

```js
{
  title: "Dune",
}
```

## Örnek 96 — Sonraki Adım

```js
$regex
```

## Örnek 97 — Sonraki Adım

```text
buildMovieFilter()
```
