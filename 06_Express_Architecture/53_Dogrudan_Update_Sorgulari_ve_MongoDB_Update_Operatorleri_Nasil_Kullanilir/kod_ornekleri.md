# Bölüm 53 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Listeyi Düzenledik, Şimdi Film Kaydını Güncelleyeceğiz

```text
filtering
searching
sorting
pagination
projection
lean()
```

## Örnek 2 — Listeyi Düzenledik, Şimdi Film Kaydını Güncelleyeceğiz

```text
findById()
↓
Mongoose Document'ı bul
↓
gönderilen alanları Document üzerinde değiştir
↓
save()
↓
MongoDB'ye kaydet
```

## Örnek 3 — Listeyi Düzenledik, Şimdi Film Kaydını Güncelleyeceğiz

```text
Document.save()
↓
validation otomatik çalışır

doğrudan update sorgusu
↓
update validator'larını runValidators: true ile etkinleştir
```

## Örnek 4 — Listeyi Düzenledik, Şimdi Film Kaydını Güncelleyeceğiz

```js
$set
$inc
$unset
```

## Örnek 5 — Önce İki Güncelleme Yaklaşımını Ayıralım

```js
const movie = await Movie.findById(movieId);

if (voteAverage !== undefined) {
  movie.voteAverage = voteAverage;
}

await movie.save();
```

## Örnek 6 — Önce İki Güncelleme Yaklaşımını Ayıralım

```text
MongoDB
↓
Document'ı getir
↓
Node.js uygulamasındaki Mongoose Document
↓
alanı değiştir
↓
save()
↓
MongoDB'yi güncelle
```

## Örnek 7 — Önce İki Güncelleme Yaklaşımını Ayıralım

```text
hangi Document?
+
hangi değişiklik?
↓
MongoDB'ye update sorgusu gönder
```

## Örnek 8 — Önce İki Güncelleme Yaklaşımını Ayıralım

```js
Movie.updateOne(
  { _id: movieId },
  {
    $set: {
      voteAverage: 8.3,
    },
  },
);
```

## Örnek 9 — Önce İki Güncelleme Yaklaşımını Ayıralım

```text
_id değeri movieId olan Document'ı bul
↓
voteAverage alanını 8.3 yap
```

## Örnek 10 — `updateOne()` Ne Döndürür?

```js
const result = await Movie.updateOne(
  { _id: movieId },
  {
    $set: {
      voteAverage: 8.3,
    },
  },
).exec();
```

## Örnek 11 — `updateOne()` Ne Döndürür?

```js
{
  acknowledged: true,
  matchedCount: 1,
  modifiedCount: 1,
}
```

## Örnek 12 — `updateOne()` Ne Döndürür?

```text
acknowledged: true
↓
MongoDB işlem isteğini kabul edip sonuç üretti
```

## Örnek 13 — `updateOne()` Ne Döndürür?

```text
Document bulundu
```

## Örnek 14 — `updateOne()` Ne Döndürür?

```text
matchedCount
```

## Örnek 15 — `updateOne()` Ne Döndürür?

```text
matchedCount: 1
↓
filtreye uyan bir Document bulundu
```

## Örnek 16 — `updateOne()` Ne Döndürür?

```text
1 Document değişti
↓
modifiedCount: 1
```

## Örnek 17 — `updateOne()` Ne Döndürür?

```text
modifiedCount: 1
↓
eşleşen Document üzerinde en az bir değişiklik oluştu

modifiedCount: 0
↓
eşleşen Document üzerinde değişiklik oluşmadı
veya hiç Document eşleşmedi
```

## Örnek 18 — `updateOne()` Ne Döndürür?

```js
timestamps: true
```

## Örnek 19 — Yalnızca Değer Farklıysa Güncellemek: `$ne`

```js
{
  voteAverage: { $ne: 8.3 },
}
```

## Örnek 20 — Yalnızca Değer Farklıysa Güncellemek: `$ne`

```js
const newVoteAverage = 8.3;

const result = await Movie.updateOne(
  {
    _id: movieId,
    voteAverage: { $ne: newVoteAverage },
  },
  {
    $set: {
      voteAverage: newVoteAverage,
    },
  },
  {
    runValidators: true,
  },
).exec();

console.log(result);
```

## Örnek 21 — `$set` Nedir?

```js
{
  $set: {
    voteAverage: 8.3,
  },
}
```

