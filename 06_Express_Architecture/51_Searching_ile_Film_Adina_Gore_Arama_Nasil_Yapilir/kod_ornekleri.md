# Bölüm 51 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Arama Parametremiz `q` Olsun

```text
q
```

## Örnek 2 — Arama Parametremiz `q` Olsun

```http
GET /movies?q=Dune
```

## Örnek 3 — Arama Parametremiz `q` Olsun

```text
q
```

## Örnek 4 — Arama Parametremiz `q` Olsun

```js
req.query.q
```

## Örnek 5 — Arama Parametremiz `q` Olsun

```text
buildMovieFilter()
```

## Örnek 6 — Tam Eşitlik Neden Yeterli Değil?

```js
{
  title: "Dune",
}
```

## Örnek 7 — Tam Eşitlik Neden Yeterli Değil?

```text
Dune
```

## Örnek 8 — Tam Eşitlik Neden Yeterli Değil?

```text
Dune: Part Two
```

## Örnek 9 — Tam Eşitlik Neden Yeterli Değil?

```text
title içinde
"Dune" metni geçiyor mu?
```

## Örnek 10 — Tam Eşitlik Neden Yeterli Değil?

```js
$regex
```

## Örnek 11 — `$regex` Nedir?

```js
{
  title: {
    $regex: "Dune",
  },
}
```

## Örnek 12 — `$regex` Nedir?

```text
Dune
Dune: Part Two
The Making of Dune
```

## Örnek 13 — `$regex` Nedir?

```text
$gte
↓
sayısal karşılaştırma

$regex
↓
metin deseniyle eşleştirme
```

## Örnek 14 — Büyük ve Küçük Harf Sorunu

```http
GET /movies?q=dune
```

## Örnek 15 — Büyük ve Küçük Harf Sorunu

```text
Dune
```

## Örnek 16 — Büyük ve Küçük Harf Sorunu

```js
$options: "i"
```

## Örnek 17 — Büyük ve Küçük Harf Sorunu

```js
{
  title: {
    $regex: "Dune",
    $options: "i",
  },
}
```

## Örnek 18 — Büyük ve Küçük Harf Sorunu

```text
i
↓
case-insensitive
↓
büyük-küçük harf duyarsız
```

## Örnek 19 — Kullanıcı Metnini Doğrudan `$regex` İçine Vermeli miyiz?

```js
filter.title = {
  $regex: query.q,
  $options: "i",
};
```

## Örnek 20 — Kullanıcı Metnini Doğrudan `$regex` İçine Vermeli miyiz?

```text
.
*
+
?
(
)
[
]
```

## Örnek 21 — `escapeRegex()` Yardımcı Fonksiyonunu Oluşturalım

```js
const regexSpecialChars = [
  "\\",
  ".",
  "*",
  "+",
  "?",
  "^",
  "$",
  "{",
  "}",
  "(",
  ")",
  "|",
  "[",
  "]",
];
```

## Örnek 22 — `escapeRegex()` Yardımcı Fonksiyonunu Oluşturalım

```js
const escapeRegex = (value) => {
  let escapedValue = "";

  for (const char of value) {
    if (regexSpecialChars.includes(char)) {
      escapedValue += "\\";
    }

    escapedValue += char;
  }

  return escapedValue;
};
```

## Örnek 23 — `escapeRegex()` Yardımcı Fonksiyonunu Oluşturalım

```text
D
u
n
e
(
2
0
2
1
)
```

## Örnek 24 — `escapeRegex()` Yardımcı Fonksiyonunu Oluşturalım

```js
regexSpecialChars.includes(char)
```

## Örnek 25 — `escapeRegex()` Yardımcı Fonksiyonunu Oluşturalım

```text
\
```

## Örnek 26 — `escapeRegex()` Yardımcı Fonksiyonunu Oluşturalım

```text
(
↓
\(
```

## Örnek 27 — Arama Metnini Önce Kontrol Edelim

```http
GET /movies?q=
```

## Örnek 28 — Arama Metnini Önce Kontrol Edelim

```js
const search = query.q.trim();
```

## Örnek 29 — Arama Metnini Önce Kontrol Edelim

```js
if (
  search === "" ||
  search.length > 50
) {
```

## Örnek 30 — `buildMovieFilter()` Fonksiyonunu Arama İçin Genişletelim

```text
year
minVoteAverage
```

## Örnek 31 — `buildMovieFilter()` Fonksiyonunu Arama İçin Genişletelim

```js
if (query.q !== undefined) {
  if (typeof query.q !== "string") {
    return {
      filter: null,
      error:
        "q geçerli bir metin olmalıdır.",
    };
  }

  const search = query.q.trim();

  if (
    search === "" ||
    search.length > 50
  ) {
    return {
      filter: null,
      error:
        "q 1 ile 50 karakter arasında olmalıdır.",
    };
  }

  filter.title = {
    $regex: escapeRegex(search),
    $options: "i",
  };
}
```

## Örnek 32 — `buildMovieFilter()` Fonksiyonunu Arama İçin Genişletelim

```http
GET /movies?q=Dune
```

