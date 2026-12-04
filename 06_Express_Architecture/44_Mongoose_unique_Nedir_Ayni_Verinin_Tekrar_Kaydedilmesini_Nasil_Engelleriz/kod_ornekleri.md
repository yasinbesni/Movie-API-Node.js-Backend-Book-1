# Bölüm 44 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Aynı Film İki Kez Kaydedilirse Ne Olur?

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 2 — Aynı Film İki Kez Kaydedilirse Ne Olur?

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 3 — Aynı Film İki Kez Kaydedilirse Ne Olur?

```text
Dune — 2021
↓
_id: A
```

## Örnek 4 — Aynı Film İki Kez Kaydedilirse Ne Olur?

```text
Dune — 2021
↓
_id: B
```

## Örnek 5 — Aynı Film İki Kez Kaydedilirse Ne Olur?

```text
_id farklı
↓
iki farklı Document
```

## Örnek 6 — Aynı Film İki Kez Kaydedilirse Ne Olur?

```text
unique
```

## Örnek 7 — Aynı Film İki Kez Kaydedilirse Ne Olur?

```text
index nedir?
```

## Örnek 8 — Aynı Film İki Kez Kaydedilirse Ne Olur?

```text
unique index
```

## Örnek 9 — Önce Index'i Gerçekten Anlayalım

```text
index
```

## Örnek 10 — Önce Index'i Gerçekten Anlayalım

```text
1. Document
↓
Arrival — 2016

2. Document
↓
Interstellar — 2014

3. Document
↓
Dune — 1984

4. Document
↓
Dune — 2021

5. Document
↓
Inception — 2010
```

## Örnek 11 — Önce Index'i Gerçekten Anlayalım

```text
title = "Dune"
releaseYear = 2021
```

## Örnek 12 — Önce Index'i Gerçekten Anlayalım

```text
Arrival — 2016
↓
değil

Interstellar — 2014
↓
değil

Dune — 1984
↓
yıl farklı

Dune — 2021
↓
bulundu
```

## Örnek 13 — Önce Index'i Gerçekten Anlayalım

```text
Document
↓
Document
↓
Document
↓
Document
```

## Örnek 14 — Önce Index'i Gerçekten Anlayalım

```text
5 Document
↓
az kontrol

5.000 Document
↓
daha fazla kontrol

500.000 Document
↓
çok daha fazla kontrol
```

## Örnek 15 — Index Bir Kısa Yol Oluşturur

```text
title
+
releaseYear
```

## Örnek 16 — Index Bir Kısa Yol Oluşturur

```text
INDEX

("Arrival", 2016)
↓
Document 1

("Dune", 1984)
↓
Document 3

("Dune", 2021)
↓
Document 4

("Inception", 2010)
↓
Document 5

("Interstellar", 2014)
↓
Document 2
```

## Örnek 17 — Index Bir Kısa Yol Oluşturur

```text
aradığım değer
↓
hangi Document'a gitmeliyim?
```

## Örnek 18 — Index Bir Kısa Yol Oluşturur

```text
Collection
↓
gerçek Document'lar
```

## Örnek 19 — Index Bir Kısa Yol Oluşturur

```text
Index
↓
seçtiğimiz alan değerlerinden
ilgili Document'a ulaşmak için
ayrı bir arama yapısı
```

## Örnek 20 — Aynı Aramayı Index ile Yapalım

```text
"Dune" + 2021
```

## Örnek 21 — Aynı Aramayı Index ile Yapalım

```text
("Dune", 2021)
↓
index'te bul
↓
Document 4
↓
gerçek Document'a git
```

## Örnek 22 — Aynı Aramayı Index ile Yapalım

```text
Bütün collection'ı tek tek dolaşmak yerine
aradığım Document'a giden
daha kısa bir yol var mı?
```

## Örnek 23 — Aynı Aramayı Index ile Yapalım

```text
sorguları hızlandırmak
```

## Örnek 24 — Aynı Aramayı Index ile Yapalım