## Örnek 22 — `$set` Nedir?

```text
bir alanın değerini belirle
```

## Örnek 23 — `$set` Nedir?

```js
{
  $set: {
    title: "Dune: Part Two",
    voteAverage: 8.6,
  },
}
```

## Örnek 24 — `$set` Nedir?

```text
title
↓
"Dune: Part Two" yap

voteAverage
↓
8.6 yap
```

## Örnek 25 — `$set` Nedir?

```text
yalnızca gönderilen alanları değiştir
```

## Örnek 26 — Update Metodu Sorguyu Hazırlar, Operatör Değişikliği Tarif Eder

```text
updateOne()
findByIdAndUpdate()
↓
Mongoose update metotları
```

## Örnek 27 — Update Metodu Sorguyu Hazırlar, Operatör Değişikliği Tarif Eder

```text
$set
$inc
$unset
↓
MongoDB update operatörleri
```

## Örnek 28 — Update Metodu Sorguyu Hazırlar, Operatör Değişikliği Tarif Eder

```js
Movie.updateOne(
  { _id: movieId },
  {
    $set: {
      voteAverage: 8.3,
    },
  },
);
```

## Örnek 29 — Update Metodu Sorguyu Hazırlar, Operatör Değişikliği Tarif Eder

```text
updateOne()
↓
hangi update yöntemini kullanıyoruz?

$set
↓
alan üzerinde nasıl bir değişiklik yapıyoruz?
```

## Örnek 30 — Update Metodu Sorguyu Hazırlar, Operatör Değişikliği Tarif Eder

```js
Movie.findByIdAndUpdate(
  movieId,
  {
    $set: {
      voteAverage: 8.3,
    },
  },
);
```

## Örnek 31 — PATCH İçin Güvenli `$set` Verisini Oluşturalım

```js
Movie.findByIdAndUpdate(
  movieId,
  {
    $set: req.body,
  },
);
```

## Örnek 32 — PATCH İçin Güvenli `$set` Verisini Oluşturalım

```text
title
releaseYear
voteAverage
```

## Örnek 33 — PATCH İçin Güvenli `$set` Verisini Oluşturalım

```js
const {
  title,
  releaseYear,
  voteAverage,
} = req.body;
```

## Örnek 34 — `$set` İçeriğini Request'e Göre Oluşturalım

```js
const fieldsToSet = {};
```

## Örnek 35 — `$set` İçeriğini Request'e Göre Oluşturalım

```js
if (title !== undefined) {
  fieldsToSet.title = title;
}
```

## Örnek 36 — `$set` İçeriğini Request'e Göre Oluşturalım

```js
if (releaseYear !== undefined) {
  fieldsToSet.releaseYear = releaseYear;
}
```

## Örnek 37 — `$set` İçeriğini Request'e Göre Oluşturalım

```js
if (voteAverage !== undefined) {
  fieldsToSet.voteAverage = voteAverage;
}
```

## Örnek 38 — `$set` İçeriğini Request'e Göre Oluşturalım

```json
{
  "voteAverage": 8.3
}
```

## Örnek 39 — `$set` İçeriğini Request'e Göre Oluşturalım

```js
{
  voteAverage: 8.3,
}
```

## Örnek 40 — `$set` İçeriğini Request'e Göre Oluşturalım

```json
{
  "title": "Dune: Part Two",
  "voteAverage": 8.6
}
```

## Örnek 41 — `$set` İçeriğini Request'e Göre Oluşturalım

```js
{
  title: "Dune: Part Two",
  voteAverage: 8.6,
}
```

## Örnek 42 — `$set` İçeriğini Request'e Göre Oluşturalım

```js
{
  $set: fieldsToSet,
}
```

## Örnek 43 — Boş PATCH Request'ini Yine Reddetmeliyiz

```js
const hasUpdate =
  title !== undefined ||
  releaseYear !== undefined ||
  voteAverage !== undefined;
```

## Örnek 44 — Boş PATCH Request'ini Yine Reddetmeliyiz

```json
{}
```

## Örnek 45 — Boş PATCH Request'ini Yine Reddetmeliyiz

```js
if (!hasUpdate) {
  return res.status(400).json({
    message: "Güncellenecek film bilgisi gönderilmedi.",
  });
}
```

## Örnek 46 — Boş PATCH Request'ini Yine Reddetmeliyiz

