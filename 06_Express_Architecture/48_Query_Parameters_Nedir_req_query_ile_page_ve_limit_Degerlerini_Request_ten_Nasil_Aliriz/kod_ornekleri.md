# Bölüm 48 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Film Listesinde Sonraki Sayfaya Geçmek

```js
const page = 3;
const limit = 10;

const skip = (page - 1) * limit;
```

## Örnek 2 — Query Parameter Nedir?

```http
GET /movies?page=3&limit=10
```

## Örnek 3 — Query Parameter Nedir?

```text
/movies
```

## Örnek 4 — Query Parameter Nedir?

```text
page=3&limit=10
```

## Örnek 5 — Query Parameter Nedir?

```text
page=3
```

## Örnek 6 — Query Parameter Nedir?

```text
limit=10
```

## Örnek 7 — Query Parameter Nedir?

```text
GET /movies
↓
Film listesini istiyorum.

page=3
↓
3. sayfayı istiyorum.

limit=10
↓
Sayfada en fazla 10 film istiyorum.
```

## Örnek 8 — Express Query Değerlerini Nerede Tutar?

```js
req.query
```

## Örnek 9 — Express Query Değerlerini Nerede Tutar?

```http
GET /movies?page=3&limit=10
```

## Örnek 10 — Express Query Değerlerini Nerede Tutar?

```js
req.query
```

## Örnek 11 — Express Query Değerlerini Nerede Tutar?

```js
{
  page: "3",
  limit: "10",
}
```

## Örnek 12 — Express Query Değerlerini Nerede Tutar?

```js
req.query.page
```

## Örnek 13 — Express Query Değerlerini Nerede Tutar?

```js
"3"
```

## Örnek 14 — Express Query Değerlerini Nerede Tutar?

```js
req.query.limit
```

## Örnek 15 — Express Query Değerlerini Nerede Tutar?

```js
"10"
```

## Örnek 16 — Express Query Değerlerini Nerede Tutar?

```text
URL'de 3 görüyoruz.
↓
Ama req.query.page çoğunlukla "3" String'idir.
```

## Örnek 17 — O Zaman String'i Sayıya Çevirelim

```js
const page = Number(req.query.page);
const limit = Number(req.query.limit);
```

## Örnek 18 — O Zaman String'i Sayıya Çevirelim

```js
Number("3");
```

## Örnek 19 — O Zaman String'i Sayıya Çevirelim

```js
3
```

## Örnek 20 — O Zaman String'i Sayıya Çevirelim

```http
GET /movies
```

## Örnek 21 — O Zaman String'i Sayıya Çevirelim

```http
GET /movies?page=abc
```

## Örnek 22 — O Zaman String'i Sayıya Çevirelim

```text
değer geldi mi?
String mi?
sayıya dönüşüyor mu?
pozitif tam sayı mı?
gelmediyse hangi varsayılan kullanılacak?
```

## Örnek 23 — İlk Yardımcı Fonksiyonumuz: `parseNumber`

```text
src/utils/parsePaginationParams.js
```

## Örnek 24 — İlk Yardımcı Fonksiyonumuz: `parseNumber`

```js
const parseNumber = (value, defaultValue) => {
  if (typeof value !== "string") {
    return defaultValue;
  }

  const parsedNumber = Number(value);

  if (
    !Number.isSafeInteger(parsedNumber) ||
    parsedNumber < 1
  ) {
    return defaultValue;
  }

  return parsedNumber;
};
```

## Örnek 25 — İlk Yardımcı Fonksiyonumuz: `parseNumber`

```text
value kullanılabilir mi?
↓
Evet → sayıya çevir ve döndür.

Hayır → defaultValue döndür.
```

## Örnek 26 — İlk Yardımcı Fonksiyonumuz: `parseNumber`

```js
parseNumber("3", 1);
```

## Örnek 27 — İlk Yardımcı Fonksiyonumuz: `parseNumber`

```js
3
```

## Örnek 28 — İlk Yardımcı Fonksiyonumuz: `parseNumber`

```js
parseNumber(undefined, 1);
```

