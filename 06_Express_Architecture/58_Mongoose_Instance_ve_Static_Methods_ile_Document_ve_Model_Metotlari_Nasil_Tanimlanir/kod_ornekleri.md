# Bölüm 58 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Virtual'dan Metotlara Geçiş

```js
director.age;
```

## Örnek 2 — Virtual'dan Metotlara Geçiş

```text
title: Interstellar
voteAverage: 8.7
```

## Örnek 3 — Virtual'dan Metotlara Geçiş

```text
8 ve üzeri puan
↓
yüksek puanlı film
```

## Örnek 4 — Virtual'dan Metotlara Geçiş

```js
movie.isHighRated();
```

## Örnek 5 — Virtual'dan Metotlara Geçiş

```text
director.age
↓
hesaplanan özellik
↓
Virtual
```

## Örnek 6 — Virtual'dan Metotlara Geçiş

```text
movie.isHighRated()
↓
çağrılan davranış
↓
Instance Method
```

## Örnek 7 — Tek Bir Movie Kendi Durumunu Cevaplasın

```js
const movie = await Movie.findById(
  movieId,
).exec();

const isHighRated =
  movie.voteAverage >= 8;
```

## Örnek 8 — Tek Bir Movie Kendi Durumunu Cevaplasın

```text
film detay Controller'ı
öneri hazırlayan kod
raporlama işlemi
```

## Örnek 9 — Tek Bir Movie Kendi Durumunu Cevaplasın

```js
movie.voteAverage >= 8;
```

## Örnek 10 — İlk Instance Method'ımızı Yazalım

```text
src/db/models/movie.js
```

## Örnek 11 — İlk Instance Method'ımızı Yazalım

```js
movieSchema.methods.isHighRated = function () {
  if (typeof this.voteAverage !== "number") {
    return false;
  }

  return this.voteAverage >= 8;
};
```

## Örnek 12 — İlk Instance Method'ımızı Yazalım

```js
const movie = await Movie.findById(
  movieId,
).exec();

const isHighRated = movie.isHighRated();
```

## Örnek 13 — İlk Instance Method'ımızı Yazalım

```text
true
```

## Örnek 14 — İlk Instance Method'ımızı Yazalım

```text
yüksek puan sınırı kaç?
karşılaştırma nasıl yapılıyor?
```

## Örnek 15 — İlk Instance Method'ımızı Yazalım

```js
movie.isHighRated();
```

## Örnek 16 — Instance Method İçindeki `this` Hangi Movie'yi Gösterir?

```js
const movie = await Movie.findById(
  interstellarId,
).exec();

movie.isHighRated();
```

## Örnek 17 — Instance Method İçindeki `this` Hangi Movie'yi Gösterir?

```js
this.voteAverage
```

## Örnek 18 — Instance Method İçindeki `this` Hangi Movie'yi Gösterir?

```text
this
↓
metodun çağrıldığı Interstellar Document'ı

this.voteAverage
↓
8.7
```

## Örnek 19 — Instance Method İçindeki `this` Hangi Movie'yi Gösterir?

```js
console.log(this.title);
```

## Örnek 20 — Instance Method İçindeki `this` Hangi Movie'yi Gösterir?

```text
Interstellar
```

## Örnek 21 — Instance Method İçindeki `this` Hangi Movie'yi Gösterir?

```text
movie.isHighRated()
↓
this = movie
```

## Örnek 22 — Tek Bir Movie'den Model Seviyesine Geçelim

```js
movie.isHighRated();
```

## Örnek 23 — Tek Bir Movie'den Model Seviyesine Geçelim

```js
const highRatedCount =
  await Movie.countDocuments({
    voteAverage: {
      $gte: 8,
    },
  }).exec();
```

## Örnek 24 — Tek Bir Movie'den Model Seviyesine Geçelim

```js
Movie.countHighRated();
```

## Örnek 25 — İlk Static Method'ımızı Yazalım

```text
src/db/models/movie.js
```

## Örnek 26 — İlk Static Method'ımızı Yazalım

```js
movieSchema.statics.countHighRated = function () {
  return this.countDocuments({
    voteAverage: {
      $gte: 8,
    },
  });
};
```

## Örnek 27 — İlk Static Method'ımızı Yazalım

```js
const highRatedCount =
  await Movie.countHighRated().exec();
```

## Örnek 28 — İlk Static Method'ımızı Yazalım

```text
12
```

## Örnek 29 — İlk Static Method'ımızı Yazalım

