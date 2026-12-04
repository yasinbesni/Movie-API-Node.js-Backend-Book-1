# Bölüm 30 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Bağlantı Var, Peki Düzen Nerede?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7
}
```

## Örnek 2 — Bağlantı Var, Peki Düzen Nerede?

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8
}
```

## Örnek 3 — Bağlantı Var, Peki Düzen Nerede?

```json
{
  "name": "Arrival",
  "year": "iki bin on altı",
  "score": 7.9
}
```

## Örnek 4 — Bağlantı Var, Peki Düzen Nerede?

```json
{
  "releaseYear": 1999,
  "voteAverage": 8.7
}
```

## Örnek 5 — Mongoose Burada Ne Yapıyor?

```js
await mongoose.connect(process.env.MONGODB_URL);
```

## Örnek 6 — Mongoose Burada Ne Yapıyor?

```text
Node.js uygulamamız
↓
Mongoose
↓
MongoDB
```

## Örnek 7 — Mongoose Burada Ne Yapıyor?

```text
Verinin saklandığı veritabanı
```

## Örnek 8 — Mongoose Burada Ne Yapıyor?

```text
Uygulama tarafında
MongoDB verileriyle çalışmamızı
kolaylaştıran katman
```

## Örnek 9 — Mongoose Burada Ne Yapıyor?

```text
Schema

Model
```

## Örnek 10 — İlk İhtiyacımız: Film Nasıl Görünmeli?

```text
Film
│
├── title       → String
├── releaseYear → Number
└── voteAverage → Number
```

## Örnek 11 — İlk İhtiyacımız: Film Nasıl Görünmeli?

```text
title
↓
String
↓
zorunlu

releaseYear
↓
Number

voteAverage
↓
Number
```

## Örnek 12 — Schema Nedir?

```text
Schema
↓
Bir film document'ında
hangi field'lar olacak?

Bu field'larda
hangi tür değerler bekliyoruz?

Bazı field'lar
zorunlu mu?
```

## Örnek 13 — Schema Nedir?

```js
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  releaseYear: {
    type: Number,
  },
  voteAverage: {
    type: Number,
  },
});
```

## Örnek 14 — Schema Nedir?

```text
title
↓
String
↓
zorunlu

releaseYear
↓
Number

voteAverage
↓
Number
```

## Örnek 15 — `new mongoose.Schema()` ile Ne Oluşturduk?

```js
const movieSchema = new mongoose.Schema({
  // Film alanları ve kuralları burada tanımlanır.
});
```

## Örnek 16 — `new mongoose.Schema()` ile Ne Oluşturduk?

```text
Bir film document'ı
nasıl görünmeli?
```

## Örnek 17 — `new mongoose.Schema()` ile Ne Oluşturduk?

```text
movieSchema
↓
Film yapısının tanımı
```

## Örnek 18 — `title`, `type` ve `required` Ne Anlatıyor?

```js
title: {
  type: String,
  required: true,
}
```

## Örnek 19 — `title`, `type` ve `required` Ne Anlatıyor?

```json
{
  "title": "Interstellar"
}
```

## Örnek 20 — `title`, `type` ve `required` Ne Anlatıyor?

```text
title
↓
field

Interstellar
↓
value
```

## Örnek 21 — `title`, `type` ve `required` Ne Anlatıyor?

```js
type: String
```

## Örnek 22 — `title`, `type` ve `required` Ne Anlatıyor?

```text
title
↓
String türünde bir değer bekliyoruz
```

## Örnek 23 — `title`, `type` ve `required` Ne Anlatıyor?

```js
releaseYear: {
  type: Number,
}
```

## Örnek 24 — `title`, `type` ve `required` Ne Anlatıyor?

```text
releaseYear
↓
Number bekliyoruz
```

## Örnek 25 — `title`, `type` ve `required` Ne Anlatıyor?

```js
required: true
```

## Örnek 26 — `title`, `type` ve `required` Ne Anlatıyor?

