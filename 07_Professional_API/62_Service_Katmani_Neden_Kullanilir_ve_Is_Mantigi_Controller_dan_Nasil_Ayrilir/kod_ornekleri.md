# Bölüm 62 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Controller Artık Yalnızca HTTP ile İlgilenmiyor

```text
Request'ten gerekli bilgiyi al
↓
uygun HTTP status'u seç
↓
Response gönder
```

## Örnek 2 — Controller Artık Yalnızca HTTP ile İlgilenmiyor

```text
page ve limit değerlerini hazırlıyor
↓
filter oluşturuyor
↓
toplam kayıt sayısını buluyor
↓
Movie sorgusuna populate(), skip() ve limit() ekliyor
↓
hazırlanan sorguyu çalıştırıp filmleri getiriyor
↓
pagination bilgisini hesaplıyor
↓
Response gönderiyor
```

## Örnek 3 — Controller Artık Yalnızca HTTP ile İlgilenmiyor

```text
HTTP ile ilgili kararlar
+
Movie verisini hazırlayan uygulama akışı
```

## Örnek 4 — `getMovies` İçinde İki Farklı Sorumluluk Var

```js
const {
  page,
  limit,
} = parsePaginationParams(req.query);

const {
  filter,
  error,
} = buildMovieFilter(req.query);
```

## Örnek 5 — `getMovies` İçinde İki Farklı Sorumluluk Var

```js
const skip = (page - 1) * limit;

const countQuery = Movie.countDocuments(filter);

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

## Örnek 6 — `getMovies` İçinde İki Farklı Sorumluluk Var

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

## Örnek 7 — `getMovies` İçinde İki Farklı Sorumluluk Var

```text
HTTP Request'i yorumla
↓
Movie listesini hazırla
↓
HTTP Response gönder
```

## Örnek 8 — Service Katmanı Neyi Üstlenecek?

```text
aynı filtreyle toplam kayıt sayısını bul
↓
Movie sorgusunu populate ve sayfalama seçenekleriyle hazırla
↓
sorguyu çalıştır
↓
pagination bilgisini hesapla
↓
sonucu Controller'a döndür
```

## Örnek 9 — Service Katmanı Neyi Üstlenecek?

```text
req.query
req.params
req.body
HTTP status kodları
Response body
```

## Örnek 10 — Service Katmanı Neyi Üstlenecek?

```text
Controller
↓
HTTP ile konuşur

Service
↓
uygulamanın işlemini yürütür
```

## Örnek 11 — İlk Service'i Gerçek İhtiyacın Olduğu Yerden Çıkaralım

```text
src/services
```

## Örnek 12 — İlk Service'i Gerçek İhtiyacın Olduğu Yerden Çıkaralım

```text
src/services/movies.js
```

## Örnek 13 — İlk Service'i Gerçek İhtiyacın Olduğu Yerden Çıkaralım

```js
import { Movie } from "../db/models/movie.js";

import {
  calculatePaginationData,
} from "../utils/calculatePaginationData.js";

export const getMoviesService = async ({
  filter,
  page,
  limit,
}) => {
  const skip = (page - 1) * limit;

  const countQuery =
    Movie.countDocuments(filter);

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

  const totalItems =
    await countQuery.exec();

  const movies =
    await moviesQuery.exec();

  const {
    totalPages,
    hasNext,
    hasPrevious,
  } = calculatePaginationData(
    totalItems,
    limit,
    page,
  );

  return {
    movies,
    totalItems,
    totalPages,
    hasNext,
    hasPrevious,
  };
};
```

## Örnek 14 — İlk Service'i Gerçek İhtiyacın Olduğu Yerden Çıkaralım

```js
{
  filter,
  page,
  limit,
}
```

## Örnek 15 — Controller Şimdi Daha Kolay Okunuyor

```js
import {
  getMoviesService,
} from "../services/movies.js";
```

## Örnek 16 — Controller Şimdi Daha Kolay Okunuyor

```js
export const getMovies = async (
  req,
  res,
) => {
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

  const result = await getMoviesService({
    filter,
    page,
    limit,
  });

  res.status(200).json({
    message: "Filmler getirildi.",
    data: result.movies,
    meta: {
      page,
      limit,
      totalItems: result.totalItems,
      totalPages: result.totalPages,
      hasNext: result.hasNext,
      hasPrevious: result.hasPrevious,
    },
  });
};
```

## Örnek 17 — Controller Şimdi Daha Kolay Okunuyor

```text
Request'ten page, limit ve filter hazırla
↓
hatalı Request varsa 400 dön
↓
Service'i çağır
↓
Service sonucunu HTTP Response'a dönüştür
```

## Örnek 18 — Neden Service'e Doğrudan `req.query` Vermiyoruz?

```js
getMoviesService(req.query);
```

## Örnek 19 — Neden Service'e Doğrudan `req.query` Vermiyoruz?

```js
getMoviesService({
  filter: { releaseYear: 2021 },
  page: 2,
  limit: 10,
});
```

## Örnek 20 — Service Sonucu HTTP Status Değildir

```js
export const getMovieByIdService = async (
  movieId,
) => {
  return Movie.findById(movieId)
    .populate({
      path: "director",
      select: {
        name: 1,
        birthYear: 1,
        country: 1,
        _id: 0,
      },
    })
    .exec();
};
```

## Örnek 21 — Service Sonucu HTTP Status Değildir

```js
null
```

## Örnek 22 — Service Sonucu HTTP Status Değildir

```js
import {
  getMoviesService,
  getMovieByIdService,
} from "../services/movies.js";
```

## Örnek 23 — Service Sonucu HTTP Status Değildir

```js
export const getMovieById = async (req, res) => {
  const { movieId } = req.params;

  if (!mongoose.isObjectIdOrHexString(movieId)) {
    return res.status(400).json({
      message: "Geçersiz film _id değeri.",
    });
  }

  const movie = await getMovieByIdService(movieId);

  if (movie === null) {
    return res.status(404).json({
      message: "Film bulunamadı.",
    });
  }

  res.status(200).json({
    message: "Film getirildi.",
    data: movie,
  });
};
```

## Örnek 24 — Service Sonucu HTTP Status Değildir

```text
Service
↓
Movie bulundu mu?

