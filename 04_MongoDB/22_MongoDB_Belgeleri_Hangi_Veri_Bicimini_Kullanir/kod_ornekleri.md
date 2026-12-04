# Bölüm 22 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — JSON'a Benzeyen Belge Gerçekten JSON mu?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```

## Örnek 2 — JSON'a Benzeyen Belge Gerçekten JSON mu?

```text
Bizim gördüğümüz okunabilir belge
↓
JSON'a benzeyen gösterim

MongoDB'nin kullandığı belge biçimi
↓
BSON
```

## Örnek 3 — BSON Nedir?

```text
Binary JSON
```

## Örnek 4 — BSON Nedir?

```text
JSON
↓
Metin tabanlı veri gösterimi

BSON
↓
JSON'a benzeyen belgelerin
ikili biçimde temsil edilmesi
```

## Örnek 5 — “Binary” Ne Demek?

```json
{
  "title": "Interstellar"
}
```

## Örnek 6 — “Binary” Ne Demek?

```text
Bizim çalıştığımız görünüm
↓
JSON'a benzeyen belge

MongoDB'nin kullandığı temsil
↓
BSON
```

## Örnek 7 — MongoDB Neden BSON Kullanır?

```text
string
number
boolean
null
array
object
```

## Örnek 8 — MongoDB Neden BSON Kullanır?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7,
  "isPublished": true,
  "genres": ["Science Fiction", "Drama"]
}
```

## Örnek 9 — MongoDB Neden BSON Kullanır?

```text
"Interstellar"
↓
string

2014 ve 8.7
↓
number

true
↓
boolean

[...]
↓
array
```

## Örnek 10 — MongoDB Neden BSON Kullanır?

```text
Date
ObjectId
Binary
Decimal128
farklı tam sayı türleri
```

## Örnek 11 — MongoDB Neden BSON Kullanır?

```text
JSON
↓
Temel ve taşınabilir veri türleri

BSON
↓
MongoDB'nin ihtiyaç duyduğu
daha zengin tür bilgisi
```

## Örnek 12 — Tarih Örneğiyle Farkı Görelim

```json
{
  "releaseDate": "2014-11-07"
}
```

## Örnek 13 — Tarih Örneğiyle Farkı Görelim

```text
"2014-11-07"
```

## Örnek 14 — Tarih Örneğiyle Farkı Görelim

```text
Bu değer "2014-11-07" yazısını içeriyor.
```

## Örnek 15 — Tarih Örneğiyle Farkı Görelim

```text
Bu değer bir tarihtir.
```

## Örnek 16 — Tarih Örneğiyle Farkı Görelim

```js
const releaseDate = new Date("2014-11-07T00:00:00.000Z");
```

## Örnek 17 — Tarih Örneğiyle Farkı Görelim

```text
"2014-11-07"
↓
Metin değeri

Date
↓
Tarih türü taşıyan değer
```

## Örnek 18 — JavaScript Object, JSON ve BSON Arasındaki Fark

```text
JavaScript Object
↓
Node.js uygulamasının belleğinde kullandığımız veri yapısı

JSON
↓
veriyi metin biçiminde taşımak ve göstermek için kullanılan format

BSON
↓
MongoDB belgelerinin veritabanında temsil edildiği ikili format
```

## Örnek 19 — Uygulamada BSON ile Nasıl Çalışacağız?

```js
const movie = {
  title: "Interstellar",
  releaseYear: 2014,
  rating: 8.7,
};
```

## Örnek 20 — Uygulamada BSON ile Nasıl Çalışacağız?

```text
JavaScript nesnesi
↓
Sürücü tarafından BSON biçiminde kodlanır
↓
MongoDB’ye gönderilir
↓
Belge olarak saklanır
```

## Örnek 21 — BSON Her Zaman JSON'dan Daha Küçük mü?

```text
Binary
≠
Her zaman daha küçük

BSON
≠
Sıkıştırılmış JSON
```

## Örnek 22 — MongoDB'de Gördüğümüz Veri Neden JSON'a Benziyor?

```json
{
  "title": "Interstellar",
  "rating": 8.7
}
```

## Örnek 23 — MongoDB'de Gördüğümüz Veri Neden JSON'a Benziyor?

```text
Ekranda gördüğümüz
↓
Okunabilir, JSON'a benzeyen belge gösterimi

MongoDB belgesinin veri biçimi
↓
BSON
```

## Örnek 24 — BSON'u Bilmek Neden Önemli?

```text
ObjectId
Date
Decimal128
Binary
```

## Örnek 25 — BSON'u Bilmek Neden Önemli?

```text
MongoDB document'ı
↓
BSON ile temsil edilir
↓
BSON, JSON'dan daha fazla veri türünü
temsil edebilir
```

## Örnek 26 — Bölüm Özeti

```text
metin tabanlı,
taşınabilir bir veri formatı
```

## Örnek 27 — Bölüm Özeti

```text
MongoDB belgelerini temsil etmek için
kullanılan ikili belge formatı
```

## Örnek 28 — Bölüm Özeti

```text
Date
ObjectId
Binary
Decimal128
farklı tam sayı türleri
```

## Örnek 29 — Bölüm Özeti

```text
JavaScript Object
≠
JSON
≠
BSON
```

## Örnek 30 — Bölüm Özeti

```text
BSON
≠
Sıkıştırılmış JSON

Binary
≠
Her zaman daha küçük
```

## Örnek 31 — Sonraki Adım

```text
Interstellar
Inception
The Matrix
Arrival
...
```

## Örnek 32 — Sonraki Adım

```text
Collection
```
