# Bölüm 24 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Tek Bir Film Kaydının Yapısı

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```

## Örnek 2 — Aynı Kayda Ait Bilgileri Bir Arada Tutmak

```text
filmin adı

yayın yılı

puanı

türleri

süresi
```

## Örnek 3 — Aynı Kayda Ait Bilgileri Bir Arada Tutmak

```text
aynı filme
```

## Örnek 4 — Aynı Kayda Ait Bilgileri Bir Arada Tutmak

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```

## Örnek 5 — Aynı Kayda Ait Bilgileri Bir Arada Tutmak

```text
bir document
```

## Örnek 6 — Aynı Kayda Ait Bilgileri Bir Arada Tutmak

```text
Interstellar
↓
Tek bir film kaydı
↓
Document
```

## Örnek 7 — Aynı Kayda Ait Bilgileri Bir Arada Tutmak

```text
movies
↓
Collection

Interstellar
↓
Document
```

## Örnek 8 — Belgenin Yapı Taşları: Alan ve Değer

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```

## Örnek 9 — Belgenin Yapı Taşları: Alan ve Değer

```text
alan → değer
```

## Örnek 10 — Belgenin Yapı Taşları: Alan ve Değer

```text
field
↓
value
```

## Örnek 11 — Belgenin Yapı Taşları: Alan ve Değer

```text
title
↓
Interstellar
```

## Örnek 12 — Belgenin Yapı Taşları: Alan ve Değer

```text
title
```

## Örnek 13 — Belgenin Yapı Taşları: Alan ve Değer

```text
Interstellar
```

## Örnek 14 — Belgenin Yapı Taşları: Alan ve Değer

```text
releaseYear
↓
2014
```

## Örnek 15 — Belgenin Yapı Taşları: Alan ve Değer

```text
rating
↓
8.7
```

## Örnek 16 — Belgenin Yapı Taşları: Alan ve Değer

```text
title       → Interstellar

releaseYear → 2014

rating      → 8.7
```

## Örnek 17 — Belgenin Yapı Taşları: Alan ve Değer

```text
Document
↓
Field + Value çiftleri
```

## Örnek 18 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
Interstellar

2014

8.7
```

## Örnek 19 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
8.7
```

## Örnek 20 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
title

releaseYear

rating
```

## Örnek 21 — Alan Adlarının Veriye Kazandırdığı Anlam

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```

## Örnek 22 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
title
↓
"Interstellar"

releaseYear
↓
2014

rating
↓
8.7
```

## Örnek 23 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
title

releaseYear

rating
```

## Örnek 24 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
"Interstellar"

2014

8.7
```

## Örnek 25 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
Field
↓
Bilginin ne olduğunu söyler.

Value
↓
O bilginin gerçek değerini taşır.
```

## Örnek 26 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
releaseYear
```

## Örnek 27 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
2014
```

## Örnek 28 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
releaseYear → 2014
```

## Örnek 29 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
Field
↓
Value
```

## Örnek 30 — Alan Adlarının Veriye Kazandırdığı Anlam

```text
Document
│
├── title       → "Interstellar"
├── releaseYear → 2014
└── rating      → 8.7
```

## Örnek 31 — Bir Belgede Farklı Veri Türleri

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7,
  "isPublished": true,
  "genres": ["Science Fiction", "Drama"]
}
```

## Örnek 32 — Bir Belgede Farklı Veri Türleri

```text
"Interstellar"
↓
metin

2014
↓
sayı

8.7
↓
sayı

true
↓
boolean

["Science Fiction", "Drama"]
↓
array
```

## Örnek 33 — Bir Belgede Farklı Veri Türleri

```text
yalnızca metinlerden
```

## Örnek 34 — Birden Fazla Bilgiyi Diziyle Tutmak

```text
genres
```

## Örnek 35 — Birden Fazla Bilgiyi Diziyle Tutmak

```json
{
  "genres": ["Science Fiction", "Drama"]
}
```

## Örnek 36 — Birden Fazla Bilgiyi Diziyle Tutmak

```text
genres
↓
birden fazla tür
```

## Örnek 37 — Birden Fazla Bilgiyi Diziyle Tutmak

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7,
  "genres": ["Science Fiction", "Drama"]
}
```

## Örnek 38 — İç İçe Belgeler

```text
süre