```text
unique index
```

## Örnek 25 — Normal Index ile Unique Index Arasındaki Fark

```text
("Dune", 2021)
↓
Document 4
```

## Örnek 26 — Normal Index ile Unique Index Arasındaki Fark

```text
("Dune", 2021)
↓
Document 6
```

## Örnek 27 — Normal Index ile Unique Index Arasındaki Fark

```text
aynı index değeri
↓
yalnızca bir Document
```

## Örnek 28 — Normal Index ile Unique Index Arasındaki Fark

```text
("Dune", 2021)
```

## Örnek 29 — Normal Index ile Unique Index Arasındaki Fark

```text
("Dune", 2021)
↓
zaten var
↓
ikinci kez kabul etme
```

## Örnek 30 — Buradaki "Index Değeri" Ne?

```text
title
+
releaseYear
```

## Örnek 31 — Buradaki "Index Değeri" Ne?

```json
{
  "title": "Dune",
  "releaseYear": 2021
}
```

## Örnek 32 — Buradaki "Index Değeri" Ne?

```text
("Dune", 2021)
```

## Örnek 33 — Buradaki "Index Değeri" Ne?

```json
{
  "title": "Dune",
  "releaseYear": 1984
}
```

## Örnek 34 — Buradaki "Index Değeri" Ne?

```text
("Dune", 1984)
```

## Örnek 35 — Buradaki "Index Değeri" Ne?

```text
("Dune", 1984)
≠
("Dune", 2021)
```

## Örnek 36 — Buradaki "Index Değeri" Ne?

```text
("Dune", 2021)
```

## Örnek 37 — title Alanına unique: true Koysak?

```js
title: {
  type: String,
  required: true,
  unique: true,
}
```

## Örnek 38 — title Alanına unique: true Koysak?

```text
title
↓
aynı değer tekrar kullanılmasın
```

## Örnek 39 — title Alanına unique: true Koysak?

```text
Dune — 1984
Dune — 2021
```

## Örnek 40 — title Alanına unique: true Koysak?

```text
title benzersiz olsun
```

## Örnek 41 — title Alanına unique: true Koysak?

```text
Dune — 1984
↓
kaydedildi

Dune — 2021
↓
aynı title
↓
engellenebilir
```

## Örnek 42 — title Alanına unique: true Koysak?

```text
film adı tek başına benzersiz
```

## Örnek 43 — title Alanına unique: true Koysak?

```text
Dune + 1984
↓
olabilir

Dune + 2021
↓
olabilir

Dune + 2021
↓
bir kez daha
↓
olmasın
```

## Örnek 44 — Birden Fazla Alan Birlikte Benzersiz Olabilir mi?

```text
title + releaseYear
```

## Örnek 45 — Birden Fazla Alan Birlikte Benzersiz Olabilir mi?

```js
movieSchema.index(
  {
    title: 1,
    releaseYear: 1,
  },
  {
    unique: true,
  },
);
```

## Örnek 46 — Birden Fazla Alan Birlikte Benzersiz Olabilir mi?

```text
1
```

## Örnek 47 — Birden Fazla Alan Birlikte Benzersiz Olabilir mi?

```text
title
+
releaseYear
↓
birlikte değerlendir
```

## Örnek 48 — Birden Fazla Alan Birlikte Benzersiz Olabilir mi?

```js
{
  unique: true,
}
```

## Örnek 49 — Birden Fazla Alan Birlikte Benzersiz Olabilir mi?

```text
bu alanların oluşturduğu
aynı kombinasyonu
ikinci kez kabul etme
```

## Örnek 50 — Örneklerle Görelim

```json
{
  "title": "Dune",
  "releaseYear": 1984
}
```

## Örnek 51 — Örneklerle Görelim

```json
{
  "title": "Dune",
  "releaseYear": 2021
}
```

## Örnek 52 — Örneklerle Görelim

```text
Dune + 1984
≠
Dune + 2021
```

## Örnek 53 — Örneklerle Görelim

