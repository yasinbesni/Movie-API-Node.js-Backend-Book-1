# Bölüm 47 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — 10.000 Filmi Tek Response İçinde mi Göndereceğiz?

```js
Movie.find({}).sort({
  voteAverage: -1,
  releaseYear: -1,
  _id: 1,
});
```

## Örnek 2 — 10.000 Filmi Tek Response İçinde mi Göndereceğiz?

```text
önce yüksek puan
↓
eşitse daha yeni yıl
↓
o da eşitse _id
```

## Örnek 3 — 10.000 Filmi Tek Response İçinde mi Göndereceğiz?

```text
10 film
↓
100 film
↓
1.000 film
↓
10.000 film
```

## Örnek 4 — 10.000 Filmi Tek Response İçinde mi Göndereceğiz?

```text
10.000 filmi
tek Response içinde
```

## Örnek 5 — 10.000 Filmi Tek Response İçinde mi Göndereceğiz?

```text
10 film
```

## Örnek 6 — 10.000 Filmi Tek Response İçinde mi Göndereceğiz?

```text
limit()
```

## Örnek 7 — limit() Ne Yapar?

```js
const movies = await Movie.find({})
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .limit(10);
```

## Örnek 8 — limit() Ne Yapar?

```js
.limit(10)
```

## Örnek 9 — limit() Ne Yapar?

```text
en fazla
10 Document döndür
```

## Örnek 10 — limit() Ne Yapar?

```text
10.000 film
```

## Örnek 11 — limit() Ne Yapar?

```text
10 film
```

## Örnek 12 — Ama Hangi 10 Film?

```text
en yüksek puanlı
ilk 10 film
```

## Örnek 13 — Ama Hangi 10 Film?

```text
hangi sırayı istediğimizi
```

## Örnek 14 — Ama Hangi 10 Film?

```text
en fazla kaç tane
```

## Örnek 15 — Ama Hangi 10 Film?

```js
Movie.find({})
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .limit(10);
```

## Örnek 16 — Ama Hangi 10 Film?

```text
filmleri istediğim sıraya göre düşün
↓
bu sıradan en fazla 10 tane döndür
```

## Örnek 17 — Ama Hangi 10 Film?

```text
sort()
↓
hangi sırayla?
```

## Örnek 18 — Ama Hangi 10 Film?

```text
limit()
↓
kaç tane?
```

## Örnek 19 — İlk 10 Geldi. Peki Sonraki 10?

```text
1 – 10
```

## Örnek 20 — İlk 10 Geldi. Peki Sonraki 10?

```text
11 – 20
```

## Örnek 21 — İlk 10 Geldi. Peki Sonraki 10?

```text
10 tane getir
```

## Örnek 22 — İlk 10 Geldi. Peki Sonraki 10?

```text
skip()
```

## Örnek 23 — skip() Ne Yapar?

```js
const movies = await Movie.find({})
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .skip(10)
  .limit(10);
```

## Örnek 24 — skip() Ne Yapar?

```js
.skip(10)
```

## Örnek 25 — skip() Ne Yapar?

```text
ilk 10 sonucu geç
```

## Örnek 26 — skip() Ne Yapar?

```js
.limit(10)
```

## Örnek 27 — skip() Ne Yapar?

```text
en fazla 10 sonuç döndür
```

## Örnek 28 — skip() Ne Yapar?

```text
sıralı sonuçlar
↓
ilk 10'u geç
↓
sonraki 10'u al
```

## Örnek 29 — skip() Ne Yapar?

```text
pagination
```

## Örnek 30 — skip() Ne Yapar?

```text
sayfalama
```

## Örnek 31 — İlk Üç Sayfada skip Nasıl Değişir?

```text
10 film
```

## Örnek 32 — İlk Üç Sayfada skip Nasıl Değişir?

```text
1. sayfa
↓
skip 0
↓
1 – 10
```

## Örnek 33 — İlk Üç Sayfada skip Nasıl Değişir?

```text
2. sayfa
↓
skip 10
↓
11 – 20
```

## Örnek 34 — İlk Üç Sayfada skip Nasıl Değişir?

```text
3. sayfa
↓
skip 20
↓
21 – 30
```

## Örnek 35 — İlk Üç Sayfada skip Nasıl Değişir?

