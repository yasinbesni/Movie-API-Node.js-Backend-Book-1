# Bölüm 21 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Veriyi Hangi Modelle Düzenleyeceğiz?

```text
uygulama kapansa da
var olmaya devam etmesi
```

## Örnek 2 — Veriyi Hangi Modelle Düzenleyeceğiz?

```text
İlişkisel veritabanları

ve

NoSQL veritabanları
```

## Örnek 3 — SQL Aslında Nedir?

```text
Structured Query Language
```

## Örnek 4 — SQL Aslında Nedir?

```text
Yapılandırılmış Sorgu Dili
```

## Örnek 5 — SQL Aslında Nedir?

```text
veri ekleyebilir,

veri okuyabilir,

veri güncelleyebilir,

veri silebiliriz.
```

## Örnek 6 — SQL Aslında Nedir?

```text
SQL
↓
Bir sorgu dili

İlişkisel veritabanı
↓
Verileri ilişkisel modelle
düzenleyen veritabanı sistemi
```

## Örnek 7 — SQL Aslında Nedir?

```text
SQL veritabanı
```

## Örnek 8 — SQL Aslında Nedir?

```text
ilişkisel veritabanı
```

## Örnek 9 — SQL Aslında Nedir?

```text
SQL
```

## Örnek 10 — SQL Aslında Nedir?

```text
veritabanının kendisi
```

## Örnek 11 — SQL Aslında Nedir?

```text
SQL
≠
Veritabanının kendisi

SQL
↓
Verilerle çalışmak için
kullanılan sorgu dili
```

## Örnek 12 — İlişkisel Veritabanı Nedir?

```text
tablolar
```

## Örnek 13 — İlişkisel Veritabanı Nedir?

```text
movies
```

## Örnek 14 — İlişkisel Veritabanı Nedir?

```text
id

title

releaseYear

rating
```

## Örnek 15 — İlişkisel Veritabanı Nedir?

```text
Sütun
↓
Hangi bilginin tutulduğunu gösterir.

Satır
↓
Tek bir kaydı temsil eder.
```

## Örnek 16 — İlişkisel Veritabanı Nedir?

```text
Interstellar
```

## Örnek 17 — İlişkisel Veritabanı Nedir?

```text
title

releaseYear

rating
```

## Örnek 18 — Tablolar Arasında Bağlantı Nasıl Kurulur?

```text
users
```

## Örnek 19 — Tablolar Arasında Bağlantı Nasıl Kurulur?

```text
reviews
```

## Örnek 20 — Tablolar Arasında Bağlantı Nasıl Kurulur?

```text
userId = 1
```

## Örnek 21 — Tablolar Arasında Bağlantı Nasıl Kurulur?

```text
users
```

## Örnek 22 — Tablolar Arasında Bağlantı Nasıl Kurulur?

```text
id = 1
```

## Örnek 23 — Tablolar Arasında Bağlantı Nasıl Kurulur?

```text
users
↓
id = 1
↓
reviews
↓
userId = 1
```

## Örnek 24 — Tablolar Arasında Bağlantı Nasıl Kurulur?

```text
farklı tablolar
```

## Örnek 25 — SQL ile Bu Veriden Ne İsteriz?

```sql
SELECT title, releaseYear FROM movies;
```

## Örnek 26 — NoSQL Nedir?

```text
tek bir veritabanı türü
```

## Örnek 27 — NoSQL Nedir?

```text
belge tabanlı

anahtar-değer

graf

geniş sütun
```

## Örnek 28 — NoSQL Nedir?

```text
belge tabanlı
```

## Örnek 29 — NoSQL Nedir?

```text
NoSQL
↓
Farklı ilişkisel olmayan
veri modellerini kapsayan
genel kategori

MongoDB
↓
Belge tabanlı
NoSQL veritabanı
```

## Örnek 30 — Belge Tabanlı Veri Ne Demek?

```text
Tablo
↓
Satır
↓
Sütunlar
```

## Örnek 31 — Belge Tabanlı Veri Ne Demek?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```

## Örnek 32 — Belge Tabanlı Veri Ne Demek?

```js
const movie = {
  title: "Interstellar",
  releaseYear: 2014,
  rating: 8.7,
};
```

## Örnek 33 — Belge Tabanlı Veri Ne Demek?

```text
Bir film
↓
Bir belge
↓
Filmin alanları
```

## Örnek 34 — MongoDB Bu Yaklaşımda Nerede Duruyor?

```text
MongoDB
↓
Belgelerle çalışır.
```