```text
title
↓
zorunlu
```

## Örnek 27 — Schema Hazır. Peki Bu Tanımı Nasıl Kullanacağız?

```text
Bir filmde hangi field'lar olacak?

Bu field'larda hangi tür değerler bekleniyor?

Hangi kurallar uygulanacak?
```

## Örnek 28 — Schema Hazır. Peki Bu Tanımı Nasıl Kullanacağız?

```text
yeni film oluşturmak

filmleri bulmak

bir filmi güncellemek

bir filmi silmek
```

## Örnek 29 — Schema Hazır. Peki Bu Tanımı Nasıl Kullanacağız?

```text
1. Film nasıl görünmeli?
↓
Schema

2. Bu film kayıtlarıyla nasıl çalışacağız?
↓
Model
```

## Örnek 30 — Schema’yı Kullanacak Model

```text
movieSchema
↓
Film verisinin yapısını ve kurallarını tanımlar.

Movie Model
↓
Bu kurallara sahip film kayıtlarıyla
çalışmamızı sağlar.
```

## Örnek 31 — Schema’yı Kullanacak Model

```text
Schema
↓
kurallar
↓
Model
↓
bu kurallara göre kayıtlarla çalışma
```

## Örnek 32 — Schema'dan `Movie` Model'ini Oluşturalım

```js
const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  releaseYear: {
    type: Number,
  },
  voteAverage: {
    type: Number,
  },
});
```

## Örnek 33 — Schema'dan `Movie` Model'ini Oluşturalım

```js
const Movie = mongoose.model("Movie", movieSchema);
```

## Örnek 34 — Schema'dan `Movie` Model'ini Oluşturalım

```text
mongoose.model(...)
↓
Mongoose'tan bir Model oluşturmasını istiyoruz.

"Movie"
↓
Model'e verdiğimiz ad.

movieSchema
↓
Model'in kullanacağı Schema.
```

## Örnek 35 — Schema'dan `Movie` Model'ini Oluşturalım

```text
movieSchema
↓
Film yapısının tanımı

Movie
↓
Bu yapıyla çalışacağımız Model
```

## Örnek 36 — Schema'dan `Movie` Model'ini Oluşturalım

```text
Movie
User
Review
```

## Örnek 37 — `Movie` Model'i Bize Ne Sağlıyor?

```js
Movie.find()
```

## Örnek 38 — `Movie` Model'i Bize Ne Sağlıyor?

```js
Movie.create(...)
```

## Örnek 39 — `Movie` Model'i Bize Ne Sağlıyor?

```text
movieSchema
↓
veriyi tarif eder

Movie
↓
o tarife göre kayıtlarla çalışır
```

## Örnek 40 — `Movie` Model'i Hangi Collection ile Çalışacak?

```js
const Movie = mongoose.model("Movie", movieSchema);
```

## Örnek 41 — `Movie` Model'i Hangi Collection ile Çalışacak?

```js
const Movie = mongoose.model("Movie", movieSchema, "movies");
```

## Örnek 42 — `Movie` Model'i Hangi Collection ile Çalışacak?

```js
const Movie = mongoose.model("Movie", movieSchema, "film_arsivi");
```

## Örnek 43 — Kayıtlı Model'i Yeniden Kullanmak

```js
const Movie = mongoose.model("Movie", movieSchema);
```

## Örnek 44 — Kayıtlı Model'i Yeniden Kullanmak

```text
"Movie"
↓
Model'in adı

movieSchema
↓
Model'in kullanacağı Schema
```

## Örnek 45 — Kayıtlı Model'i Yeniden Kullanmak

```js
mongoose.models
```

## Örnek 46 — Kayıtlı Model'i Yeniden Kullanmak

```js
mongoose.models.Movie
```

## Örnek 47 — Aynı Model Tekrar Oluşturulmaya Çalışırsa Ne Olur?

```js
mongoose.model("Movie", movieSchema);
```

