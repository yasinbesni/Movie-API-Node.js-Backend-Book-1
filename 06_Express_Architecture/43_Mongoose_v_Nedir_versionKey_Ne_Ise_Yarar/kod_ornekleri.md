# Bölüm 43 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Bu `__v: 0` Nereden Geldi?

```json
{
  "_id": "...",
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3,
  "createdAt": "2026-09-02T05:30:00.000Z",
  "updatedAt": "2026-09-02T05:30:00.000Z",
  "__v": 0
}
```

## Örnek 2 — versionKey ile __v Arasındaki Fark

```js
const exampleSchema = new mongoose.Schema(
  {
    title: String,
  },
  {
    versionKey: "version",
  },
);
```

## Örnek 3 — Array Değiştiğinde Neden Sürüm Kontrolüne İhtiyaç Duyarız?

```text
MongoDB
genres: ["Science Fiction", "Drama", "Adventure"]
__v: 0
```

## Örnek 4 — Array Değiştiğinde Neden Sürüm Kontrolüne İhtiyaç Duyarız?

```js
const movieA = await Movie.findById(movieId);
const movieB = await Movie.findById(movieId);
```

## Örnek 5 — Array Değiştiğinde Neden Sürüm Kontrolüne İhtiyaç Duyarız?

```js
movieA.genres.splice(0, 1);
await movieA.save();
```

## Örnek 6 — Array Değiştiğinde Neden Sürüm Kontrolüne İhtiyaç Duyarız?

```text
0 → Drama
1 → Adventure

__v: 1
```

## Örnek 7 — Array Değiştiğinde Neden Sürüm Kontrolüne İhtiyaç Duyarız?

```text
0 → Science Fiction
1 → Drama
2 → Adventure

__v: 0
```

## Örnek 8 — Mongoose Burada `__v`yi Nasıl Kullanıyor?

```js
movieB.set("genres.1", "Thriller");
```

## Örnek 9 — Mongoose Burada `__v`yi Nasıl Kullanıyor?

```text
movieB'nin belleği             MongoDB

0 → Science Fiction           0 → Drama
1 → Thriller                  1 → Adventure
2 → Adventure

__v: 0                        __v: 1
```

## Örnek 10 — save() Eski Sürümü Nasıl Kontrol Ediyor?

```js
const expectedVersion = movieB.__v;

const filter = {
  _id: movieB._id,
  __v: expectedVersion,
};
```

## Örnek 11 — save() Eski Sürümü Nasıl Kontrol Ediyor?

```js
{
  _id: movieB._id,
  __v: 0,
}
```

## Örnek 12 — save() Eski Sürümü Nasıl Kontrol Ediyor?

```text
_id aynı olacak
VE
__v değeri 0 olacak
```

## Örnek 13 — MongoDB Bu Koşulu Kontrol Ettiğinde Ne Olur?

```js
{
  _id: demoId,
  genres: ["Drama", "Adventure"],
  __v: 1,
}
```

## Örnek 14 — MongoDB Bu Koşulu Kontrol Ettiğinde Ne Olur?

```text
_id eşleşiyor mu?
↓
evet

__v: 0 koşulu sağlanıyor mu?
↓
hayır, güncel değer 1
```

## Örnek 15 — MongoDB Bu Koşulu Kontrol Ettiğinde Ne Olur?

```text
0 ≠ 1
↓
iki şartı birlikte sağlayan Document yok
```

## Örnek 16 — Eşleşme Bulunmadığını Mongoose Nasıl Anlıyor?

```js
{
  matchedCount: 0,
  modifiedCount: 0,
}
```

## Örnek 17 — Eşleşme Bulunmadığını Mongoose Nasıl Anlıyor?

```text
matchedCount
↓
arama koşuluna kaç Document uydu?
```

## Örnek 18 — Eşleşme Bulunmadığını Mongoose Nasıl Anlıyor?

```text
modifiedCount
↓
kaç Document'ın verisi değişti?
```

## Örnek 19 — Eşleşme Bulunmadığını Mongoose Nasıl Anlıyor?