```text
Request kontrolünü bırak
```

## Örnek 47 — Ana PATCH Route'unda Hangi Update Metodunu Seçelim?

```js
res.status(200).json({
  message: "Film güncellendi.",
  data: updatedMovie,
});
```

## Örnek 48 — Ana PATCH Route'unda Hangi Update Metodunu Seçelim?

```text
güncelleme başarılı mı?
```

## Örnek 49 — Ana PATCH Route'unda Hangi Update Metodunu Seçelim?

```text
matchedCount
modifiedCount
```

## Örnek 50 — Ana PATCH Route'unda Hangi Update Metodunu Seçelim?

```text
_id ile filmi bul
↓
güncelle
↓
güncellenmiş Document'ı döndür
```

## Örnek 51 — `findByIdAndUpdate()` ile `$set` Birlikte Kullanalım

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

## Örnek 52 — `findByIdAndUpdate()` ile `$set` Birlikte Kullanalım

```js
const updatedMovie = await updateMovieQuery.exec();
```

## Örnek 53 — `findByIdAndUpdate()` ile `$set` Birlikte Kullanalım

```text
movieId
↓
hangi Document?

$set
↓
hangi alanlar hangi değerleri alacak?

options
↓
Query nasıl davranacak?
```

## Örnek 54 — `returnDocument: "after"` Neden Var?

```js
returnDocument: "after"
```

## Örnek 55 — `returnDocument: "after"` Neden Var?

```text
güncellemeyi uygula
↓
işlemden sonraki Document'ı döndür
```

## Örnek 56 — `returnDocument: "after"` Neden Var?

```text
voteAverage
8.0 → 8.3
```

## Örnek 57 — `returnDocument: "after"` Neden Var?

```text
voteAverage: 8.3
```

## Örnek 58 — `runValidators: true` Neden Hâlâ Önemli?

```text
releaseYear
↓
1888 veya daha büyük

voteAverage
↓
0 ile 10 arasında
```

## Örnek 59 — `runValidators: true` Neden Hâlâ Önemli?

```js
runValidators: true
```

## Örnek 60 — `runValidators: true` Neden Hâlâ Önemli?

```json
{
  "voteAverage": 25
}
```

## Örnek 61 — `runValidators: true` Neden Hâlâ Önemli?

```text
PATCH Request
↓
$set oluştur
↓
findByIdAndUpdate()
↓
runValidators: true
↓
Schema kurallarını kontrol et
↓
geçerliyse güncelle
```

## Örnek 62 — PATCH Controller'ını Doğrudan Update Sorgusuna Taşıyalım

```text
src/controllers/movies.js
```

## Örnek 63 — PATCH Controller'ını Doğrudan Update Sorgusuna Taşıyalım

```js
export const updateMovieById = async (req, res) => {
  const { movieId } = req.params;

  if (!mongoose.isObjectIdOrHexString(movieId)) {
    return res.status(400).json({
      message: "Geçersiz film kimliği.",
    });
  }

  const {
    title,
    releaseYear,
    voteAverage,
  } = req.body;

  const hasUpdate =
    title !== undefined ||
    releaseYear !== undefined ||
    voteAverage !== undefined;

  if (!hasUpdate) {
    return res.status(400).json({
      message: "Güncellenecek film bilgisi gönderilmedi.",
    });
  }

  const fieldsToSet = {};

  if (title !== undefined) {
    fieldsToSet.title = title;
  }

  if (releaseYear !== undefined) {
    fieldsToSet.releaseYear = releaseYear;
  }

  if (voteAverage !== undefined) {
    fieldsToSet.voteAverage = voteAverage;
  }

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

  const updatedMovie = await updateMovieQuery.exec();

  if (updatedMovie === null) {
    return res.status(404).json({
      message: "Film bulunamadı.",
    });
  }

  res.status(200).json({
    message: "Film güncellendi.",
    data: updatedMovie,
  });
};
```

## Örnek 64 — PATCH Controller'ını Doğrudan Update Sorgusuna Taşıyalım

```text
geçersiz movieId
↓
400

film yok
↓
404

validation hatası
↓
400

başarılı güncelleme
↓
200 + güncellenmiş film
```

## Örnek 65 — Eski ve Yeni PATCH Akışını Yan Yana Koyalım

