# Bölüm 40 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Türü Doğru, Değeri Geçersiz Veri

```text
Request
↓
Router
↓
Controller
↓
beklenmeyen hata
↓
errorHandler
↓
500 Response
```

## Örnek 2 — Türü Doğru, Değeri Geçersiz Veri

```text
sunucu çöktü
```

## Örnek 3 — Türü Doğru, Değeri Geçersiz Veri

```text
gelen verinin kendisi yanlıştır
```

## Örnek 4 — Türü Doğru, Değeri Geçersiz Veri

```http
POST /movies
```

## Örnek 5 — Türü Doğru, Değeri Geçersiz Veri

```json
{
  "title": "",
  "releaseYear": 1800,
  "voteAverage": 25
}
```

## Örnek 6 — Türü Doğru, Değeri Geçersiz Veri

```text
title
↓
boş

releaseYear
↓
1800

voteAverage
↓
25
```

## Örnek 7 — Türü Doğru, Değeri Geçersiz Veri

```text
String
Number
Number
```

## Örnek 8 — Türü Doğru, Değeri Geçersiz Veri

```text
Bu alan String mi?
Bu alan Number mı?
```

## Örnek 9 — Türü Doğru, Değeri Geçersiz Veri

```text
Bu değer KABUL EDİLEBİLİR mi?
```

## Örnek 10 — Validation Ne Demek?

```text
veriyi kurallara göre kontrol etmek
```

## Örnek 11 — Validation Ne Demek?

```text
0'dan küçük olamaz
10'dan büyük olamaz
```

## Örnek 12 — Validation Ne Demek?

```text
8.3
↓
geçerli
```

## Örnek 13 — Validation Ne Demek?

```text
25
↓
geçersiz
```

## Örnek 14 — Validation Ne Demek?

```text
veri geldi
↓
kurallara uyuyor mu?
↓
evet → devam et
hayır → kabul etme
```

## Örnek 15 — Bu Kuralları Nerede Yazacağız?

```text
src/db/models/movie.js
```

## Örnek 16 — Bu Kuralları Nerede Yazacağız?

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

## Örnek 17 — Bu Kuralları Nerede Yazacağız?

```js
required: true
```

## Örnek 18 — Bu Kuralları Nerede Yazacağız?

```text
title alanı zorunlu
```

## Örnek 19 — Bu Kuralları Nerede Yazacağız?

```text
required
↓
Mongoose validator
```

## Örnek 20 — Validator Nedir?

```text
validator
```

## Örnek 21 — Validator Nedir?

```js
title: {
  type: String,
  required: true,
}
```

## Örnek 22 — Validator Nedir?

```text
type: String
↓
bu alanın türü ne?
```

## Örnek 23 — Validator Nedir?

```text
required: true
↓
bu alan zorunlu mu?
```

## Örnek 24 — Validator Nedir?

```text
type
↓
VERİNİN TÜRÜ
```

## Örnek 25 — Validator Nedir?

```text
validator
↓
VERİNİN KURALI
```

## Örnek 26 — Önce title Alanını Deneyelim

```js
title: {
  type: String,
  required: true,
}
```

## Örnek 27 — Önce title Alanını Deneyelim

```http
POST /movies
```

## Örnek 28 — Önce title Alanını Deneyelim

```json
{
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 29 — Önce title Alanını Deneyelim

```text
title
↓
hiç gönderilmedi
```

## Örnek 30 — Önce title Alanını Deneyelim

```js
required: true
```

## Örnek 31 — Önce title Alanını Deneyelim

```text
new Movie(...)
↓
movie.save()
↓
Mongoose validation
↓
title var mı?
↓
hayır
↓
validation başarısız
```

## Örnek 32 — Validation Ne Zaman Çalışıyor?

```js
const movie = new Movie({
  title,
  releaseYear,
  voteAverage,
});

