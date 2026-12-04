# Bölüm 26 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — ObjectId ve Sayısal Kimlikler

```text
_id: ObjectId("507f191e810c19729de860ea")
```

## Örnek 2 — ObjectId ve Sayısal Kimlikler

```text
document'ın kimlik field'ı
```

## Örnek 3 — ObjectId ve Sayısal Kimlikler

```text
ObjectId("507f191e810c19729de860ea")
```

## Örnek 4 — ObjectId ve Sayısal Kimlikler

```text
_id: 1
```

## Örnek 5 — ObjectId ve Sayısal Kimlikler

```text
_id: 2
```

## Örnek 6 — ObjectId ve Sayısal Kimlikler

```text
_id: 3
```

## Örnek 7 — Birden Fazla İşlemde Kimlik Üretimi

```text
1 → Interstellar

2 → Inception

3 → Arrival
```

## Örnek 8 — Birden Fazla İşlemde Kimlik Üretimi

```text
4
```

## Örnek 9 — Birden Fazla İşlemde Kimlik Üretimi

```text
4
```

## Örnek 10 — Birden Fazla İşlemde Kimlik Üretimi

```text
Son kullanılan numara neydi?

Sıradaki numarayı kim alacak?

Aynı numara iki kez üretildi mi?
```

## Örnek 11 — Birden Fazla İşlemde Kimlik Üretimi

```text
1, 2, 3
```

## Örnek 12 — Birden Fazla İşlemde Kimlik Üretimi

```text
1 → 2 → 3 → 4
```

## Örnek 13 — Birden Fazla İşlemde Kimlik Üretimi

```text
Merkezi sıra numarası
↓
Sıradaki değeri bilmek gerekir.

ObjectId
↓
Yeni kimlik doğrudan üretilebilir.
```

## Örnek 14 — 12 Baytlık Değerin 24 Karakterle Gösterimi

```text
507f191e810c19729de860ea
```

## Örnek 15 — 12 Baytlık Değerin 24 Karakterle Gösterimi

```text
anlamsız bir karakter yığını
```

## Örnek 16 — 12 Baytlık Değerin 24 Karakterle Gösterimi

```text
12 byte
```

## Örnek 17 — 12 Baytlık Değerin 24 Karakterle Gösterimi

```text
24 hexadecimal karakter
```

## Örnek 18 — 12 Baytlık Değerin 24 Karakterle Gösterimi

```text
ObjectId
↓
12 byte

Ekrandaki gösterimi
↓
24 hexadecimal karakter
```

## Örnek 19 — 12 Baytlık Değerin 24 Karakterle Gösterimi

```text
24 karakter
```

## Örnek 20 — 12 Baytlık Değerin 24 Karakterle Gösterimi

```text
24 byte
```

## Örnek 21 — 12 Baytlık Değerin 24 Karakterle Gösterimi

```text
12 byte
↓
24 hexadecimal karakter
```

## Örnek 22 — ObjectId’nin Üç Bileşeni

```text
507f191e810c19729de860ea
```

## Örnek 23 — ObjectId’nin Üç Bileşeni

```text
507f191e | 810c19729d | e860ea
```

## Örnek 24 — ObjectId’nin Üç Bileşeni

```text
4 byte
↓
zaman bilgisi

5 byte
↓
rastgele değer

3 byte
↓
sayaç
```

## Örnek 25 — ObjectId’nin Üç Bileşeni

```text
ObjectId
│
├── 4 byte → ne zaman oluşturuldu?
├── 5 byte → kimlikleri ayırmaya yardımcı olan rastgele değer
└── 3 byte → aynı anda üretilen kimlikleri ayırmaya yardımcı olan sayaç
```

## Örnek 26 — ObjectId’nin Üç Bileşeni

```text
Zaman bilgisi ne işe yarıyor?

Rastgele değer neden var?

Sayaç neden gerekiyor?
```

## Örnek 27 — Birinci Bileşen: Zaman Bilgisi

```text
4 byte
```

