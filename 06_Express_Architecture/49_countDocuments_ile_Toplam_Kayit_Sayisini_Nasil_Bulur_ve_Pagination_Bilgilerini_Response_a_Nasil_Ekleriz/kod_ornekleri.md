# Bölüm 49 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Sonraki Sayfa Var mı?

```http
GET /movies?page=3&limit=10
```

## Örnek 2 — `movies.length` Neden Yeterli Değil?

```js
const movies = await Movie.find({})
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .skip(skip)
  .limit(limit);
```

## Örnek 3 — `movies.length` Neden Yeterli Değil?

```text
93 film
```

## Örnek 4 — `movies.length` Neden Yeterli Değil?

```js
movies.length
```

## Örnek 5 — `movies.length` Neden Yeterli Değil?

```text
bütün listenin toplam kayıt sayısı
```

## Örnek 6 — `countDocuments()` Ne Yapar?

```js
countDocuments()
```

## Örnek 7 — `countDocuments()` Ne Yapar?

```js
Movie.countDocuments({});
```

## Örnek 8 — `countDocuments()` Ne Yapar?

```js
{}
```

## Örnek 9 — `countDocuments()` Ne Yapar?

```text
belirli bir koşul yok
↓
bütün Movie Document'larını say
```

## Örnek 10 — `countDocuments()` Ne Yapar?

```js
93
```

## Örnek 11 — Mongoose Query'ye Neden İhtiyaç Duyuyoruz?

```js
Movie.find({})
  .sort({
    voteAverage: -1,
  })
  .skip(20)
  .limit(10);
```

## Örnek 12 — Mongoose Query'ye Neden İhtiyaç Duyuyoruz?

```text
Movie.find({})
↓
hangi kayıtlar?

.sort(...)
↓
hangi sırada?

.skip(20)
↓
kaç kayıt geçilecek?

.limit(10)
↓
en fazla kaç kayıt getirilecek?
```

## Örnek 13 — Mongoose Query'ye Neden İhtiyaç Duyuyoruz?

```text
henüz çalıştırılmamış sorgunun hazırlanmış hâli
```

## Örnek 14 — Query'yi Gerçekten Kullanalım

```js
const moviesQuery = Movie.find({});
```

## Örnek 15 — Query'yi Gerçekten Kullanalım

```js
moviesQuery
```

## Örnek 16 — Query'yi Gerçekten Kullanalım

```js
moviesQuery.sort({
  voteAverage: -1,
  releaseYear: -1,
  _id: 1,
});

moviesQuery.skip(skip);

moviesQuery.limit(limit);
```

## Örnek 17 — Query'yi Gerçekten Kullanalım

```text
Query oluşturuldu
↓
henüz sonuç alınmadı
↓
Query geliştirildi
↓
sort eklendi
↓
skip eklendi
↓
limit eklendi
```

## Örnek 18 — Query'yi Gerçekten Kullanalım

```js
const moviesQuery = Movie.find({})
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .skip(skip)
  .limit(limit);
```

## Örnek 19 — Query'yi Gerçekten Kullanalım

```text
hazırlanmış bir Mongoose Query
```

## Örnek 20 — Hazırladığımız Query Ne Zaman Çalışacak?

```js
const movies = await moviesQuery.exec();
```

## Örnek 21 — Hazırladığımız Query Ne Zaman Çalışacak?

```js
.exec()
```

## Örnek 22 — Hazırladığımız Query Ne Zaman Çalışacak?

```text
Movie.find({})
↓
Query oluştur

.sort()
.skip()
.limit()
↓
Query'yi hazırla

.exec()
↓
Query'yi çalıştır

await
↓
sonucun gelmesini bekle

movies
↓
gerçek sonuç
```

## Örnek 23 — `countDocuments()` da Query Oluşturur

```js
Movie.countDocuments({});
```

## Örnek 24 — `countDocuments()` da Query Oluşturur

```js
const countQuery = Movie.countDocuments({});
```

## Örnek 25 — `countDocuments()` da Query Oluşturur

```js
countQuery
```

## Örnek 26 — `countDocuments()` da Query Oluşturur

```text
Movie Document'larını say
```

## Örnek 27 — `countDocuments()` da Query Oluşturur

```js
const totalItems = await countQuery.exec();
```

## Örnek 28 — `countDocuments()` da Query Oluşturur

```js
totalItems
```

## Örnek 29 — `countDocuments()` da Query Oluşturur

```js
93
```

## Örnek 30 — `countDocuments()` da Query Oluşturur