await movie.save();
```

## Örnek 33 — Validation Ne Zaman Çalışıyor?

```text
new Movie(...)
↓
Document oluştu
↓
save()
↓
validation
↓
kurallar geçerli mi?
```

## Örnek 34 — Validation Ne Zaman Çalışıyor?

```text
evet
```

## Örnek 35 — Validation Ne Zaman Çalışıyor?

```text
MongoDB'ye kaydet
```

## Örnek 36 — Validation Ne Zaman Çalışıyor?

```text
hayır
```

## Örnek 37 — Validation Ne Zaman Çalışıyor?

```text
save() başarısız olur
↓
Promise reddedilir
```

## Örnek 38 — Doğrulama Hatasının Merkezi İşleyiciye Ulaşması

```js
await movie.save();
```

## Örnek 39 — releaseYear İçin Bir Alt Sınır Koyalım

```js
releaseYear: {
  type: Number,
}
```

## Örnek 40 — releaseYear İçin Bir Alt Sınır Koyalım

```json
{
  "releaseYear": 1800
}
```

## Örnek 41 — releaseYear İçin Bir Alt Sınır Koyalım

```js
releaseYear: {
  type: Number,
  min: 1888,
}
```

## Örnek 42 — releaseYear İçin Bir Alt Sınır Koyalım

```js
min: 1888
```

## Örnek 43 — releaseYear İçin Bir Alt Sınır Koyalım

```text
releaseYear
↓
1888'den küçük olamaz
```

## Örnek 44 — releaseYear İçin Bir Alt Sınır Koyalım

```text
2021
↓
geçerli
```

## Örnek 45 — releaseYear İçin Bir Alt Sınır Koyalım

```text
1800
↓
geçersiz
```

## Örnek 46 — voteAverage İçin Hem min Hem max Kullanalım

```text
0 ile 10 arasında
```

## Örnek 47 — voteAverage İçin Hem min Hem max Kullanalım

```js
voteAverage: {
  type: Number,
}
```

## Örnek 48 — voteAverage İçin Hem min Hem max Kullanalım

```js
voteAverage: {
  type: Number,
  min: 0,
  max: 10,
}
```

## Örnek 49 — voteAverage İçin Hem min Hem max Kullanalım

```text
8.3
↓
geçerli
```

## Örnek 50 — voteAverage İçin Hem min Hem max Kullanalım

```text
0
↓
geçerli
```

## Örnek 51 — voteAverage İçin Hem min Hem max Kullanalım

```text
10
↓
geçerli
```

## Örnek 52 — voteAverage İçin Hem min Hem max Kullanalım

```text
-2
↓
geçersiz
```

## Örnek 53 — voteAverage İçin Hem min Hem max Kullanalım

```text
25
↓
geçersiz
```

## Örnek 54 — voteAverage İçin Hem min Hem max Kullanalım

```text
min: 0
↓
en küçük değer
```

## Örnek 55 — voteAverage İçin Hem min Hem max Kullanalım

```text
max: 10
↓
en büyük değer
```

## Örnek 56 — Movie Schema'mızın Yeni Hâli

```text
src/db/models/movie.js
```

## Örnek 57 — Movie Schema'mızın Yeni Hâli

```js
const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  releaseYear: {
    type: Number,
    min: 1888,
  },
  voteAverage: {
    type: Number,
    min: 0,
    max: 10,
  },
});
```

## Örnek 58 — Movie Schema'mızın Yeni Hâli

```js
export const Movie =
  mongoose.models.Movie ||
  mongoose.model("Movie", movieSchema);
```

## Örnek 59 — Movie Schema'mızın Yeni Hâli

```text
title
↓
String
+
zorunlu

releaseYear
↓
Number
+
en az 1888

voteAverage
↓
Number
+
0 ile 10 arasında
```

## Örnek 60 — Şimdi Baştaki Kötü Veriyi Tekrar Gönderelim

```http
POST /movies
```

## Örnek 61 — Şimdi Baştaki Kötü Veriyi Tekrar Gönderelim

```json
{
  "title": "",
  "releaseYear": 1800,
  "voteAverage": 25
}
```

## Örnek 62 — Şimdi Baştaki Kötü Veriyi Tekrar Gönderelim

```text
title
↓
required

releaseYear
↓
min 1888

voteAverage
↓
min 0
max 10
```

## Örnek 63 — Şimdi Baştaki Kötü Veriyi Tekrar Gönderelim

```text
title boş
↓
uygun değil

releaseYear 1800
↓
1888'den küçük
↓
uygun değil