orijinal dil
```

## Örnek 39 — İç İçe Belgeler

```json
{
  "runtime": 169,
  "originalLanguage": "en"
}
```

## Örnek 40 — İç İçe Belgeler

```json
{
  "title": "Interstellar",
  "details": {
    "runtime": 169,
    "originalLanguage": "en"
  }
}
```

## Örnek 41 — İç İçe Belgeler

```text
details
```

## Örnek 42 — İç İçe Belgeler

```text
Document
↓
Field
↓
Başka bir document
```

## Örnek 43 — İç İçe Belgeler

```text
embedded document
```

## Örnek 44 — İç İçe Belgeler

```text
nested document
```

## Örnek 45 — Neden İç İçe Document Kullanırız?

```json
{
  "title": "Interstellar",
  "runtime": 169,
  "originalLanguage": "en"
}
```

## Örnek 46 — Neden İç İçe Document Kullanırız?

```json
{
  "title": "Interstellar",
  "details": {
    "runtime": 169,
    "originalLanguage": "en"
  }
}
```

## Örnek 47 — Neden İç İçe Document Kullanırız?

```text
runtime

originalLanguage
```

## Örnek 48 — Neden İç İçe Document Kullanırız?

```text
details
```

## Örnek 49 — Belge İçeren Diziler

```json
{
  "availability": [
    {
      "platform": "Platform A",
      "quality": "HD"
    },
    {
      "platform": "Platform B",
      "quality": "4K"
    }
  ]
}
```

## Örnek 50 — Belge İçeren Diziler

```text
availability
```

## Örnek 51 — Belge İçeren Diziler

```text
bir document
```

## Örnek 52 — Belge İçeren Diziler

```text
Document
↓
Array
↓
Document'lar
```

## Örnek 53 — Film Belgesini Bütün Olarak Okumak

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7,
  "genres": ["Science Fiction", "Drama"],
  "details": {
    "runtime": 169,
    "originalLanguage": "en"
  }
}
```

## Örnek 54 — Film Belgesini Bütün Olarak Okumak

```text
title
↓
field

"Interstellar"
↓
value
```

## Örnek 55 — Film Belgesini Bütün Olarak Okumak

```text
genres
↓
field

["Science Fiction", "Drama"]
↓
array value
```

## Örnek 56 — Film Belgesini Bütün Olarak Okumak

```text
details
↓
field

{
  runtime: 169,
  originalLanguage: "en"
}
↓
embedded document
```

## Örnek 57 — Film Belgesini Bütün Olarak Okumak

```text
JSON'a benzeyen veri
```

## Örnek 58 — Eksik Alan ile Boş Değerin Farkı

```json
{
  "title": "Arrival"
}
```

## Örnek 59 — Eksik Alan ile Boş Değerin Farkı

```json
{
  "title": "Arrival",
  "rating": null
}
```

## Örnek 60 — Collection İçindeki Yerini Tekrar Görelim

```text
movieApp
│
└── movies
    │
    ├── Document
    │   ├── title
    │   ├── releaseYear
    │   └── rating
    │
    ├── Document
    │   ├── title
    │   ├── releaseYear
    │   └── rating
    │
    └── Document
        ├── title
        ├── releaseYear
        └── rating
```

## Örnek 61 — Collection İçindeki Yerini Tekrar Görelim

```text
Database
↓
Collection
↓
Documents
↓
Fields
↓
Values
```

## Örnek 62 — Collection İçindeki Yerini Tekrar Görelim

```text
Database
```

## Örnek 63 — Collection İçindeki Yerini Tekrar Görelim

```text
Collection
```

## Örnek 64 — Collection İçindeki Yerini Tekrar Görelim

```text
Document
```

## Örnek 65 — Collection İçindeki Yerini Tekrar Görelim

```text
Field
↓
Value
```

## Örnek 66 — Bölüm Özeti

```text
Document
```

## Örnek 67 — Bölüm Özeti

```text
tek bir kaydı
```

## Örnek 68 — Bölüm Özeti

```text
movies
↓
Collection

Interstellar
↓
Document
```

## Örnek 69 — Bölüm Özeti

```text
Field
↓
Value
```

## Örnek 70 — Bölüm Özeti

```text
title
↓
Interstellar

releaseYear
↓
2014

rating
↓
8.7
```

## Örnek 71 — Bölüm Özeti

```text
metin

sayı

boolean

array

başka bir document
```

## Örnek 72 — Bölüm Özeti

```text
embedded document
```

## Örnek 73 — Bölüm Özeti

```text
array
```

## Örnek 74 — Bölüm Özeti

```text
Database
↓
Collection
↓
Document
↓
Field
↓
Value
```

## Örnek 75 — Bölüm Özeti

```text
_id
```

## Örnek 76 — Sonraki Adım

```text
Dune — 1984

Dune — 2021
```

## Örnek 77 — Sonraki Adım

```text
title → "Dune"
```

## Örnek 78 — Sonraki Adım

```text
Document'ın bilgileri
↓
değişebilir

ama

Document'ın kimliği
↓
onu diğerlerinden ayırmalı
```

## Örnek 79 — Sonraki Adım

```text
_id
```