```text
1. sayfa → 0 atla
2. sayfa → 10 atla
3. sayfa → 20 atla
```

## Örnek 36 — skip Değerini Nasıl Hesaplarız?

```text
10 film
```

## Örnek 37 — skip Değerini Nasıl Hesaplarız?

```text
2 sayfa
```

## Örnek 38 — skip Değerini Nasıl Hesaplarız?

```text
2 × 10
↓
20 film
```

## Örnek 39 — skip Değerini Nasıl Hesaplarız?

```text
skip = (page - 1) × limit
```

## Örnek 40 — skip Değerini Nasıl Hesaplarız?

```text
page = 3
limit = 10
```

## Örnek 41 — skip Değerini Nasıl Hesaplarız?

```text
skip
↓
(3 - 1) × 10
↓
20
```

## Örnek 42 — skip Değerini Nasıl Hesaplarız?

```js
const page = 3;
const limit = 10;

const skip = (page - 1) * limit;
```

## Örnek 43 — Hesabı Sorguya Bağlayalım

```js
const page = 3;
const limit = 10;

const skip = (page - 1) * limit;

const movies = await Movie.find({})
  .sort({
    voteAverage: -1,
    releaseYear: -1,
    _id: 1,
  })
  .skip(skip)
  .limit(limit);
```

## Örnek 44 — Hesabı Sorguya Bağlayalım

```text
page
↓
hangi sayfa?
```

## Örnek 45 — Hesabı Sorguya Bağlayalım

```text
limit
↓
bir sayfada kaç film?
```

## Örnek 46 — Hesabı Sorguya Bağlayalım

```text
skip
↓
o sayfaya ulaşmadan önce
kaç film geçilecek?
```

## Örnek 47 — Hesabı Sorguya Bağlayalım

```text
sort()
↓
hangi sırayla?
```

## Örnek 48 — Hesabı Sorguya Bağlayalım

```text
skip()
↓
nereden başla?
```

## Örnek 49 — Hesabı Sorguya Bağlayalım

```text
limit()
↓
kaç tane getir?
```

## Örnek 50 — Neden 46. Bölümde _id Ekledik?

```js
.sort({
  voteAverage: -1,
  releaseYear: -1,
  _id: 1,
})
```

## Örnek 51 — Neden 46. Bölümde _id Ekledik?

```text
Film A
↓
voteAverage: 8.3
releaseYear: 2021
```

## Örnek 52 — Neden 46. Bölümde _id Ekledik?

```text
Film B
↓
voteAverage: 8.3
releaseYear: 2021
```

## Örnek 53 — Neden 46. Bölümde _id Ekledik?

```text
voteAverage
+
releaseYear
```

## Örnek 54 — Neden 46. Bölümde _id Ekledik?

```text
1. sayfa
↓
ilk 10

2. sayfa
↓
sonraki 10
```

## Örnek 55 — Neden 46. Bölümde _id Ekledik?

```text
_id
```

## Örnek 56 — Neden 46. Bölümde _id Ekledik?

```text
puan eşit
↓
yıla bak

yıl da eşit
↓
_id'ye bak
```

## Örnek 57 — Neden 46. Bölümde _id Ekledik?

```text
_id ile tutarlı sort
```

## Örnek 58 — Değişken ile Query Metodu Aynı Şey Değil

```js
const limit = 10;
const skip = (page - 1) * limit;

Movie.find({})
  .skip(skip)
  .limit(limit);
```

## Örnek 59 — Değişken ile Query Metodu Aynı Şey Değil

```text
limit
```

## Örnek 60 — Değişken ile Query Metodu Aynı Şey Değil

```text
.limit()
```

## Örnek 61 — Değişken ile Query Metodu Aynı Şey Değil

```text
limit
↓
JavaScript değişkeni
↓
örneğin 10 değerini tutar
```

## Örnek 62 — Değişken ile Query Metodu Aynı Şey Değil

```text
.limit()
↓
Mongoose Query metodu
↓
dönecek Document sayısını sınırlar
```

## Örnek 63 — Değişken ile Query Metodu Aynı Şey Değil

```text
skip
↓
hesapladığımız sayı
```

## Örnek 64 — Değişken ile Query Metodu Aynı Şey Değil