voteAverage 25
↓
10'dan büyük
↓
uygun değil
```

## Örnek 64 — Şimdi Baştaki Kötü Veriyi Tekrar Gönderelim

```text
validation başarısız
↓
save() başarısız
↓
MongoDB'ye kayıt yok
```

## Örnek 65 — Boş Başlık ve Boşluklardan Oluşan Başlık

```js
required: true
```

## Örnek 66 — Boş Başlık ve Boşluklardan Oluşan Başlık

```json
{
  "title": ""
}
```

## Örnek 67 — Boş Başlık ve Boşluklardan Oluşan Başlık

```json
{
  "title": "   "
}
```

## Örnek 68 — Boş Başlık ve Boşluklardan Oluşan Başlık

```text
title hiç yok
veya boş String
↓
required başarısız
```

## Örnek 69 — Mevcut Doğrulama Yanıtını Geliştirmek

```js
if (error.name === "ValidationError") {
  return res.status(400).json({
    message: "Film bilgileri geçerli değil. Başlığı ve sayısal alanları kontrol edin.",
  });
}
```

## Örnek 70 — Validation Hatasını Nasıl Tanıyacağız?

```js
error.name
```

## Örnek 71 — Validation Hatasını Nasıl Tanıyacağız?

```text
ValidationError
```

## Örnek 72 — Validation Hatasını Nasıl Tanıyacağız?

```js
if (error.name === "ValidationError") {
  return res.status(400).json({
    message: "Gönderilen film bilgileri geçersiz.",
  });
}
```

## Örnek 73 — Validation Hatasını Nasıl Tanıyacağız?

```text
hatanın adı
ValidationError mı?
↓
evet
↓
gönderilen veri geçersiz
```

## Örnek 74 — Genel Hata Mesajını Hazırlamak

```js
if (error.name === "ValidationError") {
  return res.status(400).json({
    message: "Gönderilen film bilgileri geçersiz.",
  });
}
```

## Örnek 75 — 400 ile 500 Arasındaki Fark Artık Daha Net

```text
KULLANICI GEÇERSİZ VERİ GÖNDERDİ
↓
400
```

## Örnek 76 — 400 ile 500 Arasındaki Fark Artık Daha Net

```text
SUNUCUDA BEKLENMEYEN TEKNİK HATA
↓
500
```

## Örnek 77 — 400 ile 500 Arasındaki Fark Artık Daha Net

```json
{
  "voteAverage": 25
}
```

## Örnek 78 — 400 ile 500 Arasındaki Fark Artık Daha Net

```text
400
```

## Örnek 79 — 400 ile 500 Arasındaki Fark Artık Daha Net

```text
500
```

## Örnek 80 — Kullanıcı Hangi Alanın Hatalı Olduğunu Nasıl Anlayacak?

```json
{
  "message": "Gönderilen film bilgileri geçersiz."
}
```

## Örnek 81 — Kullanıcı Hangi Alanın Hatalı Olduğunu Nasıl Anlayacak?

```js
error.errors
```

## Örnek 82 — Kullanıcı Hangi Alanın Hatalı Olduğunu Nasıl Anlayacak?

```text
title
releaseYear
voteAverage
```

## Örnek 83 — Validator'lara Kendi Hata Mesajımızı Verebilir miyiz?

```js
required: true
```

## Örnek 84 — Validator'lara Kendi Hata Mesajımızı Verebilir miyiz?

```js
required: [
  true,
  "Film adı zorunludur.",
]
```

## Örnek 85 — Validator'lara Kendi Hata Mesajımızı Verebilir miyiz?

```text
true
↓
kural aktif
```

## Örnek 86 — Validator'lara Kendi Hata Mesajımızı Verebilir miyiz?

```text
"Film adı zorunludur."
↓
kural bozulursa hata mesajı
```

## Örnek 87 — Schema'yı Daha Anlaşılır Hata Mesajlarıyla Güncelleyelim

```text
src/db/models/movie.js
```

## Örnek 88 — Schema'yı Daha Anlaşılır Hata Mesajlarıyla Güncelleyelim

```js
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
```

## Örnek 89 — Schema'yı Daha Anlaşılır Hata Mesajlarıyla Güncelleyelim

```text
voteAverage = 25
↓
max kuralı bozuldu
↓
"Film puanı 10'dan büyük olamaz."
```

## Örnek 90 — Hata Mesajlarını Response'a Ekleyelim

```js
error.errors
```

## Örnek 91 — Hata Mesajlarını Response'a Ekleyelim

```js
Object.values(error.errors)
```

## Örnek 92 — Hata Mesajlarını Response'a Ekleyelim

```js
.map((item) => item.message)
```

## Örnek 93 — Hata Mesajlarını Response'a Ekleyelim

```text
error.errors
↓
alanlara ait hatalar
```

## Örnek 94 — Hata Mesajlarını Response'a Ekleyelim

```text
Object.values(...)
↓
hataları listeye çevir
```

## Örnek 95 — Hata Mesajlarını Response'a Ekleyelim

```text
map(...)
↓
her hatadan message değerini al
```

## Örnek 96 — errorHandler'ın Daha Kullanışlı Hâli

```js
export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "İstek gövdesi geçerli JSON olmalıdır.",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "İstek gövdesi izin verilen boyutu aşıyor.",
    });
  }

  if (error.name === "ValidationError") {
    const errors = Object.values(error.errors).map((item) => {
      if (item.name === "CastError") {
        return `${item.path} alanı için gönderilen değer uygun türde değil.`;
      }

      return item.message;
    });

    return res.status(400).json({
      message: "Gönderilen film bilgileri geçersiz.",
      errors,
    });
  }

  console.error(error);

  res.status(500).json({
    message: "Sunucuda beklenmeyen bir hata oluştu.",
  });
};
```

## Örnek 97 — errorHandler'ın Daha Kullanışlı Hâli

```json
{
  "message": "Gönderilen film bilgileri geçersiz.",
  "errors": [
    "Film adı zorunludur.",
    "Film yılı 1888'den küçük olamaz.",
    "Film puanı 10'dan büyük olamaz."
  ]
}
```

## Örnek 98 — Baştan Sona POST Akışını İzleyelim

```http
POST /movies
```

## Örnek 99 — Baştan Sona POST Akışını İzleyelim

```json
{
  "title": "",
  "releaseYear": 1800,
  "voteAverage": 25
}
```

## Örnek 100 — Baştan Sona POST Akışını İzleyelim

```text
POST /movies
↓
express.json()
↓
Router
↓
createMovie
↓
new Movie(...)
↓
movie.save()
↓
Mongoose validation
```

## Örnek 101 — Baştan Sona POST Akışını İzleyelim

```text
title
↓
required başarısız