```text
countQuery
↓
sayım işlemini temsil eden Query

totalItems
↓
sayım tamamlandıktan sonra gelen gerçek sayı
```

## Örnek 31 — İki Sorguyu Aynı Sayfa İsteğinde Çalıştırmak

```js
const page = 3;
const limit = 10;
const skip = (page - 1) * limit;

const countQuery = Movie.countDocuments({});
const totalItems = await countQuery.exec();

const moviesQuery = Movie.find({})
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .skip(skip)
  .limit(limit);

const movies = await moviesQuery.exec();
```

## Örnek 32 — Aynı Sorgu Koşullarını Tekrar Yazmadan Kullanmak: `.merge()`

```text
countDocuments()
↓
toplam kayıt sayısını hesaplar

find()
↓
listeye girecek kayıtları getirir
```

## Örnek 33 — Aynı Sorgu Koşullarını Tekrar Yazmadan Kullanmak: `.merge()`

```js
const moviesQuery = Movie.find({});
```

## Örnek 34 — Aynı Sorgu Koşullarını Tekrar Yazmadan Kullanmak: `.merge()`

```js
const totalItems = await Movie
  .countDocuments({})
  .merge(moviesQuery)
  .exec();
```

## Örnek 35 — Aynı Sorgu Koşullarını Tekrar Yazmadan Kullanmak: `.merge()`

```text
Movie.countDocuments({})
↓
yeni bir sayım Query'si oluştur

.merge(moviesQuery)
↓
moviesQuery'deki ortak sorgu bilgilerini
bu Query'ye aktar

.exec()
↓
sayım sorgusunu çalıştır

sonuç
↓
totalItems
```

## Örnek 36 — Aynı Sorgu Koşullarını Tekrar Yazmadan Kullanmak: `.merge()`

```js
const movies = await moviesQuery
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .skip(skip)
  .limit(limit)
  .exec();
```

## Örnek 37 — Aynı Sorgu Koşullarını Tekrar Yazmadan Kullanmak: `.merge()`

```text
moviesQuery
↓
ortak kayıt koşulları

countDocuments().merge(moviesQuery)
↓
aynı koşullara uyan toplam kayıt sayısı

moviesQuery.sort().skip().limit()
↓
aynı koşullardan yalnızca bu sayfada gösterilecek kayıtlar
```

## Örnek 38 — Aynı Sorgu Koşullarını Tekrar Yazmadan Kullanmak: `.merge()`

```text
önce ortak Query'yi hazırla
↓
sayım sorgusuna merge et
↓
toplamı bul
↓
sonra liste Query'sine
sort + skip + limit ekle
↓
bu sayfanın filmlerini getir
```

## Örnek 39 — Şimdiki Pagination Kodumuza Dönelim

```js
const moviesQuery = Movie.find({});
```

## Örnek 40 — Şimdiki Pagination Kodumuza Dönelim

```js
const totalItems = await Movie
  .countDocuments({})
  .merge(moviesQuery)
  .exec();
```

## Örnek 41 — Şimdiki Pagination Kodumuza Dönelim

```js
const movies = await moviesQuery
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .skip(skip)
  .limit(limit)
  .exec();
```

## Örnek 42 — Şimdiki Pagination Kodumuza Dönelim

```text
1. görev
aynı koşullara uyan toplam kayıt sayısını bul
↓
totalItems

2. görev
aynı koşullardaki kayıtları sırala
ve yalnızca istenen sayfayı getir
↓
movies
```

## Örnek 43 — Toplam Sayfa Sayısını Hesaplayalım

```text
totalItems = 93
limit = 10
```

## Örnek 44 — Toplam Sayfa Sayısını Hesaplayalım

```text
93 / 10
↓
9.3
```

## Örnek 45 — Toplam Sayfa Sayısını Hesaplayalım

```js
const totalPages = Math.ceil(totalItems / limit);
```

## Örnek 46 — Toplam Sayfa Sayısını Hesaplayalım

```text
totalPages = 10
```

## Örnek 47 — Sonraki ve Önceki Sayfa Bilgileri

```js
const hasNext = page < totalPages;
```

## Örnek 48 — Sonraki ve Önceki Sayfa Bilgileri

```text
page = 3
totalPages = 10
↓
hasNext = true
```

## Örnek 49 — Sonraki ve Önceki Sayfa Bilgileri

```text
page = 10
totalPages = 10
↓
hasNext = false
```

## Örnek 50 — Sonraki ve Önceki Sayfa Bilgileri

```js
const hasPrevious =
  page > 1 &&
  page <= totalPages;
```

