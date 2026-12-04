# Bölüm 23 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Collection Bize Ne Sağlıyor?

```text
Interstellar

Inception

Arrival

Dune
```

## Örnek 2 — Collection Bize Ne Sağlıyor?

```text
movies
```

## Örnek 3 — Collection Bize Ne Sağlıyor?

```text
movies
│
├── Interstellar
├── Inception
├── Arrival
└── Dune
```

## Örnek 4 — Collection Bize Ne Sağlıyor?

```text
Collection
```

## Örnek 5 — Collection Bize Ne Sağlıyor?

```text
Tek film kaydı
↓
Document

Birçok film document'ı
↓
Collection
```

## Örnek 6 — Collection Bize Ne Sağlıyor?

```text
Film kayıtları saklanacak.
↓
Kayıtları birlikte tutacağımız yapı seçilir.
↓
movies koleksiyonu
```

## Örnek 7 — Database ile Collection Arasındaki Fark Nedir?

```text
movieApp
```

## Örnek 8 — Database ile Collection Arasındaki Fark Nedir?

```text
filmler,

kullanıcılar,

yorumlar
```

## Örnek 9 — Database ile Collection Arasındaki Fark Nedir?

```text
movieApp
│
├── movies
├── users
└── reviews
```

## Örnek 10 — Database ile Collection Arasındaki Fark Nedir?

```text
movieApp
│
└── movies
    ├── Interstellar
    ├── Inception
    └── Arrival
```

## Örnek 11 — Database ile Collection Arasındaki Fark Nedir?

```text
movieApp
↓
Database

movies
↓
Collection

Interstellar
↓
Document
```

## Örnek 12 — Database ile Collection Arasındaki Fark Nedir?

```text
Database
↓
Collection'ları barındırır.

Collection
↓
Document'ları barındırır.

Document
↓
Tek bir kaydı temsil eder.
```

## Örnek 13 — Database ile Collection Arasındaki Fark Nedir?

```text
movieApp
↓
Platformumuzun veritabanı

movies
↓
Film kayıtlarının bulunduğu collection

Interstellar
↓
Tek bir film document'ı
```

## Örnek 14 — Database ile Collection Arasındaki Fark Nedir?

```text
movieApp database
```

## Örnek 15 — Database ile Collection Arasındaki Fark Nedir?

```text
bir document
```

## Örnek 16 — Database ile Collection Arasındaki Fark Nedir?

```text
movieApp
│
├── movies
│   ├── film document'ları
│   └── ...
│
├── users
│   ├── kullanıcı document'ları
│   └── ...
│
└── reviews
    ├── yorum document'ları
    └── ...
```

## Örnek 17 — Database ile Collection Arasındaki Fark Nedir?

```text
Database
```

## Örnek 18 — Database ile Collection Arasındaki Fark Nedir?

```text
Collection
```

## Örnek 19 — Database ile Collection Arasındaki Fark Nedir?

```text
Database
↓
Collection'lar

Collection
↓
Document'lar

Document
↓
Tek bir kayıt
```

## Örnek 20 — Peki Neden Her Şeyi Tek Collection'a Atmıyoruz?

```text
filmler

kullanıcılar

yorumlar
```

## Örnek 21 — Peki Neden Her Şeyi Tek Collection'a Atmıyoruz?

```text
everything
```

## Örnek 22 — Peki Neden Her Şeyi Tek Collection'a Atmıyoruz?

```text
everything
│
├── film
├── kullanıcı
├── yorum
├── film
├── kullanıcı
├── yorum
└── ...
```

## Örnek 23 — Peki Neden Her Şeyi Tek Collection'a Atmıyoruz?

```text
movies

users

reviews
```

## Örnek 24 — Peki Neden Her Şeyi Tek Collection'a Atmıyoruz?

```text
veri modelleme
```

## Örnek 25 — Koleksiyon ve İlişkisel Tablo

```text
Table
```

## Örnek 26 — Koleksiyon ve İlişkisel Tablo

```text
Collection
```

## Örnek 27 — Koleksiyon ve İlişkisel Tablo

```text
İlişkisel veritabanı
↓
Table

MongoDB
↓
Collection
```

## Örnek 28 — Koleksiyon ve İlişkisel Tablo

```text
Table
≠
Collection
```

## Örnek 29 — Aynı Collection'daki Her Film Aynı Görünmek Zorunda mı?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```

## Örnek 30 — Aynı Collection'daki Her Film Aynı Görünmek Zorunda mı?

```json
{
  "title": "Inception",
  "releaseYear": 2010,
  "rating": 8.8,
  "director": "Christopher Nolan"
}
```

## Örnek 31 — Aynı Collection'daki Her Film Aynı Görünmek Zorunda mı?

```text
director
```

## Örnek 32 — Aynı Collection'daki Her Film Aynı Görünmek Zorunda mı?

```text
movies
```

## Örnek 33 — Aynı Collection'daki Her Film Aynı Görünmek Zorunda mı?

```text
Esnek
≠
Kuralsız
```

## Örnek 34 — Collection'ı Önceden Oluşturmak Zorunda mıyız?

```text
movies
```

## Örnek 35 — Collection'ı Önceden Oluşturmak Zorunda mıyız?

```text
movies yok
↓
İlk film ekleniyor
↓
movies oluşuyor
↓
Film document'ı ekleniyor
```

## Örnek 36 — Bölüm Özeti

```text
Birçok film belgesi
↓
Bunları gruplama ihtiyacı
↓
movies collection
```

## Örnek 37 — Bölüm Özeti

```text
Database
↓
Collection
↓
Document
```

## Örnek 38 — Bölüm Özeti

```text
movieApp
│
├── movies
├── users
└── reviews
```

## Örnek 39 — Bölüm Özeti

```text
Table
≠
Collection
```

## Örnek 40 — Bölüm Özeti

```text
Collection nedir?
```

## Örnek 41 — Sonraki Adım

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```