## Örnek 29 — İlk Yardımcı Fonksiyonumuz: `parseNumber`

```js
1
```

## Örnek 30 — İlk Yardımcı Fonksiyonumuz: `parseNumber`

```js
parseNumber("abc", 1);
```

## Örnek 31 — İlk Yardımcı Fonksiyonumuz: `parseNumber`

```js
1
```

## Örnek 32 — `defaultValue` Neden Parametre Olarak Geliyor?

```text
page
↓
1

limit
↓
10
```

## Örnek 33 — `defaultValue` Neden Parametre Olarak Geliyor?

```js
return 1;
```

## Örnek 34 — `defaultValue` Neden Parametre Olarak Geliyor?

```js
defaultValue
```

## Örnek 35 — `defaultValue` Neden Parametre Olarak Geliyor?

```js
parseNumber(page, 1);
```

## Örnek 36 — `defaultValue` Neden Parametre Olarak Geliyor?

```js
parseNumber(limit, 10);
```

## Örnek 37 — Kodun İçini Adım Adım Okuyalım

```js
if (typeof value !== "string") {
  return defaultValue;
}
```

## Örnek 38 — Kodun İçini Adım Adım Okuyalım

```js
const parsedNumber = Number(value);
```

## Örnek 39 — Kodun İçini Adım Adım Okuyalım

```text
"3"
↓
Number("3")
↓
3
```

## Örnek 40 — Kodun İçini Adım Adım Okuyalım

```js
!Number.isSafeInteger(parsedNumber)
```

## Örnek 41 — Kodun İçini Adım Adım Okuyalım

```js
Number.isSafeInteger(3);
// true
```

## Örnek 42 — Kodun İçini Adım Adım Okuyalım

```js
Number.isSafeInteger(2.5);
// false
```

## Örnek 43 — Kodun İçini Adım Adım Okuyalım

```js
Number.isSafeInteger(NaN);
// false
```

## Örnek 44 — Kodun İçini Adım Adım Okuyalım

```js
parsedNumber < 1
```

## Örnek 45 — Kodun İçini Adım Adım Okuyalım

```text
page = 0
limit = 0
page = -2
```

## Örnek 46 — Kodun İçini Adım Adım Okuyalım

```js
return defaultValue;
```

## Örnek 47 — Neden `parseInt()` Yerine `Number()` Kullanıyoruz?

```js
parseInt("3");
```

## Örnek 48 — Neden `parseInt()` Yerine `Number()` Kullanıyoruz?

```js
parseInt("3abc");
```

## Örnek 49 — Neden `parseInt()` Yerine `Number()` Kullanıyoruz?

```js
3
```

## Örnek 50 — Neden `parseInt()` Yerine `Number()` Kullanıyoruz?

```text
"3abc"
```

## Örnek 51 — Neden `parseInt()` Yerine `Number()` Kullanıyoruz?

```js
NaN
```

## Örnek 52 — Neden `parseInt()` Yerine `Number()` Kullanıyoruz?

```js
Number.isSafeInteger(NaN);
```

## Örnek 53 — Neden `parseInt()` Yerine `Number()` Kullanıyoruz?

```js
Number()
```

## Örnek 54 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```js
const page = parseNumber(req.query.page, 1);

const limit = parseNumber(req.query.limit, 10);
```

## Örnek 55 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```text
1
↓
varsayılan page

10
↓
varsayılan limit

50
↓
izin verdiğimiz en büyük limit
```

## Örnek 56 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```text
varsayılan limit
10 → 20

maximum limit
50 → 100
```

## Örnek 57 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```text
src/constants/pagination.js
```

## Örnek 58 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```js
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 50;
```

## Örnek 59 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```text
src
├── constants
│   └── pagination.js
├── controllers
├── db
├── routers
├── utils
│   └── parsePaginationParams.js
├── index.js
└── server.js
```

## Örnek 60 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```js
import {
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  MAX_LIMIT,
} from "../constants/pagination.js";

