# Bölüm 52 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Neden Projection'a İhtiyaç Duyuyoruz?

```json
{
  "_id": "66d5f6c3e33c4f0012345678",
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3,
  "createdAt": "2026-09-02T05:30:00.000Z",
  "updatedAt": "2026-09-02T08:15:00.000Z",
  "__v": 0
}
```

## Örnek 2 — Neden Projection'a İhtiyaç Duyuyoruz?

```text
_id
title
releaseYear
voteAverage
```

## Örnek 3 — Neden Projection'a İhtiyaç Duyuyoruz?

```text
Document'ları bul
↓
ama Response'a yalnızca gerekli alanları koy
```

## Örnek 4 — Projection Nedir?

```text
title
releaseYear
voteAverage
```

## Örnek 5 — Projection Nedir?

```js
{
  title: 1,
  releaseYear: 1,
  voteAverage: 1,
}
```

## Örnek 6 — Projection Nedir?

```text
1
↓
bu alanı sonuca dahil et
```

## Örnek 7 — Projection Nedir?

```json
{
  "_id": "66d5f6c3e33c4f0012345678",
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 8 — Projection Nedir?

```js
{
  title: 1,
  releaseYear: 1,
  voteAverage: 1,
  _id: 0,
}
```

## Örnek 9 — Projection Nedir?

```http
GET /movies/:movieId
```

## Örnek 10 — Filtering ile Projection'ın Görevleri Farklıdır

```text
hangi Document'lar sonuca girecek?
```

## Örnek 11 — Filtering ile Projection'ın Görevleri Farklıdır

```js
{
  releaseYear: 2021,
}
```

## Örnek 12 — Filtering ile Projection'ın Görevleri Farklıdır

```text
getirilen Document'ların hangi alanları sonuçta yer alacak?
```

## Örnek 13 — Filtering ile Projection'ın Görevleri Farklıdır

```text
filter
↓
hangi Document'lar?

projection
↓
o Document'ların hangi alanları?
```

## Örnek 14 — Filtering ile Projection'ın Görevleri Farklıdır

```js
const filter = {
  releaseYear: 2021,
};

const projection = {
  title: 1,
  voteAverage: 1,
};

const movies = await Movie.find(
  filter,
  projection,
).exec();
```

## Örnek 15 — Filtering ile Projection'ın Görevleri Farklıdır

```json
[
  {
    "_id": "66d5f6c3e33c4f0012345678",
    "title": "Dune",
    "voteAverage": 8.3
  },
  {
    "_id": "66d5f6c3e33c4f0012345679",
    "title": "Luca",
    "voteAverage": 7.4
  }
]
```

## Örnek 16 — Projection'da İki Yol: Alan Seçmek veya Alan Çıkarmak

```js
{
  _id: "66d5f6c3e33c4f0012345678",
  title: "Dune",
  releaseYear: 2021,
  voteAverage: 8.3,
  __v: 0,
  createdAt: "...",
  updatedAt: "...",
}
```

## Örnek 17 — 1. Sadece istediğimiz alanları seçmek

```js
{
  title: 1,
  releaseYear: 1,
  voteAverage: 1,
}
```

## Örnek 18 — 1. Sadece istediğimiz alanları seçmek

```js
{
  _id: "66d5f6c3e33c4f0012345678",
  title: "Dune",
  releaseYear: 2021,
  voteAverage: 8.3,
}
```

## Örnek 19 — 2. Sadece istemediğimiz alanları çıkarmak

```js
{
  __v: 0,
  createdAt: 0,
  updatedAt: 0,
}
```

## Örnek 20 — 2. Sadece istemediğimiz alanları çıkarmak

```js
{
  _id: "66d5f6c3e33c4f0012345678",
  title: "Dune",
  releaseYear: 2021,
  voteAverage: 8.3,
}
```

## Örnek 21 — Neden `1` ve `0` kullanımını karıştırmıyoruz?

```text
1 kullanıyorsak
↓
hangi alanların kalacağını söylüyoruz

0 kullanıyorsak
↓
hangi alanların çıkarılacağını söylüyoruz
```

## Örnek 22 — Neden `1` ve `0` kullanımını karıştırmıyoruz?

```js
{
  title: 1,
  releaseYear: 0,
}
```

## Örnek 23 — Neden `1` ve `0` kullanımını karıştırmıyoruz?

```js
{
  title: 1,
  releaseYear: 1,
  _id: 0,
}
```

## Örnek 24 — Neden `1` ve `0` kullanımını karıştırmıyoruz?

```js
{
  title: "Dune",
  releaseYear: 2021,
}
```

## Örnek 25 — Mongoose'ta Projection'ı `select()` ile Tanımlayalım

```js
const movies = await Movie.find(filter)
  .select(projection)
  .exec();
```

## Örnek 26 — Mongoose'ta Projection'ı `select()` ile Tanımlayalım

```js
Movie.find(filter).select({
  title: 1,
  releaseYear: 1,
  voteAverage: 1,
});
```

## Örnek 27 — Mongoose'ta Projection'ı `select()` ile Tanımlayalım

```text
find(filter)
↓
hangi Movie Document'ları?