```text
findById(movieId)
↓
Mongoose Document
↓
alanları Document üzerinde değiştir
↓
save()
↓
MongoDB
```

## Örnek 66 — Eski ve Yeni PATCH Akışını Yan Yana Koyalım

```text
Request'ten $set nesnesini oluştur
↓
findByIdAndUpdate(movieId, { $set: ... })
↓
MongoDB güncellemeyi uygular
↓
güncellenmiş Document döner
```

## Örnek 67 — Eski ve Yeni PATCH Akışını Yan Yana Koyalım

```js
const movie = await Movie.findById(movieId);

movie.voteAverage = voteAverage;

await movie.save();
```

## Örnek 68 — Eski ve Yeni PATCH Akışını Yan Yana Koyalım

```js
const updatedMovie = await Movie.findByIdAndUpdate(
  movieId,
  {
    $set: {
      voteAverage,
    },
  },
  {
    returnDocument: "after",
    runValidators: true,
  },
).exec();
```

## Örnek 69 — Doğrudan Update Sorgularında `timestamps`

```js
{
  timestamps: true,
}
```

## Örnek 70 — Doğrudan Update Sorgularında `timestamps`

```text
createdAt
updatedAt
```

## Örnek 71 — Doğrudan Update Sorgularında `timestamps`

```text
Document.save()
↓
updatedAt güncellenir

doğrudan update Query'si
↓
updatedAt yine güncellenir
```

## Örnek 72 — `$inc` Nedir?

```js
$inc
```

## Örnek 73 — `$inc` Nedir?

```text
viewCount: 10
```

## Örnek 74 — `$inc` Nedir?

```js
{
  $inc: {
    viewCount: 1,
  },
}
```

## Örnek 75 — `$inc` Nedir?

```text
mevcut viewCount değerini al
↓
1 artır
```

## Örnek 76 — `$inc` Nedir?

```text
10
↓
11
```

## Örnek 77 — `$inc` Nedir?

```js
{
  $inc: {
    stock: -1,
  },
}
```

## Örnek 78 — `$inc` Nedir?

```text
$set
↓
değeri belirle

$inc
↓
mevcut değeri artır veya azalt
```

## Örnek 79 — `$inc` ile Validation Konusunda Önemli Bir Ayrıntı

```js
{
  runValidators: true,
}
```

## Örnek 80 — `$inc` ile Validation Konusunda Önemli Bir Ayrıntı

```text
max: 10
```

## Örnek 81 — `$inc` ile Validation Konusunda Önemli Bir Ayrıntı

```js
{
  $inc: {
    voteAverage: 1,
  },
}
```

## Örnek 82 — `$inc` ile Validation Konusunda Önemli Bir Ayrıntı

```text
+
runValidators: true
↓
10 sınırı kesin korunur
```

## Örnek 83 — `$unset` Nedir?

```js
$unset
```

## Örnek 84 — `$unset` Nedir?

```js
const result = await Movie.updateOne(
  { _id: movieId },
  {
    $unset: {
      releaseYear: "",
    },
  },
  {
    runValidators: true,
  },
).exec();
```

## Örnek 85 — `$unset` Nedir?

```js
releaseYear: ""
```

## Örnek 86 — `$unset` Nedir?

```text
releaseYear alanını Document'tan kaldır
```

## Örnek 87 — Zorunlu Bir Alanı `$unset` Etmeye Çalışırsak?

```text
title
↓
required
```

## Örnek 88 — Zorunlu Bir Alanı `$unset` Etmeye Çalışırsak?

```js
{
  $unset: {
    title: "",
  },
}
```

## Örnek 89 — Zorunlu Bir Alanı `$unset` Etmeye Çalışırsak?

```js
{
  runValidators: true,
}
```

## Örnek 90 — Zorunlu Bir Alanı `$unset` Etmeye Çalışırsak?

```text
alanı kaldırabilirim
```

## Örnek 91 — Zorunlu Bir Alanı `$unset` Etmeye Çalışırsak?

```text
Schema kurallarını görmezden gelebilirim
```

## Örnek 92 — Birden Fazla Update Operatörü Birlikte Kullanılabilir mi?

```js
{
  $set: {
    voteAverage: 8.3,
  },
  $unset: {
    releaseYear: "",
  },
}
```

## Örnek 93 — Birden Fazla Update Operatörü Birlikte Kullanılabilir mi?

