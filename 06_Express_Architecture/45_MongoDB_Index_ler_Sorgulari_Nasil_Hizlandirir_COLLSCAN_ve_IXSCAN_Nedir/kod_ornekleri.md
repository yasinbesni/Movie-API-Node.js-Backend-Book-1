# Bölüm 45 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Aynı Sorgu, Farklı Miktarda İş

```js
Movie.find({
  title: "Dune",
  releaseYear: 2021,
});
```

## Örnek 2 — Aynı Sorgu, Farklı Miktarda İş

```text
10
↓
1.000
↓
100.000
↓
1.000.000
```

## Örnek 3 — Aynı Sorgu, Farklı Miktarda İş

```text
Dune — 2021
```

## Örnek 4 — Uygun Index Yoksa MongoDB Ne Yapar?

```text
title + releaseYear
```

## Örnek 5 — Uygun Index Yoksa MongoDB Ne Yapar?

```text
Document 1
↓
Arrival — 2016

Document 2
↓
Interstellar — 2014

Document 3
↓
Dune — 1984

Document 4
↓
Dune — 2021

Document 5
↓
Inception — 2010
```

## Örnek 6 — Uygun Index Yoksa MongoDB Ne Yapar?

```text
Dune — 2021
```

## Örnek 7 — Uygun Index Yoksa MongoDB Ne Yapar?

```text
Arrival — 2016
↓
eşleşmedi
```

## Örnek 8 — Uygun Index Yoksa MongoDB Ne Yapar?

```text
Interstellar — 2014
↓
eşleşmedi
```

## Örnek 9 — Uygun Index Yoksa MongoDB Ne Yapar?

```text
Dune — 1984
↓
yıl eşleşmedi
```

## Örnek 10 — Uygun Index Yoksa MongoDB Ne Yapar?

```text
Dune — 2021
↓
eşleşti
```

## Örnek 11 — Uygun Index Yoksa MongoDB Ne Yapar?

```js
find()
```

## Örnek 12 — Uygun Index Yoksa MongoDB Ne Yapar?

```text
ilk eşleşeni bul
```

## Örnek 13 — Uygun Index Yoksa MongoDB Ne Yapar?

```text
Document 5
↓
Inception — 2010
↓
eşleşmedi

collection sonu
↓
tarama tamamlandı
```

## Örnek 14 — Uygun Index Yoksa MongoDB Ne Yapar?

```text
1.000.000 Document
```

## Örnek 15 — Bunun Adı COLLSCAN

```text
COLLSCAN
```

## Örnek 16 — Bunun Adı COLLSCAN

```text
COLL
↓
Collection

SCAN
↓
Tarama
```

## Örnek 17 — Bunun Adı COLLSCAN

```text
COLLSCAN
↓
Collection'ı tara
```

## Örnek 18 — COLLSCAN Görmek Her Zaman Felaket mi?

```text
8 Document
```

## Örnek 19 — COLLSCAN Görmek Her Zaman Felaket mi?

```text
COLLSCAN gördüm
↓
uygulamam kötü
```

## Örnek 20 — Index İşin Neresine Giriyor?

```text
title + releaseYear
```

## Örnek 21 — Index İşin Neresine Giriyor?

```js
movieSchema.index({
  title: 1,
  releaseYear: 1,
});
```

## Örnek 22 — Index İşin Neresine Giriyor?

```text
uygun index varsa
arama nasıl değişebilir?
```

## Örnek 23 — Index İşin Neresine Giriyor?

```text
("Arrival", 2016)
↓
ilgili Document

("Dune", 1984)
↓
ilgili Document

("Dune", 2021)
↓
ilgili Document

("Inception", 2010)
↓
ilgili Document
```

## Örnek 24 — Index İşin Neresine Giriyor?

```text
("Dune", 2021)
```

## Örnek 25 — Index İşin Neresine Giriyor?

```text
("Dune", 2021)
↓
index'te eşleşen kayıt
↓
ilgili Document
```