select(...)
↓
bu Document'ların hangi alanları?
```

## Örnek 28 — Mongoose'ta Projection'ı `select()` ile Tanımlayalım

```text
Query'yi hazırla
↓
metotlarla geliştir
↓
exec() ile çalıştır
```

## Örnek 29 — Liste Query'sine `select()` Ekleyelim

```js
const moviesQuery = Movie.find(filter)
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .skip(skip)
  .limit(limit);
```

## Örnek 30 — Liste Query'sine `select()` Ekleyelim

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
  .limit(limit);
```

## Örnek 31 — Liste Query'sine `select()` Ekleyelim

```js
const countQuery = Movie.countDocuments(filter);
```

## Örnek 32 — Postman'da Projection Farkını Görelim

```http
GET http://localhost:3000/movies?q=Dune&page=1&limit=5
```

## Örnek 33 — Postman'da Projection Farkını Görelim

```json
{
  "_id": "66d5f6c3e33c4f0012345678",
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3,
  "createdAt": "2026-09-02T05:30:00.000Z",
  "updatedAt": "2026-09-02T08:15:00.000Z",
  "__v": 0
}
```

## Örnek 34 — Postman'da Projection Farkını Görelim

```json
{
  "_id": "66d5f6c3e33c4f0012345678",
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 35 — Postman'da Projection Farkını Görelim

```text
createdAt
updatedAt
__v
```

## Örnek 36 — Alanları Azalttık, Peki Elimizdeki Sonuç Tam Olarak Nedir?

```js
{
  _id: "66d5f6c3e33c4f0012345678",
  title: "Dune",
  releaseYear: 2021,
  voteAverage: 8.3,
}
```

## Örnek 37 — Alanları Azalttık, Peki Elimizdeki Sonuç Tam Olarak Nedir?

```js
const movies = await Movie.find(filter)
  .select({
    title: 1,
    releaseYear: 1,
    voteAverage: 1,
  })
  .exec();
```

## Örnek 38 — Alanları Azalttık, Peki Elimizdeki Sonuç Tam Olarak Nedir?

```js
movies[0]
```

## Örnek 39 — Alanları Azalttık, Peki Elimizdeki Sonuç Tam Olarak Nedir?

```js
{
  _id: "66d5f6c3e33c4f0012345678",
  title: "Dune",
  releaseYear: 2021,
  voteAverage: 8.3,
}
```

## Örnek 40 — Alanları Azalttık, Peki Elimizdeki Sonuç Tam Olarak Nedir?

```js
document.save();
```

## Örnek 41 — Alanları Azalttık, Peki Elimizdeki Sonuç Tam Olarak Nedir?

```text
MongoDB sonucu
↓
Mongoose sonucu Document'a dönüştürür
↓
uygulama Mongoose Document alır
```

## Örnek 42 — Alanları Azalttık, Peki Elimizdeki Sonuç Tam Olarak Nedir?

```js
document.save();
```

## Örnek 43 — `lean()` Nedir?

```text
Bu sonucu Mongoose Document'a dönüştürme.
Bana sade JavaScript nesneleri ver.
```

## Örnek 44 — `lean()` Nedir?

```js
const movies = await Movie.find(filter).exec();
```

## Örnek 45 — `lean()` Nedir?

```text
MongoDB sonucu
↓
hydration
↓
Mongoose Document
```

## Örnek 46 — `lean()` Nedir?

```js
const movies = await Movie.find(filter)
  .lean()
  .exec();
```

## Örnek 47 — `lean()` Nedir?

```text
MongoDB sonucu
↓
Document'a dönüştürme adımını atla
↓
sade JavaScript nesnesi
```

## Örnek 48 — `lean()` Nedir?

```js
{
  _id: "66d5f6c3e33c4f0012345678",
  title: "Dune",
  releaseYear: 2021,
  voteAverage: 8.3,
}
```

## Örnek 49 — `lean()` Nedir?

```text
movies[0]
↓
Mongoose Document
↓
Document davranışları kullanılabilir
```

## Örnek 50 — `lean()` Nedir?

```text
movies[0]
↓
sade JavaScript nesnesi
↓
Mongoose Document davranışları yoktur
```

## Örnek 51 — `lean()` Nedir?

```text
Bu sonucu yalnızca okuyacak mıyım,
yoksa Mongoose Document davranışlarına ihtiyacım var mı?
```

## Örnek 52 — `lean()`ın Farkını Gerçekten Görelim

```text
hangi alanların döndüğünü
```

## Örnek 53 — `lean()`ın Farkını Gerçekten Görelim

```text
Mongoose'un uygulamaya hangi tür nesne verdiğini
```

## Örnek 54 — `lean()`ın Farkını Gerçekten Görelim

```js
const movies = await moviesQuery.exec();