```text
movie.isHighRated()
↓
tek bir Movie'nin kendi verisi hakkında karar
```

## Örnek 30 — İlk Static Method'ımızı Yazalım

```text
Movie.countHighRated()
↓
Movie Model'ı üzerinden collection seviyesinde işlem
```

## Örnek 31 — Static Method İçindeki `this` Bu Kez Model'dır

```js
movie.isHighRated();
```

## Örnek 32 — Static Method İçindeki `this` Bu Kez Model'dır

```text
this = ilgili Movie Document'ı
```

## Örnek 33 — Static Method İçindeki `this` Bu Kez Model'dır

```js
Movie.countHighRated();
```

## Örnek 34 — Static Method İçindeki `this` Bu Kez Model'dır

```text
this = Movie Model'ı
```

## Örnek 35 — Static Method İçindeki `this` Bu Kez Model'dır

```js
this.countDocuments(...)
```

## Örnek 36 — Static Method İçindeki `this` Bu Kez Model'dır

```text
movie.isHighRated()
↑
Document
↓
this = movie
```

## Örnek 37 — Static Method İçindeki `this` Bu Kez Model'dır

```text
Movie.countHighRated()
↑
Model
↓
this = Movie
```

## Örnek 38 — 54. Bölümdeki Query Helper Burada Nereye Oturuyor?

```js
Movie.find(filter)
  .forMovieList();
```

## Örnek 39 — 54. Bölümdeki Query Helper Burada Nereye Oturuyor?

```js
Movie.countHighRated();
```

## Örnek 40 — 54. Bölümdeki Query Helper Burada Nereye Oturuyor?

```text
Movie.find(filter)
↓
bir Query oluştu
↓
.forMovieList()
↓
mevcut Query'yi şekillendir
```

## Örnek 41 — 54. Bölümdeki Query Helper Burada Nereye Oturuyor?

```text
Movie
↓
Model üzerinden metodu çağır
↓
metot, Model seviyesindeki işlemi tanımlasın
```

## Örnek 42 — 54. Bölümdeki Query Helper Burada Nereye Oturuyor?

```js
Movie.find(filter).forMovieList();
```

## Örnek 43 — 54. Bölümdeki Query Helper Burada Nereye Oturuyor?

```js
Movie.countHighRated();
```

## Örnek 44 — 54. Bölümdeki Query Helper Burada Nereye Oturuyor?

```text
Query Helper
↓
mevcut Query üzerinde çalışır
```

## Örnek 45 — 54. Bölümdeki Query Helper Burada Nereye Oturuyor?

```text
Static Method
↓
Model üzerinde çağrılır
```

## Örnek 46 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```js
return this.voteAverage >= 8;
```

## Örnek 47 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```js
$gte: 8
```

## Örnek 48 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```text
8
↓
yüksek puan sınırı
↓
iki farklı davranış aynı değere bağlı
```

## Örnek 49 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```text
src/constants/movie.js
```

## Örnek 50 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```js
export const HIGH_RATING_THRESHOLD = 8;
```

## Örnek 51 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```js
import {
  HIGH_RATING_THRESHOLD,
} from "../../constants/movie.js";
```

## Örnek 52 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```js
movieSchema.methods.isHighRated = function () {
  if (typeof this.voteAverage !== "number") {
    return false;
  }

  return (
    this.voteAverage >=
    HIGH_RATING_THRESHOLD
  );
};
```

## Örnek 53 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```js
movieSchema.statics.countHighRated = function () {
  return this.countDocuments({
    voteAverage: {
      $gte: HIGH_RATING_THRESHOLD,
    },
  });
};
```

## Örnek 54 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```text
HIGH_RATING_THRESHOLD
↓
ortak değeri tutar
```

## Örnek 55 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```text
movie.isHighRated()
↓
tek bir Document hakkındaki kararı verir
```

## Örnek 56 — Aynı Sınır İki Metotta Tekrar Etmeye Başladı

```text
Movie.countHighRated()
↓
Model seviyesinde sayım yapar
```

## Örnek 57 — İki Metodu Controller'da Yan Yana Görelim

```js
const movie = await Movie.findById(
  movieId,
).exec();
```

## Örnek 58 — İki Metodu Controller'da Yan Yana Görelim

```js
const isHighRated =
  movie.isHighRated();
```

## Örnek 59 — İki Metodu Controller'da Yan Yana Görelim

```js
const highRatedCount =
  await Movie.countHighRated().exec();