export const parsePaginationParams = (query) => {
  const { page, limit } = query;

  const parsedPage = parseNumber(
    page,
    DEFAULT_PAGE,
  );

  const parsedLimit = parseNumber(
    limit,
    DEFAULT_LIMIT,
  );

  return {
    page: parsedPage,
    limit: Math.min(parsedLimit, MAX_LIMIT),
  };
};
```

## Örnek 61 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```text
page geçersiz veya yok
↓
1

limit geçersiz veya yok
↓
10

limit 50'den büyük
↓
50
```

## Örnek 62 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```js
Math.min(parsedLimit, MAX_LIMIT)
```

## Örnek 63 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```js
Math.min(20, 50);
// 20
```

## Örnek 64 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```js
Math.min(500, 50);
// 50
```

## Örnek 65 — Şimdi `page` ve `limit` Değerlerini Birlikte Hazırlayalım

```http
GET /movies?limit=500
```

## Örnek 66 — Yardımcı Dosyanın Tam Hâli

```text
src/utils/parsePaginationParams.js
```

## Örnek 67 — Yardımcı Dosyanın Tam Hâli

```js
import {
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  MAX_LIMIT,
} from "../constants/pagination.js";

const parseNumber = (value, defaultValue) => {
  if (typeof value !== "string") {
    return defaultValue;
  }

  const parsedNumber = Number(value);

  if (
    !Number.isSafeInteger(parsedNumber) ||
    parsedNumber < 1
  ) {
    return defaultValue;
  }

  return parsedNumber;
};

export const parsePaginationParams = (query) => {
  const { page, limit } = query;

  const parsedPage = parseNumber(
    page,
    DEFAULT_PAGE,
  );

  const parsedLimit = parseNumber(
    limit,
    DEFAULT_LIMIT,
  );

  return {
    page: parsedPage,
    limit: Math.min(parsedLimit, MAX_LIMIT),
  };
};
```

## Örnek 68 — Yardımcı Dosyanın Tam Hâli

```js
parsePaginationParams
```

## Örnek 69 — Controller Bu Yardımcı Fonksiyonu Nasıl Kullanacak?

```text
src/controllers/movies.js
```

## Örnek 70 — Controller Bu Yardımcı Fonksiyonu Nasıl Kullanacak?

```js
import {
  parsePaginationParams,
} from "../utils/parsePaginationParams.js";
```

## Örnek 71 — Controller Bu Yardımcı Fonksiyonu Nasıl Kullanacak?

```js
const {
  page,
  limit,
} = parsePaginationParams(req.query);
```

## Örnek 72 — Controller Bu Yardımcı Fonksiyonu Nasıl Kullanacak?

```text
req.query
↓
pagination yardımcısına gönder
↓
kullanılabilir page ve limit değerlerini al
```

## Örnek 73 — Controller Bu Yardımcı Fonksiyonu Nasıl Kullanacak?

```js
const skip = (page - 1) * limit;
```

## Örnek 74 — Controller Bu Yardımcı Fonksiyonu Nasıl Kullanacak?

```text
page ve limit nereden geliyor?
```

## Örnek 75 — `getMovies` Controller'ının Güncel Hâli

```js
import {
  parsePaginationParams,
} from "../utils/parsePaginationParams.js";

export const getMovies = async (req, res) => {
  const {
    page,
    limit,
  } = parsePaginationParams(req.query);

  const skip = (page - 1) * limit;

  const movies = await Movie.find({})
    .sort({
      voteAverage: -1,
      releaseYear: -1,
      _id: 1,
    })
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    message: "Filmler getirildi.",
    page,
    limit,
    data: movies,
  });
};
```

## Örnek 76 — `getMovies` Controller'ının Güncel Hâli

```text
parsePaginationParams()
↓
page ve limit değerlerini hazırla