## Örnek 33 — `buildMovieFilter()` Fonksiyonunu Arama İçin Genişletelim

```js
{
  title: {
    $regex: "Dune",
    $options: "i",
  },
}
```

## Örnek 34 — Güncel `buildMovieFilter.js`

```text
src/utils/buildMovieFilter.js
```

## Örnek 35 — Güncel `buildMovieFilter.js`

```js
const regexSpecialChars = [
  "\\",
  ".",
  "*",
  "+",
  "?",
  "^",
  "$",
  "{",
  "}",
  "(",
  ")",
  "|",
  "[",
  "]",
];

const escapeRegex = (value) => {
  let escapedValue = "";

  for (const char of value) {
    if (regexSpecialChars.includes(char)) {
      escapedValue += "\\";
    }

    escapedValue += char;
  }

  return escapedValue;
};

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

  if (query.q !== undefined) {
    if (typeof query.q !== "string") {
      return {
        filter: null,
        error:
          "q geçerli bir metin olmalıdır.",
      };
    }

    const search = query.q.trim();

    if (
      search === "" ||
      search.length > 50
    ) {
      return {
        filter: null,
        error:
          "q 1 ile 50 karakter arasında olmalıdır.",
      };
    }

    filter.title = {
      $regex: escapeRegex(search),
      $options: "i",
    };
  }

  return {
    filter,
    error: null,
  };
};
```

## Örnek 36 — Controller Değişiyor mu?

```js
const {
  filter,
  error,
} = buildMovieFilter(req.query);
```

## Örnek 37 — Controller Değişiyor mu?

```js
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
```

## Örnek 38 — Controller Değişiyor mu?

```js
{
  title: {
    $regex: "Dune",
    $options: "i",
  },
}
```

## Örnek 39 — Controller Değişiyor mu?

```text
Yeni arama davranışı eklendi.
↓
Controller büyümedi.
↓
buildMovieFilter() genişledi.
```

## Örnek 40 — Search ile Pagination Birlikte Çalışır mı?

```http
GET /movies?q=Dune&page=2&limit=10
```

## Örnek 41 — Search ile Pagination Birlikte Çalışır mı?

```js
{
  title: {
    $regex: "Dune",
    $options: "i",
  },
}
```

## Örnek 42 — Search ile Pagination Birlikte Çalışır mı?

```js
Movie.countDocuments(filter);
```

## Örnek 43 — Search ile Pagination Birlikte Çalışır mı?

```js
Movie.find(filter);
```

## Örnek 44 — Search ile Filtering Birlikte Çalışır mı?

```http
GET /movies?q=Dune&year=2021&minVoteAverage=8
```

## Örnek 45 — Search ile Filtering Birlikte Çalışır mı?

```js
{
  releaseYear: 2021,
  voteAverage: {
    $gte: 8,
  },
  title: {
    $regex: "Dune",
    $options: "i",
  },
}
```

## Örnek 46 — Search ile Filtering Birlikte Çalışır mı?

```text
releaseYear = 2021
VE
voteAverage >= 8
VE
title içinde "Dune" geçiyor
```

## Örnek 47 — Postman ile Deneyelim

```http
GET http://localhost:3000/movies?q=Dune
```

## Örnek 48 — Postman ile Deneyelim

```http
GET http://localhost:3000/movies?q=dune
```

## Örnek 49 — Postman ile Deneyelim

```http
GET http://localhost:3000/movies?q=Dune&year=2021
```

## Örnek 50 — Postman ile Deneyelim

```http
GET http://localhost:3000/movies?q=Dune&page=2&limit=5
```

## Örnek 51 — Aramaya Uyan Film Yoksa

```http
GET /movies?q=BulunmayanBirFilm
```

## Örnek 52 — Aramaya Uyan Film Yoksa

```text
totalItems = 0
totalPages = 0
data = []
```

## Örnek 53 — `$regex` ile Index Konusunda Küçük Bir Not

```text
başlığın herhangi bir yerinde
büyük-küçük harf duyarsız
metin araması
```

## Örnek 54 — `$regex` ile Index Konusunda Küçük Bir Not

```text
doğru arama davranışını kur
↓
ölç
↓
gerektiğinde daha gelişmiş çözüm seç
```

## Örnek 55 — 🧠 Akılda Kalsın

```js
{
  title: "Dune",
}
```

## Örnek 56 — 🧠 Akılda Kalsın

```js
{
  title: {
    $regex: "Dune",
    $options: "i",
  },
}
```

## Örnek 57 — 🧠 Akılda Kalsın

```text
$regex
↓
String alanında desen eşleşmesi

$options: "i"
↓
büyük-küçük harf duyarsız arama
```

## Örnek 58 — 🧠 Akılda Kalsın

```js
buildMovieFilter()
```

## Örnek 59 — 🧠 Akılda Kalsın

```text
pagination
filtering
searching
```

## Örnek 60 — Sonraki Adım

```text
yıl
minimum puan
film adı
```

## Örnek 61 — Sonraki Adım

```text
_id
title
releaseYear
voteAverage
createdAt
updatedAt
__v
```

## Örnek 62 — Sonraki Adım

```text
projection
select()
```