```

## Örnek 60 — İki Metodu Controller'da Yan Yana Görelim

```js
const movie = await Movie.findById(
  movieId,
).exec();

const isHighRated =
  movie.isHighRated();

const highRatedCount =
  await Movie.countHighRated().exec();
```

## Örnek 61 — İki Metodu Controller'da Yan Yana Görelim

```text
movie.isHighRated()
↓
Document
```

## Örnek 62 — İki Metodu Controller'da Yan Yana Görelim

```text
Movie.countHighRated()
↓
Model
```

## Örnek 63 — Kural 8'den 9'a Değişirse Ne Olur?

```js
export const HIGH_RATING_THRESHOLD = 8;
```

## Örnek 64 — Kural 8'den 9'a Değişirse Ne Olur?

```text
8.7
```

## Örnek 65 — Kural 8'den 9'a Değişirse Ne Olur?

```js
movie.isHighRated();
```

## Örnek 66 — Kural 8'den 9'a Değişirse Ne Olur?

```text
true
```

## Örnek 67 — Kural 8'den 9'a Değişirse Ne Olur?

```text
artık 9 ve üzeri yüksek puanlı sayılsın
```

## Örnek 68 — Kural 8'den 9'a Değişirse Ne Olur?

```js
export const HIGH_RATING_THRESHOLD = 9;
```

## Örnek 69 — Kural 8'den 9'a Değişirse Ne Olur?

```js
movie.isHighRated();
```

## Örnek 70 — Kural 8'den 9'a Değişirse Ne Olur?

```js
Movie.countHighRated();
```

## Örnek 71 — Kural 8'den 9'a Değişirse Ne Olur?

```text
8.7 >= 9
↓
false
```

## Örnek 72 — Her İşlemi Method Yapmalı mıyız?

```text
her fonksiyonu Schema'ya taşı
```

## Örnek 73 — Her İşlemi Method Yapmalı mıyız?

```js
parsePaginationParams();
```

## Örnek 74 — Her İşlemi Method Yapmalı mıyız?

```text
tek bir Movie Document'ına ait değil
Movie Model'ının veritabanı işlemi de değil
```

## Örnek 75 — Her İşlemi Method Yapmalı mıyız?

```js
calculatePaginationData();
```

## Örnek 76 — Her İşlemi Method Yapmalı mıyız?

```js
movie.isHighRated();
```

## Örnek 77 — Her İşlemi Method Yapmalı mıyız?

```js
Movie.countHighRated();
```

## Örnek 78 — Her İşlemi Method Yapmalı mıyız?

```text
Bu işlem tek bir Movie'nin kendi verisine mi ait?
↓
Instance Method düşünülebilir
```

## Örnek 79 — Her İşlemi Method Yapmalı mıyız?

```text
Bu işlem Movie Model'ı üzerinden collection seviyesinde mi çalışıyor?
↓
Static Method düşünülebilir
```

## Örnek 80 — Her İşlemi Method Yapmalı mıyız?

```text
Bu işlem Request, pagination veya başka bir uygulama sorumluluğu mu?
↓
Schema dışında kalması daha doğru olabilir
```

## Örnek 81 — Virtual, Instance Method, Static Method ve Query Helper Nerede Çalışır?

```js
director.age;
```

## Örnek 82 — Virtual, Instance Method, Static Method ve Query Helper Nerede Çalışır?

```text
Virtual
↓
özellik gibi okunur
```

## Örnek 83 — Virtual, Instance Method, Static Method ve Query Helper Nerede Çalışır?

```js
movie.isHighRated();
```

## Örnek 84 — Virtual, Instance Method, Static Method ve Query Helper Nerede Çalışır?

```text
Instance Method
↓
Document üzerinde çağrılır
```

## Örnek 85 — Virtual, Instance Method, Static Method ve Query Helper Nerede Çalışır?

```js
Movie.find(filter)
  .forMovieList();
