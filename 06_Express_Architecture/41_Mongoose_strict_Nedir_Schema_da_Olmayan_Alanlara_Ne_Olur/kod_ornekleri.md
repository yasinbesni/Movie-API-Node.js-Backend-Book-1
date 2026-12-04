# Bölüm 41 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Değer Doğru Olsa Bile Alan Adı Yanlış Olabilir

```text
Alan Schema'da var.
Peki değeri kurala uygun mu?
```

## Örnek 2 — Değer Doğru Olsa Bile Alan Adı Yanlış Olabilir

```json
{
  "voteAverage": 25
}
```

## Örnek 3 — Değer Doğru Olsa Bile Alan Adı Yanlış Olabilir

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAvrage": 8.3
}
```

## Örnek 4 — Değer Doğru Olsa Bile Alan Adı Yanlış Olabilir

```text
voteAverage   ← Schema'daki doğru alan
voteAvrage    ← yanlış yazılmış alan
```

## Örnek 5 — strict Ne Kontrol Eder?

```text
validation
↓
Schema'da bulunan alanın DEĞERİ kurala uygun mu?
```

## Örnek 6 — strict Ne Kontrol Eder?

```text
strict
↓
Gelen ALAN Schema'da tanımlı mı?
```

## Örnek 7 — Varsayılan Davranış: strict: true

```js
strict: true
```

## Örnek 8 — Varsayılan Davranış: strict: true

```text
title
releaseYear
voteAverage
```

## Örnek 9 — Varsayılan Davranış: strict: true

```js
const movie = new Movie({
  title: "Dune",
  releaseYear: 2021,
  voteAverage: 8.3,
  unknownField: "Test",
});
```

## Örnek 10 — Varsayılan Davranış: strict: true

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 11 — Bilinmeyen Alan Hata Üretsin İstersek: strict: "throw"

```js
const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
    },
  },
  {
    strict: "throw",
  },
);
```

## Örnek 12 — Bilinmeyen Alan Hata Üretsin İstersek: strict: "throw"

```js
new Movie({
  title: "Dune",
  unknownField: "Test",
});
```

## Örnek 13 — Bilinmeyen Alan Hata Üretsin İstersek: strict: "throw"

```text
unknownField
↓
Schema'da yok
↓
strict: "throw"
↓
hata
```

## Örnek 14 — Schema Dışındaki Alanlara İzin Vermek İstersek: strict: false

```js
strict: false
```

## Örnek 15 — Schema Dışındaki Alanlara İzin Vermek İstersek: strict: false

```js
const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
    },
  },
  {
    strict: false,
  },
);
```

## Örnek 16 — Schema Dışındaki Alanlara İzin Vermek İstersek: strict: false

```js
const movie = new Movie({
  title: "Dune",
  unknownField: "Test",
});

await movie.save();
```

## Örnek 17 — Schema Dışındaki Alanlara İzin Vermek İstersek: strict: false

```text
strict: true
→ Schema dışı alanı kaydetme

strict: "throw"
→ Schema dışı alan için hata oluştur

strict: false
→ Schema dışı alana izin ver
```

## Örnek 18 — Controller’da Alan Seçiminin Etkisi

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3,
  "unknownField": "Test"
}
```

## Örnek 19 — Controller’da Alan Seçiminin Etkisi

```js
const {
  title,
  releaseYear,
  voteAverage,
} = req.body;
```

## Örnek 20 — Controller’da Alan Seçiminin Etkisi

```js
const movie = new Movie({
  title,
  releaseYear,
  voteAverage,
});
```

## Örnek 21 — Controller’da Alan Seçiminin Etkisi

```text
Request Body
↓
unknownField var
↓
Controller yalnızca izin verdiğimiz alanları seçiyor
↓
unknownField new Movie(...) içine girmiyor
↓
Mongoose bu alanı hiç görmüyor
```

## Örnek 22 — Controller Alan Seçiyorsa strict Gereksiz mi?

```text
Request'ten hangi alanları uygulamaya alacağım?
```

## Örnek 23 — Controller Alan Seçiyorsa strict Gereksiz mi?

```text
Model'e ulaşan bir alan Schema'da yoksa ne yapacağım?
```

## Örnek 24 — Controller Alan Seçiyorsa strict Gereksiz mi?

```text
Request
↓
Controller alan seçimi
↓
Mongoose strict
↓
MongoDB
```

## Örnek 25 — Controller Alan Seçiyorsa strict Gereksiz mi?

```js
new Movie(req.body)
```

## Örnek 26 — strict: false Neden Dikkatli Kullanılmalı?

```json
{
  "voteAverage": 8.3
}
```

## Örnek 27 — strict: false Neden Dikkatli Kullanılmalı?

```json
{
  "voteAvrage": 7.9
}
```

## Örnek 28 — strict: false Neden Dikkatli Kullanılmalı?

```json
{
  "rating": 9
}
```

## Örnek 29 — strict: false Neden Dikkatli Kullanılmalı?

```text
Film puanı hangi alanda tutuluyor?
```

## Örnek 30 — Movie API’de Kullanılan Model

```text
src/db/models/movie.js
```

## Örnek 31 — Movie API’de Kullanılan Model

```js
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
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
});

export const Movie =
  mongoose.models.Movie ||
  mongoose.model("Movie", movieSchema);
```

## Örnek 32 — Üç Seçeneği Ayrı Bir Betikte Karşılaştıralım

```js
import mongoose from "mongoose";

const data = { title: "Dune", unknownField: "Test" };

for (const mode of [true, "throw", false]) {
  const schema = new mongoose.Schema(
    { title: String },
    { strict: mode },
  );
  const Demo = mongoose.model(`StrictDemo_${mode}`, schema);

  try {
    const movie = new Demo(data);
    console.log(mode, movie.toObject());
  } catch (error) {
    console.log(mode, error.name);
  }
}
```

## Örnek 33 — Baştaki Örneğe Dönelim

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAvrage": 8.3
}
```

## Örnek 34 — Baştaki Örneğe Dönelim

```text
voteAverage: 25
↓
alan doğru, değer yanlış
↓
validation
```

## Örnek 35 — Baştaki Örneğe Dönelim

```text
voteAvrage: 8.3
↓
alan Schema'da yok
↓
strict
```

## Örnek 36 — 🧠 Akılda Kalsın

```text
validation → değeri kontrol eder
strict     → alanın Schema'da bulunup bulunmadığıyla ilgilenir
```

## Örnek 37 — Sonraki Adım

```text
Bu alan Schema'da tanımlı mı?
↓
strict
```

## Örnek 38 — Sonraki Adım

```text
Bu alanın değeri kurala uygun mu?
↓
validation
```