## Örnek 26 — Index İşin Neresine Giriyor?

```text
uygun index yok
↓
collection'daki Document'ları tara
```

## Örnek 27 — Index İşin Neresine Giriyor?

```text
uygun index var ve kullanılıyor
↓
index üzerinden aramayı daralt
```

## Örnek 28 — Bunun Adı IXSCAN

```text
IXSCAN
```

## Örnek 29 — Bunun Adı IXSCAN

```text
IX
↓
Index

SCAN
↓
Tarama
```

## Örnek 30 — Bunun Adı IXSCAN

```text
IXSCAN
↓
Index'i tara
```

## Örnek 31 — Bunun Adı IXSCAN

```text
COLLSCAN
↓
Collection taraması
```

## Örnek 32 — Bunun Adı IXSCAN

```text
IXSCAN
↓
Index taraması
```

## Örnek 33 — IXSCAN Varsa MongoDB Document'ı Hiç Okumuyor mu?

```js
Movie.find({
  title: "Dune",
  releaseYear: 2021,
});
```

## Örnek 34 — 2. FETCH: Eşleşen Belgeyi Okumak

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 35 — Peki MongoDB'nin Hangi Yolu Seçtiğini Nasıl Anlayacağız?

```text
explain()
```

## Örnek 36 — Peki MongoDB'nin Hangi Yolu Seçtiğini Nasıl Anlayacağız?

```js
.explain("executionStats")
```

## Örnek 37 — Bunu Mevcut Projemizde Nerede Deneyebiliriz?

```text
GET /movies
↓
movies Router
↓
getMovies Controller
```

## Örnek 38 — Bunu Mevcut Projemizde Nerede Deneyebiliriz?

```text
src/controllers/movies.js
```

## Örnek 39 — Bunu Mevcut Projemizde Nerede Deneyebiliriz?

```js
const movies = await Movie.find({});
```

## Örnek 40 — Bunu Mevcut Projemizde Nerede Deneyebiliriz?

```js
export const getMovies = async (req, res) => {
  const stats = await Movie.find({
    title: "Dune",
    releaseYear: 2021,
  }).explain("executionStats");

  res.status(200).json(stats);
};
```

## Örnek 41 — Bunu Mevcut Projemizde Nerede Deneyebiliriz?

```text
GET /movies
```

## Örnek 42 — Bunu Mevcut Projemizde Nerede Deneyebiliriz?

```text
MongoDB bu sorguyu nasıl çalıştırdı?
```

## Örnek 43 — Bunu Mevcut Projemizde Nerede Deneyebiliriz?

```js
export const getMovies = async (req, res) => {
  const movies = await Movie.find({});

  res.status(200).json({
    message: "Filmler getirildi.",
    data: movies,
  });
};
```

## Örnek 44 — explain() Çıktısı Büyük Görünebilir

```text
COLLSCAN
IXSCAN
FETCH
nReturned
totalDocsExamined
totalKeysExamined
```

## Örnek 45 — explain() Çıktısı Büyük Görünebilir

```json
{
  "stage": "FETCH",
  "inputStage": {
    "stage": "IXSCAN"
  }
}
```

## Örnek 46 — nReturned Ne Söylüyor?

```text
nReturned
```

## Örnek 47 — nReturned Ne Söylüyor?

```text
nReturned: 1
```

## Örnek 48 — nReturned Ne Söylüyor?

```text
1 sonuç döndü
```

## Örnek 49 — totalDocsExamined Ne Söylüyor?

```text
totalDocsExamined
```

## Örnek 50 — totalDocsExamined Ne Söylüyor?

```text
nReturned: 1
totalDocsExamined: 1
```

## Örnek 51 — totalDocsExamined Ne Söylüyor?

```text
nReturned: 1
totalDocsExamined: 100000
```

## Örnek 52 — totalDocsExamined Ne Söylüyor?

```text
1 film
```

## Örnek 53 — totalDocsExamined Ne Söylüyor?

```text
1 sonuç
↓
100.000 Document incelemesi
```