console.log(
  typeof movies[0]?.save,
);
```

## Örnek 55 — `lean()`ın Farkını Gerçekten Görelim

```text
function
```

## Örnek 56 — `lean()`ın Farkını Gerçekten Görelim

```js
.lean()
```

## Örnek 57 — `lean()`ın Farkını Gerçekten Görelim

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

## Örnek 58 — `lean()`ın Farkını Gerçekten Görelim

```text
undefined
```

## Örnek 59 — `lean()`ın Farkını Gerçekten Görelim

```text
movies[0]
↓
Mongoose Document değil
↓
sade JavaScript nesnesi
```

## Örnek 60 — Sorguyu Üç Aşamada Şekillendirmek

```text
select()
↓
hangi alanlar?

lean()
↓
hangi tür nesne?
```

## Örnek 61 — Sorguyu Üç Aşamada Şekillendirmek

```text
createdAt
updatedAt
__v
```

## Örnek 62 — `getMovies` Controller'ının Güncel Hâli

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

  const totalItems = await countQuery.exec();

  const movies = await moviesQuery.exec();

  const {
    totalPages,
    hasNext,
    hasPrevious,
  } = calculatePaginationData(
    totalItems,
    limit,
    page,
  );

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

## Örnek 63 — `getMovies` Controller'ının Güncel Hâli

```text
select(...)
↓
hangi alanlar dönecek?

lean()
↓
sonuç Mongoose Document mı, sade JavaScript nesnesi mi olacak?
```

## Örnek 64 — Bütün Listeleme Akışını Birlikte Okuyalım

```text
req.query
↓
Request'ten listeleme seçeneklerini al

parsePaginationParams()
↓
page + limit

buildMovieFilter()
↓
year + minVoteAverage + q

countDocuments(filter)
↓
filtreye uyan toplam kayıt sayısı

find(filter)
↓
hangi Movie Document'ları?

select(...)
↓
hangi alanlar?

sort(...)
↓
hangi sıra?

skip(...) + limit(...)
↓
hangi sayfa?

lean()
↓
Mongoose Document yerine sade JavaScript nesnesi

exec()
↓
Query'yi çalıştır
```

## Örnek 65 — Projection ve `lean()` Performansı Nerede Etkiler?

```text
sorgu sonucunda hangi alanların bulunacağını belirlemek
```

## Örnek 66 — Projection ve `lean()` Performansı Nerede Etkiler?

```text
projection
↓
hangi veri alanları?

lean()
↓
Mongoose sonucu Document'a dönüştürecek mi?
```

## Örnek 67 — Projection ve `lean()` Performansı Nerede Etkiler?

```text
ihtiyacı doğru tasarla
↓
ölç
↓
sonuca göre optimize et
```

## Örnek 68 — 1. Projection'ı Gözlemleyin

```js
.select({
  title: 1,
  releaseYear: 1,
  voteAverage: 1,
})
```

## Örnek 69 — 1. Projection'ı Gözlemleyin

```http
GET http://localhost:3000/movies
```

## Örnek 70 — 1. Projection'ı Gözlemleyin

```http
GET http://localhost:3000/movies?year=2021
```

## Örnek 71 — 1. Projection'ı Gözlemleyin

```http
GET http://localhost:3000/movies?q=Dune&page=1&limit=5
```

## Örnek 72 — 1. Projection'ı Gözlemleyin

```text
createdAt
updatedAt
__v
```

## Örnek 73 — 2. `lean()` Farkını Gözlemleyin

```js
console.log(
  typeof movies[0]?.save,
);
```

## Örnek 74 — 2. `lean()` Farkını Gözlemleyin

```js
.lean()
```

## Örnek 75 — 2. `lean()` Farkını Gözlemleyin

```text
lean() yok
↓
save → function

lean() var
↓
save → undefined
```

## Örnek 76 — 2. `lean()` Farkını Gözlemleyin

```text
select() hangi alanların döneceğini değiştirir.

lean() Mongoose'un bize Mongoose Document yerine sade bir JavaScript nesnesi vermesini sağlar.
```

## Örnek 77 — 🧠 Akılda Kalsın

```text
hangi Document'lar?
```

## Örnek 78 — 🧠 Akılda Kalsın

```text
hangi alanlar?
```

## Örnek 79 — 🧠 Akılda Kalsın

```js
.select({
  title: 1,
  releaseYear: 1,
  voteAverage: 1,
})
```

## Örnek 80 — 🧠 Akılda Kalsın

```text
Mongoose Document'a dönüştürme
↓
atla
↓
sade JavaScript nesnesi döndür
```

## Örnek 81 — 🧠 Akılda Kalsın

```text
select()
↓
hangi alanlar?

lean()
↓
hangi tür nesne?
```

## Örnek 82 — Sonraki Adım

```text
sayfalayabiliyor
filtreleyebiliyor
arayabiliyor
```

## Örnek 83 — Sonraki Adım

```text
hangi alanları döndüreceğini seçebiliyor
okuma sonuçlarını sade JavaScript nesneleri olarak alabiliyor
```

## Örnek 84 — Sonraki Adım

```js
movie.save()
```

## Örnek 85 — Sonraki Adım

```text
updateOne()
findByIdAndUpdate()
$set
$inc
$unset
```