releaseYear
↓
min başarısız

voteAverage
↓
max başarısız
```

## Örnek 102 — Baştan Sona POST Akışını İzleyelim

```text
save() Promise'i reddedildi
↓
Express 5 hata akışı
↓
errorHandler
↓
ValidationError
↓
400 Response
```

## Örnek 103 — Baştan Sona POST Akışını İzleyelim

```text
kayıt oluşmaz
```

## Örnek 104 — Baştan Sona POST Akışını İzleyelim

```text
Mongoose
↓
veriyi koruyor

Express
↓
validation hatasını doğru Response'a çeviriyor
```

## Örnek 105 — Geçerli Bir Film Gönderirsek Ne Olur?

```http
POST /movies
```

## Örnek 106 — Geçerli Bir Film Gönderirsek Ne Olur?

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3
}
```

## Örnek 107 — Geçerli Bir Film Gönderirsek Ne Olur?

```text
title var
↓
geçerli

releaseYear >= 1888
↓
geçerli

0 <= voteAverage <= 10
↓
geçerli
```

## Örnek 108 — Geçerli Bir Film Gönderirsek Ne Olur?

```text
validation başarılı
↓
save()
↓
MongoDB
↓
201 Created
```

## Örnek 109 — Geçerli Bir Film Gönderirsek Ne Olur?

```text
MongoDB'ye gitmeden önce
Document'ın kurallara uygun olduğundan
emin olmak
```

## Örnek 110 — PATCH /movies/:movieId İçin Validation Çalışacak mı?

```text
findById()
↓
Document'ı değiştir
↓
save()
```

## Örnek 111 — PATCH /movies/:movieId İçin Validation Çalışacak mı?

```js
movie.voteAverage = voteAverage;

await movie.save();
```

## Örnek 112 — PATCH /movies/:movieId İçin Validation Çalışacak mı?

```json
{
  "voteAverage": 25
}
```

## Örnek 113 — PATCH /movies/:movieId İçin Validation Çalışacak mı?

```text
Document bulundu
↓
voteAverage = 25
↓
save()
↓
max: 10 kontrolü
↓
validation başarısız
↓
400 Response
```

## Örnek 114 — PATCH /movies/:movieId İçin Validation Çalışacak mı?

```text
yeni film oluştururken
```

## Örnek 115 — PATCH /movies/:movieId İçin Validation Çalışacak mı?