```text
voteAverage
↓
8.3 yap

releaseYear
↓
Document'tan kaldır
```

## Örnek 94 — `updateOne()` Ne Zaman Daha Uygun Olabilir?

```text
işlem gerçekleşti mi?
kaç Document eşleşti?
kaç Document değişti?
```

## Örnek 95 — `updateOne()` Ne Zaman Daha Uygun Olabilir?

```js
updateOne()
```

## Örnek 96 — `updateOne()` Ne Zaman Daha Uygun Olabilir?

```js
const result = await Movie.updateOne(
  { _id: movieId },
  {
    $set: {
      voteAverage: 8.3,
    },
  },
  {
    runValidators: true,
  },
).exec();
```

## Örnek 97 — `updateOne()` Ne Zaman Daha Uygun Olabilir?

```js
if (result.matchedCount === 0) {
  return res.status(404).json({
    message: "Film bulunamadı.",
  });
}
```

## Örnek 98 — Postman ile Güncel PATCH Route'unu Deneyelim

```http
PATCH http://localhost:3000/movies/SIZIN_DUNE_ID_DEGERINIZ
```

## Örnek 99 — Postman ile Güncel PATCH Route'unu Deneyelim

```json
{
  "voteAverage": 8.3
}
```

## Örnek 100 — Postman ile Güncel PATCH Route'unu Deneyelim

```json
{
  "message": "Film güncellendi.",
  "data": {
    "_id": "...",
    "title": "Dune",
    "releaseYear": 2021,
    "voteAverage": 8.3,
    "createdAt": "...",
    "updatedAt": "...",
    "__v": 0
  }
}
```

## Örnek 101 — Postman ile Güncel PATCH Route'unu Deneyelim

```json
{
  "title": "Dune: Part One",
  "voteAverage": 8.4
}
```

## Örnek 102 — Postman ile Güncel PATCH Route'unu Deneyelim

```json
{
  "voteAverage": 25
}
```

## Örnek 103 — 1. Eski PATCH Akışını Hatırlayın

```text
findById()
↓
Document üzerinde değişiklik
↓
save()
```

## Örnek 104 — 1. Eski PATCH Akışını Hatırlayın

```text
$set oluştur
↓
findByIdAndUpdate()
↓
exec()
```

## Örnek 105 — 2. `updateOne()` Sonucunu Görün

```js
const result = await Movie.updateOne(
  { _id: movieId },
  {
    $set: {
      voteAverage: 8.3,
    },
  },
  {
    runValidators: true,
  },
).exec();

console.log(result);
```

## Örnek 106 — 2. `updateOne()` Sonucunu Görün

```text
matchedCount
modifiedCount
```

## Örnek 107 — 3. `$unset` Davranışını Gözlemleyin

```js
await Movie.updateOne(
  { _id: movieId },
  {
    $unset: {
      releaseYear: "",
    },
  },
).exec();
```

## Örnek 108 — 3. `$unset` Davranışını Gözlemleyin

```text
$set bir alanın değerini belirler.

$inc mevcut sayısal değeri artırır veya azaltır.

$unset bir alanı Document'tan kaldırır.
```

## Örnek 109 — 🧠 Akılda Kalsın

```text
findById()
↓
Document'ı değiştir
↓
save()
```

## Örnek 110 — 🧠 Akılda Kalsın

```text
filter / id
+
update bilgisi
↓
update Query'si
```

## Örnek 111 — 🧠 Akılda Kalsın

```text
alanın değerini belirle
```

## Örnek 112 — 🧠 Akılda Kalsın

```text
sayısal değeri artır veya azalt
```

## Örnek 113 — 🧠 Akılda Kalsın

```text
alanı kaldır
```

## Örnek 114 — 🧠 Akılda Kalsın

```text
güncellenmiş Document yerine işlem sonucu döndürür
```

## Örnek 115 — 🧠 Akılda Kalsın

```text
_id ile Document'ı bulup güncelleyebilir
ve Document döndürebilir
```

## Örnek 116 — 🧠 Akılda Kalsın

```js
returnDocument: "after"
```

## Örnek 117 — 🧠 Akılda Kalsın

```js
runValidators: true
```

## Örnek 118 — Sonraki Adım

```text
filter
sort
projection
update
```

## Örnek 119 — Sonraki Adım

```text
Query Helpers
Middleware
```