```json
{
  "title": "Dune",
  "releaseYear": 2021
}
```

## Örnek 54 — Örneklerle Görelim

```text
Dune + 2021
↓
zaten var
↓
aynı kombinasyon tekrar ediyor
```

## Örnek 55 — Yazdığımız Index Kodunu Parçalara Ayıralım

```js
movieSchema.index(
  {
    title: 1,
    releaseYear: 1,
  },
  {
    unique: true,
  },
);
```

## Örnek 56 — Yazdığımız Index Kodunu Parçalara Ayıralım

```js
movieSchema.index(
```

## Örnek 57 — Yazdığımız Index Kodunu Parçalara Ayıralım

```text
Bu Schema için
bir MongoDB index'i tanımla.
```

## Örnek 58 — Yazdığımız Index Kodunu Parçalara Ayıralım

```js
{
  title: 1,
  releaseYear: 1,
}
```

## Örnek 59 — Yazdığımız Index Kodunu Parçalara Ayıralım

```text
title
+
releaseYear
```

## Örnek 60 — Yazdığımız Index Kodunu Parçalara Ayıralım

```text
title
```

## Örnek 61 — Yazdığımız Index Kodunu Parçalara Ayıralım

```text
title + releaseYear
```

## Örnek 62 — Yazdığımız Index Kodunu Parçalara Ayıralım

```text
("Dune", 1984)
("Dune", 2021)
("Arrival", 2016)
```

## Örnek 63 — Peki `1` Ne Demek?

```js
title: 1
```

## Örnek 64 — Peki `1` Ne Demek?

```text
title'ın değeri 1 olsun
```

## Örnek 65 — Peki `1` Ne Demek?

```text
title daha önemli
```

## Örnek 66 — Peki `1` Ne Demek?

```text
1
↓
ascending
↓
artan yön
```

## Örnek 67 — Peki `1` Ne Demek?

```js
releaseYear: 1
```

## Örnek 68 — Peki `1` Ne Demek?

```text
title ve releaseYear
aynı index'in parçaları
```

## Örnek 69 — Compound Index Mantığı

```text
title
+
releaseYear
```

## Örnek 70 — Compound Index Mantığı

```js
{
  unique: true,
}
```

## Örnek 71 — Compound Index Mantığı

```text
compound
↓
birden fazla alan aynı index içinde birlikte kullanılır

unique
↓
aynı alan kombinasyonunun tekrar kaydedilmesine izin verilmez
```

## Örnek 72 — unique: true Tam Olarak Neyi Benzersiz Yapıyor?

```text
title + releaseYear
```

## Örnek 73 — unique: true Tam Olarak Neyi Benzersiz Yapıyor?

```js
{
  unique: true,
}
```

## Örnek 74 — unique: true Tam Olarak Neyi Benzersiz Yapıyor?

```text
title + releaseYear
kombinasyonudur
```

## Örnek 75 — unique: true Tam Olarak Neyi Benzersiz Yapıyor?

```text
Dune + 1984
```

## Örnek 76 — unique: true Tam Olarak Neyi Benzersiz Yapıyor?

```text
Dune + 2021
```

## Örnek 77 — unique: true Tam Olarak Neyi Benzersiz Yapıyor?

```text
Dune + 2021
```

## Örnek 78 — En Önemli Nokta: unique Bir Validator Değildir

```text
required
min
max
enum
```

## Örnek 79 — En Önemli Nokta: unique Bir Validator Değildir

```text
voteAverage: 25
↓
max: 10
↓
ValidationError
```

## Örnek 80 — En Önemli Nokta: unique Bir Validator Değildir

```text
unique
```

## Örnek 81 — En Önemli Nokta: unique Bir Validator Değildir

```text
Mongoose validation
```

## Örnek 82 — En Önemli Nokta: unique Bir Validator Değildir

```text
unique index
```

## Örnek 83 — En Önemli Nokta: unique Bir Validator Değildir

```text
required
min
max
enum
↓
validator
```