```text
Document'ı save() ile güncellerken
```

## Örnek 116 — Doğrudan Update Sorgularında Küçük Bir Fark

```js
await movie.save();
```

## Örnek 117 — Doğrudan Update Sorgularında Küçük Bir Fark

```js
{ runValidators: true }
```

## Örnek 118 — Doğrudan Update Sorgularında Küçük Bir Fark

```text
Document.save()
↓
validation otomatik çalışır

doğrudan update sorgusu
↓
update validator'ları ayrıca etkinleştirmek gerekebilir
```

## Örnek 119 — required Her Alan İçin Zorunlu mu?

```js
title: {
  type: String,
  required: true,
}
```

## Örnek 120 — required Her Alan İçin Zorunlu mu?

```js
releaseYear
```

## Örnek 121 — required Her Alan İçin Zorunlu mu?

```js
voteAverage
```

## Örnek 122 — required Her Alan İçin Zorunlu mu?

```text
min
max
```

## Örnek 123 — required Her Alan İçin Zorunlu mu?

```text
undefined
```

## Örnek 124 — required Her Alan İçin Zorunlu mu?

```text
alan mutlaka bulunmalı
↓
required
```

## Örnek 125 — required Her Alan İçin Zorunlu mu?

```text
alan varsa belli sınırlar içinde olmalı
↓
min / max
```

## Örnek 126 — Alan Gönderilmezse undefined Kalmasını İstemiyorsak Ne Olur?

```text
required yok
+
alan gönderilmedi
↓
değer undefined olabilir
```

## Örnek 127 — Alan Gönderilmezse undefined Kalmasını İstemiyorsak Ne Olur?

```text
undefined
```

## Örnek 128 — Alan Gönderilmezse undefined Kalmasını İstemiyorsak Ne Olur?

```js
default
```

## Örnek 129 — Alan Gönderilmezse undefined Kalmasını İstemiyorsak Ne Olur?

```text
default
↓
validator değildir
```

## Örnek 130 — Alan Gönderilmezse undefined Kalmasını İstemiyorsak Ne Olur?

```text
Bu değer kabul edilebilir mi?
```

## Örnek 131 — Alan Gönderilmezse undefined Kalmasını İstemiyorsak Ne Olur?

```text
Bu alan için değer gelmediyse
hangi başlangıç değerini kullanayım?
```

## Örnek 132 — Örneğin Boş String İstiyorsak

```text
description
```

## Örnek 133 — Örneğin Boş String İstiyorsak

```js
description: {
  type: String,
}
```

## Örnek 134 — Örneğin Boş String İstiyorsak

```text
undefined
```

## Örnek 135 — Örneğin Boş String İstiyorsak

```text
description gönderilmediyse
boş String kullan
```

## Örnek 136 — Örneğin Boş String İstiyorsak

```js
description: {
  type: String,
  default: "",
}
```

## Örnek 137 — Örneğin Boş String İstiyorsak

```js
const movie = new Movie({
  title: "Dune",
});
```

## Örnek 138 — Örneğin Boş String İstiyorsak

```text
description
↓
undefined
↓
default devreye girer
↓
""
```

## Örnek 139 — Örneğin Boş String İstiyorsak

```js
movie.description
```

## Örnek 140 — Örneğin Boş String İstiyorsak

```text
""
```

## Örnek 141 — default Tam Olarak Ne Zaman Çalışır?

```js
undefined
```

## Örnek 142 — default Tam Olarak Ne Zaman Çalışır?

```js
new Movie({
  description: undefined,
});
```

## Örnek 143 — default Tam Olarak Ne Zaman Çalışır?

```js
default: ""
```

## Örnek 144 — default Tam Olarak Ne Zaman Çalışır?

```js
description: null
```

## Örnek 145 — default Tam Olarak Ne Zaman Çalışır?

```js
description: ""
```

## Örnek 146 — default Tam Olarak Ne Zaman Çalışır?

```text
undefined
↓
default çalışır

null
↓
default çalışmaz

""
↓
default çalışmaz
```

## Örnek 147 — default Tam Olarak Ne Zaman Çalışır?

```text
boş olan her şeyi otomatik düzelt
```

## Örnek 148 — default Tam Olarak Ne Zaman Çalışır?

```text
değer hiç yoksa
bir başlangıç değeri koy
```

## Örnek 149 — Her undefined Alan İçin default Yazmalı mıyız?