## Örnek 48 — Aynı Model Tekrar Oluşturulmaya Çalışırsa Ne Olur?

```js
const Movie =
  mongoose.models.Movie ||
  mongoose.model("Movie", movieSchema);
```

## Örnek 49 — Aynı Model Tekrar Oluşturulmaya Çalışırsa Ne Olur?

```text
mongoose.models.Movie var mı?
↓
Evet
↓
Mevcut Movie Model'ini kullan.

Hayır
↓
mongoose.model("Movie", movieSchema) çalışsın
↓
Movie Model'ini oluştur.
```

## Örnek 50 — Aynı Model Tekrar Oluşturulmaya Çalışırsa Ne Olur?

```text
Temel kullanım
↓
const Movie = mongoose.model("Movie", movieSchema);
↓
Model'i doğrudan oluşturur veya mevcut tanımla çalışır.

Korumalı kullanım
↓
mongoose.models.Movie || mongoose.model(...)
↓
Önce kayıtlı Model'i arar; yoksa oluşturur.
```

## Örnek 51 — Model Dosyamızı Oluşturalım

```text
src
└── db
    ├── initMongoConnection.js
    └── models
        └── movie.js
```

## Örnek 52 — Model Dosyamızı Oluşturalım

```js
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  releaseYear: {
    type: Number,
  },
  voteAverage: {
    type: Number,
  },
});

export const Movie =
  mongoose.models.Movie ||
  mongoose.model("Movie", movieSchema);
```

## Örnek 53 — Model Dosyamızı Oluşturalım

```text
Movie zaten kayıtlıysa
↓
mevcut Model'i export et

Movie kayıtlı değilse
↓
movieSchema'dan Model'i oluştur
↓
onu export et
```

## Örnek 54 — Model Dosyamızı Oluşturalım

```text
movieSchema
↓
Film yapısını tanımlar.

Movie
↓
Bu yapıyla çalışacağımız Model'i dışarı aktarır.
```

## Örnek 55 — Kavramları Aynı Zincirde Görelim

```text
movieSchema
↓
Film verisinin yapısını ve kurallarını tanımlar.

Movie
↓
Bu Schema'yı kullanarak
film kayıtlarıyla çalışacağımız Model'dir.

movies
↓
MongoDB'de film kayıtlarının
tutulacağı collection'dır.
```

## Örnek 56 — Kavramları Aynı Zincirde Görelim

```text
Schema
↓
Model
↓
Collection
```

## Örnek 57 — Film Model’imizin Hazır Hâli

```text
MongoDB bağlantısı
✅
```

## Örnek 58 — Film Model’imizin Hazır Hâli

```text
movieSchema
✅

Movie Model
✅
```

## Örnek 59 — Film Model’imizin Hazır Hâli

```text
bir film kaydının
nasıl görünmesini beklediğini
```

## Örnek 60 — Film Model’imizin Hazır Hâli

```text
tek bir gerçek film
kaydetmedik.
```

## Örnek 61 — Bölüm Özeti

```text
Schema

Model
```

## Örnek 62 — Bölüm Özeti

```text
field yapısını

beklenen türleri

bazı kuralları
```

## Örnek 63 — Bölüm Özeti

```text
"2016"
↓
2016
```

## Örnek 64 — Bölüm Özeti

```js
const Movie = mongoose.model("Movie", movieSchema);
```

## Örnek 65 — Bölüm Özeti

```js
export const Movie =
  mongoose.models.Movie ||
  mongoose.model("Movie", movieSchema);
```

## Örnek 66 — Bölüm Özeti

```text
Schema
↓
Yapıyı tanımlar.

Model
↓
Bu yapıyla MongoDB'de
işlem yapmamızı sağlar.
```

## Örnek 67 — Bölüm Özeti

```text
Movie Model
↓
movies collection
```

## Örnek 68 — Bölüm Özeti

```text
Bağlantı
✅

Schema
✅

Model
✅
```