## Örnek 84 — En Önemli Nokta: unique Bir Validator Değildir

```text
unique
↓
validator DEĞİL
↓
unique index tanımı
```

## Örnek 85 — Bunun Sonucunda Hata da Farklı Olur

```json
{
  "title": "",
  "releaseYear": 2021
}
```

## Örnek 86 — Bunun Sonucunda Hata da Farklı Olur

```text
ValidationError
```

## Örnek 87 — Bunun Sonucunda Hata da Farklı Olur

```text
Dune + 2021
```

## Örnek 88 — Bunun Sonucunda Hata da Farklı Olur

```text
aynı değer zaten var
```

## Örnek 89 — Bunun Sonucunda Hata da Farklı Olur

```text
duplicate key error
```

## Örnek 90 — Bunun Sonucunda Hata da Farklı Olur

```text
E11000 duplicate key error
```

## Örnek 91 — ValidationError Beklememeliyiz

```js
error.name === "ValidationError"
```

## Örnek 92 — ValidationError Beklememeliyiz

```text
duplicate key
↓
ValidationError değildir
```

## Örnek 93 — ValidationError Beklememeliyiz

```text
yanlış değer
↓
ValidationError
```

## Örnek 94 — ValidationError Beklememeliyiz

```text
unique index çakışması
↓
MongoDB duplicate key error
↓
code: 11000
```

## Örnek 95 — Duplicate Hatasını API'de Nasıl Karşılarız?

```text
errorHandler
```

## Örnek 96 — Duplicate Hatasını API'de Nasıl Karşılarız?

```text
beklenmeyen sunucu arızası
```

## Örnek 97 — Duplicate Hatasını API'de Nasıl Karşılarız?

```text
409 Conflict
```

## Örnek 98 — Duplicate Hatasını API'de Nasıl Karşılarız?

```js
if (error.code === 11000) {
  return res.status(409).json({
    message: "Bu kayıt zaten mevcut.",
  });
}
```

## Örnek 99 — Duplicate Hatasını API'de Nasıl Karşılarız?

```text
ValidationError
↓
400
```

## Örnek 100 — Duplicate Hatasını API'de Nasıl Karşılarız?

```text
duplicate key
↓
11000
↓
409
```

## Örnek 101 — Duplicate Hatasını API'de Nasıl Karşılarız?

```text
beklenmeyen teknik hata
↓
500
```

## Örnek 102 — title + releaseYear Kuralını Seçseydik Nasıl Görünürdü?

```text
aynı title
+
aynı releaseYear
↓
ikinci kez kaydedilemez
```

## Örnek 103 — title + releaseYear Kuralını Seçseydik Nasıl Görünürdü?

```js
movieSchema.index(
  {
    title: 1,
    releaseYear: 1,
  },
  {
    unique: true,
  },
);
```

## Örnek 104 — title + releaseYear Kuralını Seçseydik Nasıl Görünürdü?

```text
title + releaseYear
↓
birlikte unique
```

## Örnek 105 — title + releaseYear Kuralını Seçseydik Nasıl Görünürdü?

```text
title
↓
required
```

## Örnek 106 — title + releaseYear Kuralını Seçseydik Nasıl Görünürdü?

```text
releaseYear
↓
required değil
```

## Örnek 107 — title + releaseYear Kuralını Seçseydik Nasıl Görünürdü?

```json
{
  "title": "Dune"
}
```

## Örnek 108 — title + releaseYear Kuralını Seçseydik Nasıl Görünürdü?

```text
title + releaseYear
```

## Örnek 109 — Tek Bir Alan İçin unique Nasıl Görünür?

```js
email: {
  type: String,
  unique: true,
}
```

## Örnek 110 — Tek Bir Alan İçin unique Nasıl Görünür?

```text
email alanı için
unique index tanımla
```

## Örnek 111 — Tek Bir Alan İçin unique Nasıl Görünür?

```text
unique: true
↓
validator
```

## Örnek 112 — Index Oluşmadan unique Çalışır mı?