```text
voteAverage yok
```

## Örnek 150 — Her undefined Alan İçin default Yazmalı mıyız?

```js
default: 0
```

## Örnek 151 — Her undefined Alan İçin default Yazmalı mıyız?

```text
henüz puan bilgisi yok
```

## Örnek 152 — Her undefined Alan İçin default Yazmalı mıyız?

```text
filmin puanı gerçekten 0
```

## Örnek 153 — Her undefined Alan İçin default Yazmalı mıyız?

```text
undefined görmek istemiyorum
```

## Örnek 154 — Her undefined Alan İçin default Yazmalı mıyız?

```js
default: ""
```

## Örnek 155 — Her undefined Alan İçin default Yazmalı mıyız?

```text
alanın hiç bulunmaması
```

## Örnek 156 — Her undefined Alan İçin default Yazmalı mıyız?

```text
önce veri anlamı
↓
sonra Schema seçeneği
```

## Örnek 157 — Peki releaseYear ve voteAverage da required Olmalı mı?

```text
uygulamamızın veri kuralı
```

## Örnek 158 — Peki releaseYear ve voteAverage da required Olmalı mı?

```text
Bir film releaseYear olmadan kaydedilebilir mi?

Bir film voteAverage olmadan kaydedilebilir mi?
```

## Örnek 159 — Peki releaseYear ve voteAverage da required Olmalı mı?

```text
hayır
```

## Örnek 160 — Peki releaseYear ve voteAverage da required Olmalı mı?

```js
required: true
```

## Örnek 161 — Peki releaseYear ve voteAverage da required Olmalı mı?

```text
Mongoose böyle yapabiliyor
```

## Örnek 162 — Peki releaseYear ve voteAverage da required Olmalı mı?

```text
uygulamamız gerçekten bunu gerektiriyor
```

## Örnek 163 — Peki releaseYear ve voteAverage da required Olmalı mı?

```text
title
↓
zorunlu

releaseYear
↓
varsa en az 1888

voteAverage
↓
varsa 0–10 arasında
```

## Örnek 164 — Sınırlı Seçenekler İçin enum

```js
status: {
  type: String,
  enum: ["taslak", "yayında"],
}
```

## Örnek 165 — İzin Verilen Değerleri ve Mesajı Birlikte Tanımlamak

```js
status: {
  type: String,
  enum: {
    values: ["taslak", "yayında"],
    message: "Durum taslak veya yayında olmalıdır.",
  },
}
```

## Örnek 166 — Küçük Bir Schema ile Deneyelim

```js
import mongoose from "mongoose";

const publicationSchema = new mongoose.Schema({
  status: {
    type: String,
    enum: {
      values: ["taslak", "yayında"],
      message: "Durum taslak veya yayında olmalıdır.",
    },
  },
});

const Publication = mongoose.model("PublicationDemo", publicationSchema);
const publication = new Publication({ status: "bekliyor" });
try {
  await publication.validate();
  console.log("Değer geçerli.");
} catch (error) {
  console.log(error.errors.status.message);
}
```

## Örnek 167 — Alan Türü ile Değer Kuralının Görevleri

```json
{
  "voteAverage": 25
}
```

## Örnek 168 — Alan Türü ile Değer Kuralının Görevleri

```text
25
↓
Number
```

## Örnek 169 — Alan Türü ile Değer Kuralının Görevleri

```text
max: 10
```

## Örnek 170 — Alan Türü ile Değer Kuralının Görevleri

```text
TYPE
↓
Bu veri hangi tür?
```

## Örnek 171 — Alan Türü ile Değer Kuralının Görevleri

```text
VALIDATION
↓
Bu değer kurala uygun mu?
```

## Örnek 172 — Schema Validation ile Controller Kontrolünün Sınırı

```js
if (!mongoose.isObjectIdOrHexString(movieId)) {
  return res.status(400).json({
    message: "Geçersiz film kimliği.",
  });
}
```

## Örnek 173 — Schema Validation ile Controller Kontrolünün Sınırı

```text
Request / route parametresi
↓
Controller veya middleware kontrolü

Document alanları
↓
Mongoose Schema validation
```

## Örnek 174 — Movie Model Dosyasının Güncel Hâli

```text
src/db/models/movie.js
```

## Örnek 175 — Movie Model Dosyasının Güncel Hâli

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

## Örnek 176 — errorHandler.js Dosyasının Güncel Hâli