## Örnek 54 — totalKeysExamined Ne Söylüyor?

```text
totalKeysExamined
```

## Örnek 55 — totalKeysExamined Ne Söylüyor?

```text
key
```

## Örnek 56 — totalKeysExamined Ne Söylüyor?

```text
("Dune", 2021)
```

## Örnek 57 — totalKeysExamined Ne Söylüyor?

```text
totalKeysExamined
```

## Örnek 58 — Senaryo A

```text
plan
↓
COLLSCAN

nReturned
↓
1

totalDocsExamined
↓
100000
```

## Örnek 59 — Senaryo A

```text
1 sonuç döndü
↓
ama çok sayıda Document incelendi
```

## Örnek 60 — Senaryo B

```text
plan
↓
IXSCAN + FETCH

nReturned
↓
1

totalKeysExamined
↓
1

totalDocsExamined
↓
1
```

## Örnek 61 — Senaryo B

```text
1 sonuç döndü
↓
index aramayı ciddi biçimde daralttı
```

## Örnek 62 — Senaryo B

```text
ideal sayı
```

## Örnek 63 — Index Varsa MongoDB Onu Kesin Kullanır mı?

```text
Bu sorguda mutlaka
bu index'i kullan.
```

## Örnek 64 — Index Varsa MongoDB Onu Kesin Kullanır mı?

```text
query planner
```

## Örnek 65 — Index Varsa MongoDB Onu Kesin Kullanır mı?

```text
sorgu planlayıcısı
```

## Örnek 66 — Index Varsa MongoDB Onu Kesin Kullanır mı?

```text
Sorgu geldi
↓
hangi yollar kullanılabilir?
↓
uygun planı seç
↓
sorguyu çalıştır
```

## Örnek 67 — Index Varsa MongoDB Onu Kesin Kullanır mı?

```text
Index var
↓
kesin IXSCAN
```

## Örnek 68 — Index Varsa MongoDB Onu Kesin Kullanır mı?

```text
tahmin etmek
```

## Örnek 69 — Index Varsa MongoDB Onu Kesin Kullanır mı?

```text
gerçekte ne olduğunu görmek
```

## Örnek 70 — Compound Index'te Alan Sırası Neden Önemliydi?

```js
{
  title: 1,
  releaseYear: 1,
}
```

## Örnek 71 — Compound Index'te Alan Sırası Neden Önemliydi?

```text
1. title
2. releaseYear
```

## Örnek 72 — Yalnızca title

```js
Movie.find({
  title: "Dune",
});
```

## Örnek 73 — Yalnızca title

```text
title
```

## Örnek 74 — title + releaseYear

```js
Movie.find({
  title: "Dune",
  releaseYear: 2021,
});
```

## Örnek 75 — title + releaseYear

```text
title
↓
releaseYear
```

## Örnek 76 — Yalnızca releaseYear

```js
Movie.find({
  releaseYear: 2021,
});
```

## Örnek 77 — Yalnızca releaseYear

```text
releaseYear
```

## Örnek 78 — Yalnızca releaseYear

```text
title
↓
releaseYear
```

## Örnek 79 — Yalnızca releaseYear

```text
compound index
↓
soldan başlar
```

## Örnek 80 — Yalnızca releaseYear

```text
title
```

## Örnek 81 — Yalnızca releaseYear

```text
title + releaseYear
```

## Örnek 82 — Yalnızca releaseYear

```text
releaseYear
```

## Örnek 83 — "O Zaman Her Alana Index Ekleyelim"

```text
title
↓
index

releaseYear
↓
index

voteAverage
↓
index

createdAt
↓
index

her alan
↓
index
```

## Örnek 84 — "O Zaman Her Alana Index Ekleyelim"

```text
INSERT
↓
Document'ı kaydet
↓
ilgili index'leri güncelle
```

## Örnek 85 — "O Zaman Her Alana Index Ekleyelim"

```text
index
↓
okumaları hızlandırabilir
```

## Örnek 86 — "O Zaman Her Alana Index Ekleyelim"