## Örnek 28 — Birinci Bileşen: Zaman Bilgisi

```text
timestamp
```

## Örnek 29 — Birinci Bileşen: Zaman Bilgisi

```text
ObjectId
↓
Oluşturulma zamanıyla ilgili
bir bilgi taşıyabilir.
```

## Örnek 30 — Kimliğin Üretilme Zamanı ve Kaydın Oluşturulma Zamanı

```text
ObjectId'nin oluşturulduğu zamanı
```

## Örnek 31 — Kimliğin Üretilme Zamanı ve Kaydın Oluşturulma Zamanı

```text
ObjectId timestamp'i
≠
uygulamadaki createdAt alanı
```

## Örnek 32 — Kimliğin Üretilme Zamanı ve Kaydın Oluşturulma Zamanı

```text
createdAt
```

## Örnek 33 — Kimliğin Üretilme Zamanı ve Kaydın Oluşturulma Zamanı

```text
kimlik yapısının bir parçası
```

## Örnek 34 — İkinci Bileşen: Sürece Ait Rastgele Değer

```text
Interstellar

Inception
```

## Örnek 35 — İkinci Bileşen: Sürece Ait Rastgele Değer

```text
timestamp
```

## Örnek 36 — İkinci Bileşen: Sürece Ait Rastgele Değer

```text
5 byte
↓
rastgele değer
```

## Örnek 37 — İkinci Bileşen: Sürece Ait Rastgele Değer

```text
Timestamp
↓
Zamanı ayırmaya yardım eder.

Rastgele değer
↓
Kimlikleri ayırmaya
ek katkı sağlar.
```

## Örnek 38 — Üçüncü Bileşen: Sayaç

```text
Interstellar

Inception

Arrival
```

## Örnek 39 — Üçüncü Bileşen: Sayaç

```text
zaman bilgisi aynı olabilir.

rastgele değer aynı olabilir.
```

## Örnek 40 — Üçüncü Bileşen: Sayaç

```text
3 byte
↓
sayaç
```

## Örnek 41 — Üçüncü Bileşen: Sayaç

```text
İlk ObjectId
↓
Sayaç: A

İkinci ObjectId
↓
Sayaç: A + 1

Üçüncü ObjectId
↓
Sayaç: A + 2
```

## Örnek 42 — Üçüncü Bileşen: Sayaç

```text
Aynı saniye
+
aynı çalışan uygulama
+
farklı sayaç değeri
↓
farklı ObjectId'ler
```

## Örnek 43 — Üçüncü Bileşen: Sayaç

```text
Zaman bilgisi
↓
Ne zaman?

Rastgele değer
↓
Hangi çalışan uygulama örneğiyle ilişkili?

Sayaç
↓
Aynı anda üretilenlerden hangisi?
```

## Örnek 44 — ObjectId Gerçekten Benzersiz mi?

```text
likely unique
```

## Örnek 45 — ObjectId Gerçekten Benzersiz mi?

```text
Evrenin hiçbir yerinde
asla aynı ObjectId oluşamaz.
```

## Örnek 46 — ObjectId Gerçekten Benzersiz mi?

```text
_id
```

## Örnek 47 — ObjectId Gerçekten Benzersiz mi?

```text
_id: A → Interstellar

_id: B → Inception
```

## Örnek 48 — ObjectId Gerçekten Benzersiz mi?

```text
_id: A → Interstellar

_id: A → Inception
```

## Örnek 49 — ObjectId Gerçekten Benzersiz mi?

```text
ObjectId
↓
Çakışma ihtimali çok düşük
kimlikler üretmeye yardım eder.

_id
↓
Aynı collection içinde
benzersiz olmak zorundadır.
```

## Örnek 50 — `_id` Alanı ve ObjectId Türü

```text
_id
↓
Kimlik field'ı

ObjectId(...)
↓
Bu field için yaygın kullanılan
BSON value türü
```

## Örnek 51 — `_id` Alanı ve ObjectId Türü