```js
export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "İstek gövdesi geçerli JSON olmalıdır.",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "İstek gövdesi izin verilen boyutu aşıyor.",
    });
  }

  if (error.name === "ValidationError") {
    const errors = Object.values(error.errors).map((item) => {
      if (item.name === "CastError") {
        return `${item.path} alanı için gönderilen değer uygun türde değil.`;
      }

      return item.message;
    });

    return res.status(400).json({
      message: "Gönderilen film bilgileri geçersiz.",
      errors,
    });
  }

  console.error(error);

  res.status(500).json({
    message: "Sunucuda beklenmeyen bir hata oluştu.",
  });
};
```

## Örnek 177 — Projemizin Hata Haritası Biraz Daha Zenginleşti

```text
movieId biçimi yanlış
↓
Controller
↓
400
```

## Örnek 178 — Projemizin Hata Haritası Biraz Daha Zenginleşti

```text
film bulunamadı
↓
Controller
↓
404
```

## Örnek 179 — Projemizin Hata Haritası Biraz Daha Zenginleşti

```text
Movie verisi Schema kurallarına uymuyor
↓
Mongoose ValidationError
↓
errorHandler
↓
400
```

## Örnek 180 — Projemizin Hata Haritası Biraz Daha Zenginleşti

```text
beklenmeyen teknik hata
↓
errorHandler
↓
500
```

## Örnek 181 — 🧠 Akılda Kalsın

```text
veriyi
kurallara göre
kontrol etmek
```

## Örnek 182 — 🧠 Akılda Kalsın

```js
required
```

## Örnek 183 — 🧠 Akılda Kalsın

```js
min
max
```

## Örnek 184 — 🧠 Akılda Kalsın

```js
default
```

## Örnek 185 — 🧠 Akılda Kalsın

```text
default
↓
validator değildir
```

## Örnek 186 — 🧠 Akılda Kalsın

```js
enum
```

## Örnek 187 — 🧠 Akılda Kalsın

```text
validation
↓
başarılı
↓
MongoDB
```

## Örnek 188 — 🧠 Akılda Kalsın

```text
validation
↓
başarısız
↓
save() reddedilir
↓
Express hata akışı
```

## Örnek 189 — 🧠 Akılda Kalsın

```text
findById()
↓
Document'ı değiştir
↓
save()
```

## Örnek 190 — 🧠 Akılda Kalsın

```js
runValidators: true
```

## Örnek 191 — 🧠 Akılda Kalsın

```text
ValidationError
↓
400
```

## Örnek 192 — 🧠 Akılda Kalsın

```text
beklenmeyen sunucu hatası
↓
500
```

## Örnek 193 — Bölüm Özeti

```js
required: true
```

## Örnek 194 — Bölüm Özeti

```js
min
```

## Örnek 195 — Bölüm Özeti

```js
max
```

## Örnek 196 — Bölüm Özeti

```js
default
```

## Örnek 197 — Bölüm Özeti

```js
default: ""
```

## Örnek 198 — Bölüm Özeti

```text
yalnızca önceden belirlenmiş
değerlerden biri kabul edilsin
↓
enum
```

## Örnek 199 — Bölüm Özeti

```text
hangi değerlerin kabul edilebilir olduğunu
```

## Örnek 200 — Bölüm Özeti

```text
save()
↓
Promise reddedilir
↓
Express 5 hata akışı
↓
errorHandler
```

## Örnek 201 — Bölüm Özeti

```text
ValidationError
↓
400
```

## Örnek 202 — Bölüm Özeti

```text
diğer beklenmeyen hatalar
↓
500
```

## Örnek 203 — Bölüm Özeti

```text
Document.save()
```

## Örnek 204 — Bölüm Özeti

```text
doğrudan update sorguları
```

## Örnek 205 — Sonraki Adım

```text
veri türünü
+
veri kurallarını
```

## Örnek 206 — Sonraki Adım

```json
{
  "title": "Dune"
}
```

## Örnek 207 — Sonraki Adım

```json
{
  "title": "Dune",
  "unknownField": "Bu alan nereden çıktı?"
}
```

## Örnek 208 — Sonraki Adım

```text
unknownField
```

## Örnek 209 — Sonraki Adım

```text
hangi alanların türünü ve kurallarını
```

## Örnek 210 — Sonraki Adım

```text
Schema'da olmayan alanlara
ne olacağını da
```