```text
.skip()
↓
Mongoose Query metodu
↓
o kadar sonucu atlar
```

## Örnek 65 — Değişken ile Query Metodu Aynı Şey Değil

```text
skip = 20
```

## Örnek 66 — Değişken ile Query Metodu Aynı Şey Değil

```js
.skip(skip)
```

## Örnek 67 — Değişken ile Query Metodu Aynı Şey Değil

```js
.skip(20)
```

## Örnek 68 — skip() ile limit() Hangi Sırada Yazılmalı?

```js
.sort(...)
.skip(skip)
.limit(limit)
```

## Örnek 69 — skip() ile limit() Hangi Sırada Yazılmalı?

```text
sırayı belirle
↓
öncekileri geç
↓
gereken kadarını al
```

## Örnek 70 — skip() ile limit() Hangi Sırada Yazılmalı?

```js
.skip(10)
.limit(10)
```

## Örnek 71 — skip() ile limit() Hangi Sırada Yazılmalı?

```js
.limit(10)
.skip(10)
```

## Örnek 72 — skip() ile limit() Hangi Sırada Yazılmalı?

```js
.sort(...)
.skip(...)
.limit(...)
```

## Örnek 73 — Mevcut Controller'a page Değerini Hemen Ekliyor muyuz?

```text
sort()
skip()
limit()
```

## Örnek 74 — Mevcut Controller'a page Değerini Hemen Ekliyor muyuz?

```js
const page = 3;
const limit = 10;
```

## Örnek 75 — Mevcut Controller'a page Değerini Hemen Ekliyor muyuz?

```text
hangi sayfayı istediğini
```

## Örnek 76 — Peki skip Çok Büyürse?

```text
1. sayfa
↓
skip 0

2. sayfa
↓
skip 10

100. sayfa
↓
skip 990
```

## Örnek 77 — Peki skip Çok Büyürse?

```text
skip 100000
```

## Örnek 78 — Peki skip Çok Büyürse?

```text
page
+
skip
+
limit
```

## Örnek 79 — Neden Bütün Veriyi Tek Seferde Göndermiyoruz?

```text
MongoDB
↓
çok fazla Document getirir
```

## Örnek 80 — Neden Bütün Veriyi Tek Seferde Göndermiyoruz?

```text
Backend
↓
çok fazla veriyi işler
```

## Örnek 81 — Neden Bütün Veriyi Tek Seferde Göndermiyoruz?

```text
Network
↓
daha büyük Response taşır
```

## Örnek 82 — Neden Bütün Veriyi Tek Seferde Göndermiyoruz?

```text
Frontend
↓
kullanıcının aynı anda
görmeyeceği veriyi de alır
```

## Örnek 83 — Neden Bütün Veriyi Tek Seferde Göndermiyoruz?

```text
1 2 3 4 5
```

## Örnek 84 — Neden Bütün Veriyi Tek Seferde Göndermiyoruz?

```text
büyük sonuç kümesi
↓
ihtiyaç duyulan parçayı getir
```

## Örnek 85 — 🧠 Akılda Kalsın

```text
en fazla kaç Document dönecek?
```

## Örnek 86 — 🧠 Akılda Kalsın

```text
kaç Document atlanacak?
```

## Örnek 87 — 🧠 Akılda Kalsın

```text
skip = (page - 1) × limit
```

## Örnek 88 — 🧠 Akılda Kalsın

```text
page = 4
limit = 10
```

## Örnek 89 — 🧠 Akılda Kalsın

```text
skip
↓
30
```

## Örnek 90 — 🧠 Akılda Kalsın

```text
sort()
↓
hangi sırayla?
```

## Örnek 91 — 🧠 Akılda Kalsın

```text
skip()
↓
nereden başla?
```

## Örnek 92 — 🧠 Akılda Kalsın

```text
limit()
↓
kaç tane getir?
```

## Örnek 93 — Sonraki Adım

```js
const page = 3;
const limit = 10;
```

## Örnek 94 — Sonraki Adım

```text
2. sayfayı getir
```

## Örnek 95 — Sonraki Adım

```text
sayfada 20 film göster
```

## Örnek 96 — Sonraki Adım

```text
page
limit
```