```js
await movieB.save();
```

## Örnek 20 — Eşleşme Bulunmadığını Mongoose Nasıl Anlıyor?

```text
movieB bellekte __v: 0 taşıyor
↓
Mongoose sürüm kontrollü save() hazırlıyor
↓
MongoDB'ye _id + beklenen sürüm koşulu gönderiliyor
↓
MongoDB'deki gerçek __v: 1
↓
__v: 0 koşulu sağlanmıyor
↓
eşleşen kayıt yok
↓
Mongoose kaydetme işlemini başarısız kabul ediyor
↓
VersionError
```

## Örnek 21 — Bu Kontrol Neden Ayrı Bir find() ile Yapılmıyor?

```text
önce MongoDB'deki __v değerini oku
↓
0 mı diye kontrol et
↓
sonra kaydet
```

## Örnek 22 — VersionError Tam Olarak Ne Demek?

```text
Version
↓
sürüm

Error
↓
hata
```

## Örnek 23 — Hata Oluştuğunda Hangi İşlem Kaydedilmiş Olur?

```text
movieA
↓
ilk türü kaldırdı
↓
save() başarılı
↓
MongoDB güncellendi
```

## Örnek 24 — Hata Oluştuğunda Hangi İşlem Kaydedilmiş Olur?

```text
movieB
↓
eski array'e göre değişiklik hazırladı
↓
save() denendi
↓
VersionError
↓
bu kaydetme işlemi reddedildi
```

## Örnek 25 — Hata Oluştuğunda Hangi İşlem Kaydedilmiş Olur?

```text
MongoDB'deki güncel Document

genres: ["Drama", "Adventure"]
__v: 1
```

## Örnek 26 — Hatayı Kodda Nasıl Tanırız?

```js
try {
  await movieB.save();
} catch (error) {
  console.log(error.name);
}
```

## Örnek 27 — Hatayı Kodda Nasıl Tanırız?

```text
VersionError
```

## Örnek 28 — Hatayı Kodda Nasıl Tanırız?

```text
Bu Document için beklediğim sürüm 0 idi.
Sürüm koşuluna uygun bir kayıt bulunamadığı için kaydetme başarısız oldu.
```

## Örnek 29 — Hatayı Kodda Nasıl Tanırız?

```js
error.name
```

## Örnek 30 — Bu Davranışı Kendimiz de Görebilir miyiz?

```text
src/versionErrorDemo.js
```

## Örnek 31 — Deneme kodu