## Örnek 35 — SQL ve NoSQL Arasındaki Temel Fark Nedir?

```text
Tablolar
↓
Satırlar
↓
Sütunlar
↓
Tablolar arasındaki ilişkiler
```

## Örnek 36 — SQL ve NoSQL Arasındaki Temel Fark Nedir?

```text
Belgeler
↓
Belge içindeki alanlar
```

## Örnek 37 — SQL ve NoSQL Arasındaki Temel Fark Nedir?

```text
movies tablosu
↓
Interstellar satırı
```

## Örnek 38 — SQL ve NoSQL Arasındaki Temel Fark Nedir?

```text
Film belgesi
↓
Interstellar
```

## Örnek 39 — NoSQL “Kuralsız Veri” mi Demek?

```json
{
  "title": "Interstellar",
  "rating": 8.7
}
```

## Örnek 40 — NoSQL “Kuralsız Veri” mi Demek?

```json
{
  "title": "Inception",
  "rating": 8.8,
  "director": "Christopher Nolan"
}
```

## Örnek 41 — NoSQL “Kuralsız Veri” mi Demek?

```text
director
```

## Örnek 42 — NoSQL “Kuralsız Veri” mi Demek?

```text
Esnek yapı
```

## Örnek 43 — NoSQL “Kuralsız Veri” mi Demek?

```text
Hiçbir kural yok.
```

## Örnek 44 — NoSQL “Kuralsız Veri” mi Demek?

```text
title boş olmasın.

rating sayı olsun.

releaseYear belirli bir aralıkta olsun.
```

## Örnek 45 — NoSQL “Kuralsız Veri” mi Demek?

```text
Esnek yapı
≠
Kuralsız yapı
```

## Örnek 46 — NoSQL Her Zaman Daha Hızlı mı?

```text
NoSQL her zaman hızlıdır.

SQL her zaman yavaştır.
```

## Örnek 47 — NoSQL Her Zaman Daha Hızlı mı?

```text
veri modeline,

sorgulara,

indekslere,

veri miktarına,

uygulama tasarımına,

kullanılan altyapıya
```

## Örnek 48 — NoSQL Her Zaman Daha Hızlı mı?

```text
Yeni proje
↓
Mutlaka NoSQL kullan.
```

## Örnek 49 — Peki Biz Neden MongoDB Kullanacağız?

```text
JavaScript

Node.js

Express
```

## Örnek 50 — Peki Biz Neden MongoDB Kullanacağız?

```js
const movie = {
  title: "Interstellar",
  releaseYear: 2014,
  rating: 8.7,
};
```

## Örnek 51 — Peki Biz Neden MongoDB Kullanacağız?

```text
Postman
↓
Request Body
↓
req.body
↓
JavaScript
↓
MongoDB
```

## Örnek 52 — Peki Biz Neden MongoDB Kullanacağız?

```text
MongoDB
↓
Her proje için en iyi seçim
```

## Örnek 53 — Peki Biz Neden MongoDB Kullanacağız?

```text
tek bir veritabanını ezberlemek
```

## Örnek 54 — İki Yaklaşımı Yan Yana Görelim

```text
Interstellar
2014
8.7
```

## Örnek 55 — İki Yaklaşımı Yan Yana Görelim

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```

## Örnek 56 — Bölüm Özeti

```text
SQL
```

## Örnek 57 — Bölüm Özeti

```text
ilişkisel veritabanı
```

## Örnek 58 — Bölüm Özeti

```text
bir veritabanı değil,

bir sorgu dili
```

## Örnek 59 — Bölüm Özeti

```text
tablolar

satırlar

sütunlar
```

## Örnek 60 — Bölüm Özeti

```text
tek bir veri modeli
```

## Örnek 61 — Bölüm Özeti

```text
belge tabanlı
bir NoSQL veritabanı
```

## Örnek 62 — Bölüm Özeti

```text
İlişkisel yaklaşım
↓
Tablolar ve satırlar

Belge tabanlı yaklaşım
↓
Belgeler ve alanlar
```

## Örnek 63 — Bölüm Özeti

```text
Esnek yapı
≠
Kuralsız yapı
```

## Örnek 64 — Bölüm Özeti

```text
NoSQL
≠
Her zaman daha hızlı
```

## Örnek 65 — Sonraki Adım

```text
Veritabanları
↓
İlişkisel / NoSQL
↓
NoSQL
↓
Belge tabanlı
↓
MongoDB
```

## Örnek 66 — Sonraki Adım

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```

## Örnek 67 — Sonraki Adım

```text
BSON
```