Controller
↓
bu sonucun HTTP karşılığı nedir?
```

## Örnek 25 — Service Sonucu HTTP Status Değildir

```js
res.status(404).json(...);
```

## Örnek 26 — Her Mongoose Çağrısını Service'e Taşımak Zorunda mıyız?

```js
export const createMovie = async (
  req,
  res,
) => {
  const movie = await Movie.create(req.body);

  res.status(201).json({
    message: "Film oluşturuldu.",
    data: movie,
  });
};
```

## Örnek 27 — Her Mongoose Çağrısını Service'e Taşımak Zorunda mıyız?

```js
Movie.create(req.body);
```

## Örnek 28 — Her Mongoose Çağrısını Service'e Taşımak Zorunda mıyız?

```js
createMovieService(req.body);
```

## Örnek 29 — Her Mongoose Çağrısını Service'e Taşımak Zorunda mıyız?

```text
ilgili veriyi kontrol et
↓
Movie oluştur
↓
başka bir kaydı güncelle
↓
sonucu hazırla
```

## Örnek 30 — Model ile Service Arasındaki Fark Nedir?

```js
Movie.findById(movieId);
```

## Örnek 31 — Model ile Service Arasındaki Fark Nedir?

```text
Movie Schema
validation kuralları
instance / static method'lar
MongoDB Query'leri
```

## Örnek 32 — Model ile Service Arasındaki Fark Nedir?

```text
filtreyle toplam kayıt sayısını bul
↓
aynı filtreyle Movie sorgusunu populate ve sayfalama seçenekleriyle hazırla
↓
sorguyu çalıştır
↓
pagination bilgisini hesapla
↓
hepsini tek sonuçta birleştir
```

## Örnek 33 — Model ile Service Arasındaki Fark Nedir?

```text
Model
↓
veriyle nasıl çalışılır?

Service
↓
bu işlem için hangi adımlar birlikte çalıştırılır?
```

## Örnek 34 — Utility ile Service de Aynı Rolü Taşımaz

```js
calculatePaginationData()
```

## Örnek 35 — Utility ile Service de Aynı Rolü Taşımaz

```text
totalItems + limit + page
↓
pagination metadata
```

## Örnek 36 — Utility ile Service de Aynı Rolü Taşımaz

```text
Query oluştur
↓
Query'leri çalıştır
↓
Utility kullan
↓
sonucu bir araya getir
```

## Örnek 37 — Utility ile Service de Aynı Rolü Taşımaz

```text
Utility
↓
küçük, tekrar kullanılabilir yardımcı işlem

Service
↓
bir kullanım senaryosunun akışını koordine eden fonksiyon
```

## Örnek 38 — Service Eklenince Hata Akışı Değişiyor mu?

```js
await Movie.find(filter).exec();
```

## Örnek 39 — Service Eklenince Hata Akışı Değişiyor mu?

```text
Mongoose Query reject olur
↓
Service Promise'i reject olur
↓
Controller'daki await aynı hatayı alır
↓
async Controller Promise'i reject olur
↓
Express 5 hatayı errorHandler'a aktarır
```

## Örnek 40 — Service Eklenince Hata Akışı Değişiyor mu?

```text
Service → null
↓
Controller → 404
```

## Örnek 41 — Service Eklenince Hata Akışı Değişiyor mu?

```text
Service → throw / rejected Promise
↓
errorHandler → 500
```

## Örnek 42 — Proje Yapısı Nasıl Değişti?

```text
src
├── constants
├── controllers
│   └── movies.js
├── db
│   └── models
├── middlewares
├── routers
├── services
│   └── movies.js
├── utils
├── validation
├── index.js
└── server.js
```

## Örnek 43 — Proje Yapısı Nasıl Değişti?

```text
HTTP'den bağımsız uygulama iş akışlarını
```

## Örnek 44 — Bir Request Artık Hangi Katmanlardan Geçiyor?

```text
Request
↓
Router
↓
isteğe uygulanan Middleware’ler
↓
Controller
↓
Service
↓
Movie Model
↓
MongoDB
↓
Service sonucu
↓
Controller
↓
HTTP Response
```

## Örnek 45 — Bir Request Artık Hangi Katmanlardan Geçiyor?

```text
Router
↓
hangi URL hangi handler'a gidecek?

Middleware
↓
Request devam etmeden önce hangi ortak kontrol yapılacak?

Controller
↓
HTTP girdisi nasıl okunacak ve HTTP sonucu nasıl gönderilecek?

Service
↓
bu kullanım senaryosunun adımları nasıl yürütülecek?

Model
↓
veri MongoDB'de nasıl temsil edilecek ve sorgulanacak?
```

## Örnek 46 — 🧠 Akılda Kalsın

```text
Controller
↓
HTTP

Service
↓
uygulama iş akışı

Model
↓
MongoDB ve Mongoose
```

## Örnek 47 — 🧠 Akılda Kalsın

```text
req
res
HTTP status code
```

## Örnek 48 — Sonraki Adım

```js
process.env.MONGODB_URL
```

## Örnek 49 — Sonraki Adım

```js
app.listen(3000);
```