```js
import "dotenv/config";
import mongoose from "mongoose";

const demoSchema = new mongoose.Schema(
  {
    genres: [String],
  },
  {
    collection: "version_error_demos",
  },
);

const VersionDemo =
  mongoose.models.VersionDemo ||
  mongoose.model("VersionDemo", demoSchema);

const run = async () => {
  let demoId;

  try {
    await mongoose.connect(process.env.MONGODB_URL);

    const created = await VersionDemo.create({
      genres: [
        "Science Fiction",
        "Drama",
        "Adventure",
      ],
    });

    demoId = created._id;

    const movieA = await VersionDemo.findById(demoId);
    const movieB = await VersionDemo.findById(demoId);

    console.log("Başlangıç:", {
      a: movieA.__v,
      b: movieB.__v,
    });

    movieA.genres.splice(0, 1);
    await movieA.save();

    console.log("A kaydedildi:", {
      genres: movieA.genres,
      version: movieA.__v,
    });

    movieB.set("genres.1", "Thriller");

    try {
      await movieB.save();
    } catch (error) {
      console.log("Hata türü:", error.name);
      console.log("Hata mesajı:", error.message);
    }

    const current = await VersionDemo.findById(demoId);

    console.log("MongoDB'deki güncel kayıt:", {
      genres: current.genres,
      version: current.__v,
    });
  } finally {
    if (demoId) {
      await VersionDemo.deleteOne({ _id: demoId });
    }

    await mongoose.disconnect();
  }
};

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

## Örnek 32 — Kodun kritik kısmını okuyalım

```js
const created = await VersionDemo.create({
  genres: [
    "Science Fiction",
    "Drama",
    "Adventure",
  ],
});
```

## Örnek 33 — Kodun kritik kısmını okuyalım

```js
const movieA = await VersionDemo.findById(demoId);
const movieB = await VersionDemo.findById(demoId);
```

## Örnek 34 — Kodun kritik kısmını okuyalım

```js
movieA.genres.splice(0, 1);
await movieA.save();
```

## Örnek 35 — Kodun kritik kısmını okuyalım

```js
movieB.set("genres.1", "Thriller");
await movieB.save();
```

## Örnek 36 — Kodun kritik kısmını okuyalım

```bash
node src/versionErrorDemo.js
```

## Örnek 37 — VersionError Oluşursa Ne Yapmalıyız?

```text
Hata çıktı.
↓
Aynı save() işlemini tekrar dene.
```

## Örnek 38 — VersionError Oluşursa Ne Yapmalıyız?

```text
VersionError
↓
güncel Document'ı yeniden oku
↓
arada ne değiştiğini değerlendir
↓
istenen değişiklik hâlâ uygunsa
yeni bilgiye göre tekrar uygula
```

## Örnek 39 — Peki İki Kullanıcı Normal Bir Alanı Değiştirirse?

```js
{
  title: "Dune",
  releaseYear: 2021,
  __v: 0,
}
```

## Örnek 40 — Peki İki Kullanıcı Normal Bir Alanı Değiştirirse?

```js
const movieA = await Movie.findById(movieId);
const movieB = await Movie.findById(movieId);
```

## Örnek 41 — Peki İki Kullanıcı Normal Bir Alanı Değiştirirse?

```js
movieA.releaseYear = 2022;
await movieA.save();
```

## Örnek 42 — Peki İki Kullanıcı Normal Bir Alanı Değiştirirse?

```text
releaseYear: 2022
__v: 0
```

## Örnek 43 — Peki İki Kullanıcı Normal Bir Alanı Değiştirirse?

```js
movieB.releaseYear = 2025;
await movieB.save();
```

## Örnek 44 — Peki İki Kullanıcı Normal Bir Alanı Değiştirirse?

```text
2021 → A kaydeder → 2022
2022 → B kaydeder → 2025
```

## Örnek 45 — Normal Alanlarda da Sürüm Koruması İstersek?

```js
const exampleSchema = new mongoose.Schema(
  {
    releaseYear: Number,
  },
  {
    optimisticConcurrency: true,
  },
);
```

## Örnek 46 — Aynı Senaryoyu Koruma Açıkken İzleyelim

```js
movieA.releaseYear = 2022;
await movieA.save();
```

## Örnek 47 — Aynı Senaryoyu Koruma Açıkken İzleyelim

```js
{
  filter: {
    _id: movieA._id,
    __v: 0,
  },
  update: {
    $set: {
      releaseYear: 2022,
    },
    $inc: {
      __v: 1,
    },
  },
}
```

## Örnek 48 — `$set` ve `$inc` Ne Yapıyor?

```js
$set: {
  releaseYear: 2022,
}
```

## Örnek 49 — `$set` ve `$inc` Ne Yapıyor?

```js
$inc: {
  __v: 1,
}
```

## Örnek 50 — B Eski Sürümle Kaydetmeye Çalışırsa

```text
releaseYear: 2022
__v: 1
```

## Örnek 51 — B Eski Sürümle Kaydetmeye Çalışırsa

```js
movieB.releaseYear = 2025;
await movieB.save();
```

## Örnek 52 — B Eski Sürümle Kaydetmeye Çalışırsa

```text
B'nin beklediği sürüm → 0
MongoDB'deki sürüm   → 1
↓
Koşul eşleşmiyor
↓
VersionError
```

## Örnek 53 — `updatedAt` ve `__v` Farklı Bilgiler Tutar

```text
updatedAt → son değişiklik zamanı
__v       → Mongoose sürüm değeri
```