Controller
↓
skip hesapla
↓
Mongoose sorgusunu çalıştır
↓
Response gönder
```

## Örnek 77 — `getMovies` Controller'ının Güncel Hâli

```text
typeof
Number()
Number.isSafeInteger()
default değer
limit üst sınırı
```

## Örnek 78 — Query yoksa

```http
GET /movies
```

## Örnek 79 — Query yoksa

```text
page = 1
limit = 10
skip = 0
```

## Örnek 80 — Geçerli değerler gelirse

```http
GET /movies?page=3&limit=20
```

## Örnek 81 — Geçerli değerler gelirse

```text
page = 3
limit = 20
skip = 40
```

## Örnek 82 — page geçersizse

```http
GET /movies?page=abc
```

## Örnek 83 — page geçersizse

```text
page = 1
```

## Örnek 84 — limit geçersizse

```http
GET /movies?limit=abc
```

## Örnek 85 — limit geçersizse

```text
limit = 10
```

## Örnek 86 — limit çok büyükse

```http
GET /movies?limit=500
```

## Örnek 87 — limit çok büyükse

```text
limit = 50
```

## Örnek 88 — limit çok büyükse

```text
400 Bad Request
```

## Örnek 89 — limit çok büyükse

```text
her query parameter
↓
aynı hata politikasını kullanmak zorunda değildir
```

## Örnek 90 — `req.params` ile `req.query` Aynı Şey Değil

```http
GET /movies/abc123
```

## Örnek 91 — `req.params` ile `req.query` Aynı Şey Değil

```js
/movies/:movieId
```

## Örnek 92 — `req.params` ile `req.query` Aynı Şey Değil

```js
req.params.movieId
```

## Örnek 93 — `req.params` ile `req.query` Aynı Şey Değil

```http
GET /movies?page=2&limit=10
```

## Örnek 94 — `req.params` ile `req.query` Aynı Şey Değil

```js
req.query.page
req.query.limit
```

## Örnek 95 — `req.params` ile `req.query` Aynı Şey Değil

```text
req.params
↓
Route yolunun dinamik parçası

req.query
↓
? işaretinden sonraki ek bilgiler
```

## Örnek 96 — Peki Toplam Sayfa Bilgileri Nerede?

```text
page
limit
data
```

## Örnek 97 — Peki Toplam Sayfa Bilgileri Nerede?

```text
toplam kaç film var?
toplam kaç sayfa var?
sonraki sayfa var mı?
önceki sayfa var mı?
```

## Örnek 98 — Peki Toplam Sayfa Bilgileri Nerede?

```js
calculatePaginationData()
```

## Örnek 99 — Peki Toplam Sayfa Bilgileri Nerede?

```js
countDocuments()
```

## Örnek 100 — Peki Toplam Sayfa Bilgileri Nerede?

```text
47. bölüm
↓
skip ve limit mantığı

48. bölüm
↓
page ve limit Request'ten nasıl alınır?
↓
parsePaginationParams()

49. bölüm
↓
toplam kayıt sayısı
↓
calculatePaginationData()
```

## Örnek 101 — 🧠 Akılda Kalsın

```js
req.query
```

## Örnek 102 — 🧠 Akılda Kalsın

```http
GET /movies?page=3&limit=10
```

## Örnek 103 — 🧠 Akılda Kalsın

```text
page
limit
```

## Örnek 104 — 🧠 Akılda Kalsın

```text
src/utils/parsePaginationParams.js
```

## Örnek 105 — 🧠 Akılda Kalsın

```js
parseNumber()
```

## Örnek 106 — 🧠 Akılda Kalsın

```text
değer kullanılabilir mi?
↓
evet → sayıya çevir
hayır → default kullan
```

## Örnek 107 — 🧠 Akılda Kalsın

```text
src/constants/pagination.js
```

## Örnek 108 — 🧠 Akılda Kalsın

```text
DEFAULT_PAGE = 1
DEFAULT_LIMIT = 10
MAX_LIMIT = 50
```

## Örnek 109 — 🧠 Akılda Kalsın

```js
const {
  page,
  limit,
} = parsePaginationParams(req.query);
```

## Örnek 110 — 🧠 Akılda Kalsın

```js
const skip = (page - 1) * limit;
```

## Örnek 111 — Sonraki Adım

```text
page
limit
skip
```

## Örnek 112 — Sonraki Adım

```text
MongoDB'de toplam kaç Movie Document var?
```

## Örnek 113 — Sonraki Adım

```js
countDocuments()
```

## Örnek 114 — Sonraki Adım

```js
calculatePaginationData()
```