```js
unique: true
```

## Örnek 113 — Index Oluşmadan unique Çalışır mı?

```text
Mongoose her save() öncesi
duplicate kontrolü yapacak
```

## Örnek 114 — Index Oluşmadan unique Çalışır mı?

```text
unique index
```

## Örnek 115 — Index Oluşmadan unique Çalışır mı?

```text
duplicate kesin engellendi
```

## Örnek 116 — Index Oluşmadan unique Çalışır mı?

```text
Schema'daki unique tanımı
↓
MongoDB unique index'i oluşturulsun

MongoDB unique index'i
↓
tekrar eden değeri gerçekten engelle
```

## Örnek 117 — Mevcut Verilerde Duplicate Varsa Ne Olur?

```text
Dune + 2021
Dune + 2021
```

## Örnek 118 — Mevcut Verilerde Duplicate Varsa Ne Olur?

```text
title + releaseYear
↓
unique index
```

## Örnek 119 — Mevcut Verilerde Duplicate Varsa Ne Olur?

```text
Mevcut veride zaten tekrar var.
```

## Örnek 120 — Mevcut Verilerde Duplicate Varsa Ne Olur?

```text
collection'da şu anda ne var?
```

## Örnek 121 — Test Ederken Dikkat

```js
await Movie.init();
```

## Örnek 122 — Test Ederken Dikkat

```text
veritabanı yeni
↓
index yeni kuruluyor
↓
hemen duplicate kayıt deneniyor
```

## Örnek 123 — Test Ederken Dikkat

```js
await Movie.init();
```

## Örnek 124 — Baştaki Probleme Dönelim

```json
{
  "title": "Dune",
  "releaseYear": 2021
}
```

## Örnek 125 — Baştaki Probleme Dönelim

```json
{
  "title": "Dune",
  "releaseYear": 2021
}
```

## Örnek 126 — Baştaki Probleme Dönelim

```text
title + releaseYear
↓
unique index
```

## Örnek 127 — Baştaki Probleme Dönelim

```text
aynı kombinasyon
↓
ikinci kez ekleme
↓
duplicate key
↓
code 11000
↓
409 Conflict
```

## Örnek 128 — Baştaki Probleme Dönelim

```json
{
  "title": "Dune",
  "releaseYear": 1984
}
```

## Örnek 129 — Baştaki Probleme Dönelim

```text
Dune + 1984
≠
Dune + 2021
```

## Örnek 130 — 🧠 Akılda Kalsın

```text
MongoDB'de unique index
oluşturulmasını tanımlar
```

## Örnek 131 — 🧠 Akılda Kalsın

```text
ValidationError
```

## Örnek 132 — 🧠 Akılda Kalsın

```text
E11000 duplicate key error
```

## Örnek 133 — 🧠 Akılda Kalsın

```text
code: 11000
```

## Örnek 134 — 🧠 Akılda Kalsın

```js
email: {
  unique: true,
}
```

## Örnek 135 — 🧠 Akılda Kalsın

```text
Hangi değer gerçekten
tekrar etmemeli?
```

## Örnek 136 — Bölüm Özeti

```text
Dune — 2021
Dune — 2021
```

## Örnek 137 — Bölüm Özeti

```text
title
```

## Örnek 138 — Bölüm Özeti

```text
Dune — 1984
Dune — 2021
```

## Örnek 139 — Bölüm Özeti

```text
title + releaseYear
```

## Örnek 140 — Bölüm Özeti

```text
required / min / max / enum
↓
validator
```

## Örnek 141 — Bölüm Özeti

```text
unique
↓
validator değil
↓
MongoDB unique index
```

## Örnek 142 — Bölüm Özeti

```text
ValidationError
```

## Örnek 143 — Bölüm Özeti

```text
E11000
code: 11000
```

## Örnek 144 — Bölüm Özeti

```text
409 Conflict
```

## Örnek 145 — Sonraki Adım

```text
binlerce
yüz binlerce
milyonlarca Document
```
