# Bölüm 25 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Aynı Adı Taşıyan İki Film

```text
Dune — 1984
Dune — 2021
```

## Örnek 2 — Aynı Adı Taşıyan İki Film

```text
title = "Dune"
```

## Örnek 3 — Aynı Adı Taşıyan İki Film

```text
Dune — 1984

Dune — 2021
```

## Örnek 4 — Aynı Adı Taşıyan İki Film

```text
Dune — 2021
```

## Örnek 5 — Aynı Adı Taşıyan İki Film

```text
title = "Dune"
```

## Örnek 6 — Başlık ve Yılın Kimlik Olarak Sınırları

```text
title       → Dune
releaseYear → 2021
```

## Örnek 7 — Başlık ve Yılın Kimlik Olarak Sınırları

```text
Filmin adı.
```

## Örnek 8 — Başlık ve Yılın Kimlik Olarak Sınırları

```text
Filmin yayın yılı.
```

## Örnek 9 — Başlık ve Yılın Kimlik Olarak Sınırları

```text
veriler
```

## Örnek 10 — Başlık ve Yılın Kimlik Olarak Sınırları

```text
title

releaseYear

rating
```

## Örnek 11 — İçerik Değişirken Kaydın Kimliğini Korumak

```text
Dunne
```

## Örnek 12 — İçerik Değişirken Kaydın Kimliğini Korumak

```text
Dune
```

## Örnek 13 — İçerik Değişirken Kaydın Kimliğini Korumak

```text
8.0
↓
8.1
```

## Örnek 14 — İçerik Değişirken Kaydın Kimliğini Korumak

```text
title değişti.

rating değişti.

başka bilgiler değişti.
```

## Örnek 15 — İçerik Değişirken Kaydın Kimliğini Korumak

```text
aynı document
```

## Örnek 16 — İçerik Değişirken Kaydın Kimliğini Korumak

```text
Document'ın bilgileri
↓
Değişebilir.

Document'ın kimliği
↓
Onu diğer kayıtlardan ayırır.
```

## Örnek 17 — Her Kayıt İçin Ayrı Bir Kimlik

```text
movies
│
├── Dune — 1984
├── Dune — 2021
├── Interstellar
└── Arrival
```

## Örnek 18 — Her Kayıt İçin Ayrı Bir Kimlik

```text
Dune — 1984
↓
Kimlik: A

Dune — 2021
↓
Kimlik: B
```

## Örnek 19 — Her Kayıt İçin Ayrı Bir Kimlik

```text
Kimlik: B
```

## Örnek 20 — Her Kayıt İçin Ayrı Bir Kimlik

```text
Kimlik: B
```

## Örnek 21 — Her Kayıt İçin Ayrı Bir Kimlik

```text
_id
```

## Örnek 22 — Kimliği Taşıyan `_id` Alanı

```text
Field
↓
Value
```

## Örnek 23 — Kimliği Taşıyan `_id` Alanı

```text
_id
↓
Document'ın kimliğini taşıyan field
```

## Örnek 24 — Kimliği Taşıyan `_id` Alanı

```text
_id          → ?
title        → "Dune"
releaseYear  → 2021
rating       → 8.1
```

## Örnek 25 — Kimliği Taşıyan `_id` Alanı

```text
title
↓
Document hakkında bilgi

_id
↓
Document'ı tanımlayan kimlik
```

## Örnek 26 — Kimlik Alanı ile Kimlik Değeri

```json
{
  "_id": 42,
  "title": "Dune",
  "releaseYear": 2021,
  "rating": 8.1
}
```

## Örnek 27 — Kimlik Alanı ile Kimlik Değeri

```text
_id: ObjectId("507f191e810c19729de860ea")
```

## Örnek 28 — Bölüm Özeti

```text
Dune — 1984

Dune — 2021
```

## Örnek 29 — Bölüm Özeti

```text
title = "Dune"
```

## Örnek 30 — Bölüm Özeti

```text
title

releaseYear

rating
```

## Örnek 31 — Bölüm Özeti

```text
document'ın içeriğidir.
```

## Örnek 32 — Bölüm Özeti

```text
değişebilir.
```

## Örnek 33 — Bölüm Özeti

```text
_id
```

## Örnek 34 — Bölüm Özeti

```text
title
↓
Document hakkında bilgi

_id
↓
Document'ı diğerlerinden
ayırt eden kimlik field'ı
```

## Örnek 35 — Bölüm Özeti

```text
ObjectId("507f191e810c19729de860ea")
```

## Örnek 36 — Bölüm Özeti

```text
ObjectId(...)
```