```

## Örnek 86 — Virtual, Instance Method, Static Method ve Query Helper Nerede Çalışır?

```text
Query Helper
↓
Query üzerinde çağrılır
```

## Örnek 87 — Virtual, Instance Method, Static Method ve Query Helper Nerede Çalışır?

```text
director.age
↓
Virtual
```

## Örnek 88 — Virtual, Instance Method, Static Method ve Query Helper Nerede Çalışır?

```text
movie.isHighRated()
↓
Instance Method
```

## Örnek 89 — Virtual, Instance Method, Static Method ve Query Helper Nerede Çalışır?

```text
Movie.countHighRated()
↓
Static Method
```

## Örnek 90 — Virtual, Instance Method, Static Method ve Query Helper Nerede Çalışır?

```text
Movie.find(filter).forMovieList()
↓
Query Helper
```

## Örnek 91 — `this` Kullanıyorsak Arrow Function Kullanmayalım

```js
this.voteAverage
```

## Örnek 92 — `this` Kullanıyorsak Arrow Function Kullanmayalım

```js
this.countDocuments(...)
```

## Örnek 93 — `this` Kullanıyorsak Arrow Function Kullanmayalım

```js
movieSchema.methods.isHighRated = function () {
  ...
};
```

## Örnek 94 — `this` Kullanıyorsak Arrow Function Kullanmayalım

```js
movieSchema.statics.countHighRated = function () {
  ...
};
```

## Örnek 95 — `lean()` Sonucunda Instance Method Beklemeyelim

```text
lean()
↓
sade JavaScript object
```

## Örnek 96 — `lean()` Sonucunda Instance Method Beklemeyelim

```js
movie.isHighRated();
```

## Örnek 97 — 1. Önce Document Seviyesindeki İhtiyacı Görün

```js
const movie = await Movie.findById(
  movieId,
).exec();
```

## Örnek 98 — 1. Önce Document Seviyesindeki İhtiyacı Görün

```js
movie.voteAverage >= 8;
```

## Örnek 99 — 2. Aynı Kararı Instance Method'a Taşıyın

```js
movie.isHighRated();
```

## Örnek 100 — 3. Model Seviyesinde Bir Static Method Ekleyin

```js
await Movie.countHighRated().exec();
```

## Örnek 101 — 4. Ortak Sınırı Tek Yere Taşıyın

```text
src/constants/movie.js
```

## Örnek 102 — 4. Ortak Sınırı Tek Yere Taşıyın

```js
export const HIGH_RATING_THRESHOLD = 8;
```

## Örnek 103 — 5. `8 → 9` Deneyini Yapın

```js
HIGH_RATING_THRESHOLD
```

## Örnek 104 — 5. `8 → 9` Deneyini Yapın

```js
movie.isHighRated();
```

## Örnek 105 — 5. `8 → 9` Deneyini Yapın

```js
Movie.countHighRated();
```

## Örnek 106 — 6. Dört Yapının Farkını Kendi Cümlenizle Açıklayın

```text
Virtual
Instance Method
Static Method
Query Helper
```

## Örnek 107 — 6. Dört Yapının Farkını Kendi Cümlenizle Açıklayın

```js
Movie.find(filter).forMovieList();
```

## Örnek 108 — 6. Dört Yapının Farkını Kendi Cümlenizle Açıklayın

```js
Movie.countHighRated();
```

## Örnek 109 — 🧠 Akılda Kalsın

```text
movie.isHighRated()
↓
Document üzerinde çağrılır
↓
Instance Method
```

## Örnek 110 — 🧠 Akılda Kalsın

```text
Movie.countHighRated()
↓
Model üzerinde çağrılır
↓
Static Method
```

## Örnek 111 — 🧠 Akılda Kalsın

```text
director.age
↓
Virtual
↓
hesaplanan özellik
```

## Örnek 112 — 🧠 Akılda Kalsın

```text
Movie.find(filter).forMovieList()
↓
Query Helper
↓
mevcut Query'yi şekillendirir
```

## Örnek 113 — 🧠 Akılda Kalsın

```js
HIGH_RATING_THRESHOLD
```

## Örnek 114 — 🧠 Akılda Kalsın

```text
hesaplanan Document özelliği mi?
↓
Virtual

tek bir Document davranışı mı?
↓
Instance Method

Model seviyesinde bir işlem mi?
↓
Static Method

mevcut Query'yi tekrar kullanılabilir biçimde şekillendiren davranış mı?
↓
Query Helper
```

## Örnek 115 — Sonraki Adım

```text
Virtual
↓
Document üzerinde hesaplanan özellik

Instance Method
↓
tek bir Document'a ait davranış

Static Method
↓
Model seviyesindeki davranış

Query Helper
↓
mevcut Query'yi şekillendiren davranış
```

## Örnek 116 — Sonraki Adım

```json
{
  "title": "",
  "releaseYear": "abc",
  "voteAverage": 15
}
```

## Örnek 117 — Sonraki Adım

```text
HTTP Request
↓
kayıt veya güncelleme işleminden önce
↓
Body beklediğimiz biçimde mi?
```