## Örnek 51 — Sonraki ve Önceki Sayfa Bilgileri

```http
GET /movies?page=999
```

## Örnek 52 — Pagination Hesaplarını Yardımcı Fonksiyona Taşıyalım

```js
parsePaginationParams()
```

## Örnek 53 — Pagination Hesaplarını Yardımcı Fonksiyona Taşıyalım

```text
totalPages
hasNext
hasPrevious
```

## Örnek 54 — Pagination Hesaplarını Yardımcı Fonksiyona Taşıyalım

```text
src/utils/calculatePaginationData.js
```

## Örnek 55 — Pagination Hesaplarını Yardımcı Fonksiyona Taşıyalım

```js
export const calculatePaginationData = (totalItems, limit, page) => {
  const totalPages = Math.ceil(totalItems / limit);

  const hasNext = page < totalPages;

  const hasPrevious =
    page > 1 &&
    page <= totalPages;

  return {
    totalPages,
    hasNext,
    hasPrevious,
  };
};
```

## Örnek 56 — Neden `Boolean(totalPages - page)` Kullanmıyoruz?

```js
const hasNext = Boolean(totalPages - page);
```

## Örnek 57 — Neden `Boolean(totalPages - page)` Kullanmıyoruz?

```text
totalPages = 10
page = 999
```

## Örnek 58 — Neden `Boolean(totalPages - page)` Kullanmıyoruz?

```text
10 - 999
↓
-989
```

## Örnek 59 — Neden `Boolean(totalPages - page)` Kullanmıyoruz?

```js
Boolean(-989);
// true
```

## Örnek 60 — Neden `Boolean(totalPages - page)` Kullanmıyoruz?

```js
page < totalPages
```

## Örnek 61 — `getMovies` Controller'ının Güncel Hâli

```js
import {
  parsePaginationParams,
} from "../utils/parsePaginationParams.js";

import {
  calculatePaginationData,
} from "../utils/calculatePaginationData.js";

export const getMovies = async (req, res) => {
  const {
    page,
    limit,
  } = parsePaginationParams(req.query);

  const skip = (page - 1) * limit;

  const totalItems =
    await Movie.countDocuments({})
      .exec();

  const moviesQuery = Movie.find({})
    .sort({
      voteAverage: -1,
      releaseYear: -1,
      _id: 1,
    })
    .skip(skip)
    .limit(limit);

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

## Örnek 62 — `getMovies` Controller'ının Güncel Hâli

```text
countDocuments()
↓
sayım Query'si
↓
exec()
↓
totalItems

Movie.find()
↓
moviesQuery
↓
sort + skip + limit
↓
exec()
↓
movies
```

## Örnek 63 — Bir Request'i Baştan Sona İzleyelim

```http
GET /movies?page=3&limit=10
```

## Örnek 64 — Bir Request'i Baştan Sona İzleyelim

```text
page = 3
limit = 10
```

## Örnek 65 — Bir Request'i Baştan Sona İzleyelim

```text
skip = 20
```

## Örnek 66 — Bir Request'i Baştan Sona İzleyelim

```text
totalItems = 93
```

## Örnek 67 — Bir Request'i Baştan Sona İzleyelim

```text
bütün Movie kayıtlarından başla
↓
sırala
↓
20 kayıt geç
↓
en fazla 10 kayıt getir
```

## Örnek 68 — Bir Request'i Baştan Sona İzleyelim

```text
totalPages = 10
hasNext = true
hasPrevious = true
```

## Örnek 69 — Hiç Film Yoksa

```text
totalItems = 0
totalPages = 0
hasNext = false
hasPrevious = false
data = []
```

## Örnek 70 — Küçük Bir Teknik Sınır

```js
Movie.countDocuments({});

Movie.find({});
```

## Örnek 71 — 🧠 Akılda Kalsın

```text
kaç kayıt var?
↓
countDocuments()

hangi kayıtlar bu sayfada?
↓
find()
```

## Örnek 72 — 🧠 Akılda Kalsın

```text
sorguyu hemen sonuç olarak almak yerine
↓
önce hazırlayabiliriz
↓
sort ekleyebiliriz
↓
skip ekleyebiliriz
↓
limit ekleyebiliriz
↓
sonra exec() ile çalıştırabiliriz
```

## Örnek 73 — Sonraki Adım

```text
Query oluşturma
Query hazırlama
Query çalıştırma
toplam kayıt sayısı
pagination metadata
```

## Örnek 74 — Sonraki Adım

```js
Movie.find({});
```