```text
index
↓
yazma sırasında ek iş
+
ek depolama kullanımı
```

## Örnek 87 — Hangi Index'i Eklemeliyiz?

```text
Schema'da hangi alanlar var?
```

## Örnek 88 — Hangi Index'i Eklemeliyiz?

```js
Movie.find({
  title: "Dune",
  releaseYear: 2021,
});
```

## Örnek 89 — Hangi Index'i Eklemeliyiz?

```text
title + releaseYear
```

## Örnek 90 — Hangi Index'i Eklemeliyiz?

```js
Movie.find({
  voteAverage: {
    $gte: 8,
  },
});
```

## Örnek 91 — Hangi Index'i Eklemeliyiz?

```text
voteAverage
↓
Kontrol edilecek alan

$gte
↓
Büyük veya eşit

8
↓
Karşılaştırılacak değer
```

## Örnek 92 — Hangi Index'i Eklemeliyiz?

```text
title + releaseYear
```

## Örnek 93 — Hangi Index'i Eklemeliyiz?

```text
field listesi
```

## Örnek 94 — Hangi Index'i Eklemeliyiz?

```text
gerçek sorgular
```

## Örnek 95 — Baştaki Soruya Dönelim

```text
Sorgu
↓
COLLSCAN
↓
Collection'ı tara
```

## Örnek 96 — Baştaki Soruya Dönelim

```text
Sorgu
↓
IXSCAN
↓
Index üzerinden aramayı daralt
↓
gerekirse FETCH
↓
Document'ı getir
```

## Örnek 97 — Baştaki Soruya Dönelim

```text
MongoDB hangisini yaptı?
```

## Örnek 98 — Baştaki Soruya Dönelim

```js
.explain("executionStats")
```

## Örnek 99 — 🧠 Akılda Kalsın

```text
COLLSCAN
↓
Collection Scan
↓
Collection'ı tara
```

## Örnek 100 — 🧠 Akılda Kalsın

```text
IXSCAN
↓
Index Scan
↓
Index'i tara
```

## Örnek 101 — 🧠 Akılda Kalsın

```text
FETCH
↓
Gerçek Document'ı getir
```

## Örnek 102 — 🧠 Akılda Kalsın

```text
MongoDB bu sorguyu
nasıl çalıştırdı?
```

## Örnek 103 — 🧠 Akılda Kalsın

```text
nReturned
↓
kaç sonuç döndü?
```

## Örnek 104 — 🧠 Akılda Kalsın

```text
totalDocsExamined
↓
kaç Document incelendi?
```

## Örnek 105 — 🧠 Akılda Kalsın

```text
totalKeysExamined
↓
kaç index anahtarı incelendi?
```

## Örnek 106 — Bölüm Özeti

```text
COLLSCAN
```

## Örnek 107 — Bölüm Özeti

```text
IXSCAN
```

## Örnek 108 — Bölüm Özeti

```text
IXSCAN
↓
FETCH
```

## Örnek 109 — Bölüm Özeti

```text
GET /movies
```

## Örnek 110 — Bölüm Özeti

```js
.explain("executionStats")
```

## Örnek 111 — Bölüm Özeti

```text
kaç sonuç döndü?
```

## Örnek 112 — Bölüm Özeti

```text
MongoDB ne kadar iş yaptı?
```

## Örnek 113 — Bölüm Özeti

```text
{ title, releaseYear }

title
↓
prefix

title + releaseYear
↓
prefix

yalnız releaseYear
↓
prefix değil
```

## Örnek 114 — Bölüm Özeti

```text
her field'a index
```

## Örnek 115 — Bölüm Özeti

```text
gerçek ve sık kullanılan sorgulara
uygun index
```

## Örnek 116 — Sonraki Adım

```text
alan sırası
```

## Örnek 117 — Sonraki Adım

```text
en yüksek puan
↓
en düşük puan
```

## Örnek 118 — Sonraki Adım

```text
en yeni film
↓
en eski film
```