```text
_id
≠
ObjectId
```

## Örnek 52 — `_id` Alanı ve ObjectId Türü

```json
{
  "_id": 42,
  "title": "Interstellar"
}
```

## Örnek 53 — Peki Biz `_id` Yazmazsak?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```

## Örnek 54 — Peki Biz `_id` Yazmazsak?

```text
_id
```

## Örnek 55 — Peki Biz `_id` Yazmazsak?

```text
_id: ObjectId("...")
```

## Örnek 56 — Peki Biz `_id` Yazmazsak?

```text
Document hazırlanıyor.
↓
_id yok.
↓
Kimlik gerekiyor.
↓
ObjectId üretiliyor.
↓
_id alanına yerleştiriliyor.
↓
Document kaydediliyor.
```

## Örnek 57 — Peki Biz `_id` Yazmazsak?

```text
Ben bunu yazmadım.
```

## Örnek 58 — ObjectId Aynı Filmin İki Kez Eklenmesini Engeller mi?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014
}
```

## Örnek 59 — ObjectId Aynı Filmin İki Kez Eklenmesini Engeller mi?

```text
_id → A
title → Interstellar
```

## Örnek 60 — ObjectId Aynı Filmin İki Kez Eklenmesini Engeller mi?

```text
_id → B
title → Interstellar
```

## Örnek 61 — ObjectId Aynı Filmin İki Kez Eklenmesini Engeller mi?

```text
A ≠ B
```

## Örnek 62 — ObjectId Aynı Filmin İki Kez Eklenmesini Engeller mi?

```text
Bu film daha önce eklendi mi?
```

## Örnek 63 — ObjectId Aynı Filmin İki Kez Eklenmesini Engeller mi?

```text
Bu document hangisi?
```

## Örnek 64 — ObjectId Aynı Filmin İki Kez Eklenmesini Engeller mi?

```text
ObjectId
↓
Document'ları ayırmaya yardım eder.

Ama
↓
Aynı gerçek dünya verisinin
iki kez eklenmesini
tek başına engellemez.
```

## Örnek 65 — `_id` ile Sıralamanın Sınırları

```text
timestamp
↓
saniye hassasiyetindedir.
```

## Örnek 66 — Kimlik Üretiminde ObjectId’nin Sağladığı Kolaylık

```text
_id: 1
```

## Örnek 67 — Kimlik Üretiminde ObjectId’nin Sağladığı Kolaylık

```text
küçük,

hızlı üretilebilen,

çakışma olasılığı çok düşük,

merkezi bir sıra numarasına
bağımlı olmayan
```

## Örnek 68 — Kimlik Üretiminde ObjectId’nin Sağladığı Kolaylık

```text
Uzun ve karmaşık görünmek
```

## Örnek 69 — Kimlik Üretiminde ObjectId’nin Sağladığı Kolaylık

```text
Document'lar için
çakışma olasılığı çok düşük
kimlik değerleri üretmek
```

## Örnek 70 — Bölüm Özeti

```text
Neden _id değeri
1, 2, 3 değil?
```

## Örnek 71 — Bölüm Özeti

```text
12 byte
```

## Örnek 72 — Bölüm Özeti

```text
24 hexadecimal karakter
```

## Örnek 73 — Bölüm Özeti

```text
ObjectId
│
├── 4 byte → zaman bilgisi
├── 5 byte → rastgele değer
└── 3 byte → sayaç
```

## Örnek 74 — Bölüm Özeti

```text
_id
≠
ObjectId
```

## Örnek 75 — Bölüm Özeti

```text
_id
↓
Kimlik field'ı

ObjectId
↓
Bu field için
yaygın kullanılan BSON value türü
```

## Örnek 76 — Bölüm Özeti

```text
ObjectId
↓
Document kimliği

≠

Aynı verinin
iki kez eklenmesini önleyen kural
```

## Örnek 77 — Bölüm Özeti

```text
_id: ObjectId("507f191e810c19729de860ea")
```
