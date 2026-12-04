# Bölüm 31 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Önce Kodu Nereye Yazacağımızı Bilelim

```text
src/db/models/movie.js
```

## Örnek 2 — Önce Kodu Nereye Yazacağımızı Bilelim

```js
export const Movie =
  mongoose.models.Movie ||
  mongoose.model("Movie", movieSchema);
```

## Örnek 3 — Önce Kodu Nereye Yazacağımızı Bilelim

```text
Schema'yı tanımlamak
↓
Movie Model'ini oluşturmak
↓
Movie Model'ini export etmek
```

## Örnek 4 — Önce Kodu Nereye Yazacağımızı Bilelim

```text
src/scripts/createMovie.js
```

## Örnek 5 — Önce Kodu Nereye Yazacağımızı Bilelim

```js
import { Movie } from "../db/models/movie.js";
```

## Örnek 6 — Önce Kodu Nereye Yazacağımızı Bilelim

```text
src/scripts/createMovie.js
```

## Örnek 7 — Önce Kodu Nereye Yazacağımızı Bilelim

```text
src/db/models/movie.js
```

## Örnek 8 — Önce Kodu Nereye Yazacağımızı Bilelim

```text
createMovie.js
↓
../
↓
src klasörüne bir seviye çık
↓
db/models/movie.js
```

## Örnek 9 — Önce Kodu Nereye Yazacağımızı Bilelim

```text
src/scripts/createMovie.js
↓
../
↓
src
↓
db/models/movie.js
```

## Örnek 10 — Önce Kodu Nereye Yazacağımızı Bilelim

```js
"../db/models/movie.js"
```

## Örnek 11 — Önce Kodu Nereye Yazacağımızı Bilelim

```text
Movie.js
↓
movie.js
```

## Örnek 12 — Önce Kodu Nereye Yazacağımızı Bilelim

```js
import { Movie } from "../db/models/movie.js";

const movie = new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});

console.log(movie.title);
```

## Örnek 13 — Önce Kodu Nereye Yazacağımızı Bilelim

```text
Movie nerede tanımlandı?
↓
src/db/models/movie.js

Nasıl dışarı çıkarıldı?
↓
export

createMovie.js içine nasıl geldi?
↓
import

new Movie(...) nerede çalışıyor?
↓
src/scripts/createMovie.js
```

## Örnek 14 — Önce Kodu Nereye Yazacağımızı Bilelim

```bash
node src/scripts/createMovie.js
```

## Örnek 15 — `new Movie()` Yazdığımızda Ne Oluşuyor?

```js
new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});
```

## Örnek 16 — `new Movie()` Yazdığımızda Ne Oluşuyor?

```text
Movie Model
↓
new Movie(...)
↓
tek bir film
```

## Örnek 17 — `new Movie()` Yazdığımızda Ne Oluşuyor?

```js
const movie = new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});
```

## Örnek 18 — `new Movie()` Yazdığımızda Ne Oluşuyor?

```text
Movie
↓
Model

movie
↓
Interstellar'ı temsil eden
tek bir Mongoose Document
```

## Örnek 19 — Model ile Document Arasındaki Fark Ne?

```text
Movie
↓
Model

movie
↓
Document
```

## Örnek 20 — Model ile Document Arasındaki Fark Ne?

```text
film kayıtlarıyla çalışmamızı
sağlayan yapı
```

## Örnek 21 — Model ile Document Arasındaki Fark Ne?

```text
Interstellar
Dune
Arrival
```

## Örnek 22 — Model ile Document Arasındaki Fark Ne?

```text
Movie Model
│
├── Interstellar Document
├── Dune Document
└── Arrival Document
```

## Örnek 23 — Model ile Document Arasındaki Fark Ne?

```text
Model
↓
bütün film kayıtlarıyla çalışır

Document
↓
tek bir filmi temsil eder
```

## Örnek 24 — Peki Film Neden Atlas'ta Görünmüyor?

```js
const movie = new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});
```

## Örnek 25 — Peki Film Neden Atlas'ta Görünmüyor?

```text
new Movie(...)
↓
Mongoose Document oluştu
↓
bellekte duruyor
```

## Örnek 26 — Peki Film Neden Atlas'ta Görünmüyor?

```text
Document oluşturmak
≠
Document'ı kaydetmek
```

## Örnek 27 — Normal Bir JavaScript Object'ten Farkı Ne?

```js
const movie = {
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
};
```

## Örnek 28 — Normal Bir JavaScript Object'ten Farkı Ne?

```js
const movie = new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});
```

## Örnek 29 — Normal Bir JavaScript Object'ten Farkı Ne?

```js
movie.save();
```

## Örnek 30 — Normal Bir JavaScript Object'ten Farkı Ne?

```text
Normal object
↓
JavaScript verisi

Mongoose Document
↓
Mongoose tarafından oluşturulmuş
ve MongoDB ile çalışabilen kayıt nesnesi
```

## Örnek 31 — Kayıttan Önce Oluşturulan `_id`

```js
const movie = new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});

console.log(movie._id.toString());
```

## Örnek 32 — Kayıttan Önce Oluşturulan `_id`

```text
66c4f4d89f6a41e9b7a12345
```

## Örnek 33 — Kayıttan Önce Oluşturulan `_id`

```text
_id oluştu
≠
MongoDB'ye kaydedildi
```

## Örnek 34 — O Hâlde Filmi Nasıl Kaydedeceğiz?

```js
const movie = new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});
```

## Örnek 35 — O Hâlde Filmi Nasıl Kaydedeceğiz?

```js
save()
```

## Örnek 36 — O Hâlde Filmi Nasıl Kaydedeceğiz?

```js
await movie.save();
```

## Örnek 37 — O Hâlde Filmi Nasıl Kaydedeceğiz?

```text
new Movie(...)
↓
Mongoose Document oluşur
↓
bellekte durur

movie.save()
↓
MongoDB'ye kaydedilir
```

## Örnek 38 — O Hâlde Filmi Nasıl Kaydedeceğiz?

```text
new Movie()
↓
oluştur

save()
↓
kalıcı olarak kaydet
```

## Örnek 39 — Neden `await` Kullandık?

```js
await movie.save();
```

## Örnek 40 — Neden `await` Kullandık?

```text
MongoDB'ye kaydet
↓
işlemin tamamlanmasını bekle
↓
sonraki satıra geç
```

## Örnek 41 — Neden `await` Kullandık?

```js
await movie.save();

console.log("Film kaydedildi.");
```

## Örnek 42 — Kaydetmeden Önce Doğrulama

```js
title: {
  type: String,
  required: true,
}
```

## Örnek 43 — Kaydetmeden Önce Doğrulama

```text
movie.save()
↓
Schema kurallarını kontrol et
↓
uygunsa MongoDB'ye kaydet
```

## Örnek 44 — Kaydetmeden Önce Doğrulama

```text
Schema'da yazdığımız kurallar
kaydetme sırasında boşa gitmez.
```

## Örnek 45 — Şimdi Aynı Dosyayı Gerçek Kayda Hazırlayalım

```text
Movie Model'ini import ettik
↓
Interstellar Document'ını oluşturduk
↓
terminalde gördük
```

## Örnek 46 — Şimdi Aynı Dosyayı Gerçek Kayda Hazırlayalım

```text
MongoDB'ye bağlan
↓
Interstellar Document'ını oluştur
↓
save() ile kaydet
↓
bağlantıyı kapat
```

## Örnek 47 — Şimdi Aynı Dosyayı Gerçek Kayda Hazırlayalım

```js
import "dotenv/config";
import mongoose from "mongoose";

import { initMongoConnection } from "../db/initMongoConnection.js";
import { Movie } from "../db/models/movie.js";

const createMovie = async () => {
  try {
    await initMongoConnection();

    const movie = new Movie({
      title: "Interstellar",
      releaseYear: 2014,
      voteAverage: 8.7,
    });

    console.log("Kaydetmeden önce:");
    console.log(movie);

    await movie.save();

    console.log("Film başarıyla MongoDB'ye kaydedildi.");
  } catch (error) {
    console.error("Film kaydedilemedi:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createMovie();
```

## Örnek 48 — Bağlanma, Kaydetme ve Bağlantıyı Kapatma

```js
await initMongoConnection();
```

## Örnek 49 — Bağlanma, Kaydetme ve Bağlantıyı Kapatma

```js
const movie = new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});
```

## Örnek 50 — Bağlanma, Kaydetme ve Bağlantıyı Kapatma

```text
Interstellar için
bir Mongoose Document oluştur
```

## Örnek 51 — Bağlanma, Kaydetme ve Bağlantıyı Kapatma

```js
await movie.save();
```

## Örnek 52 — Bağlanma, Kaydetme ve Bağlantıyı Kapatma

```text
Document'ın verisini
MongoDB'ye kaydet
```

## Örnek 53 — Bağlanma, Kaydetme ve Bağlantıyı Kapatma

```js
await mongoose.disconnect();
```

## Örnek 54 — Bağlanma, Kaydetme ve Bağlantıyı Kapatma

```text
Bağlan
↓
Document oluştur
↓
Kaydet
↓
Bağlantıyı kapat
```

## Örnek 55 — Şimdi Terminale Geçebiliriz

```bash
node src/scripts/createMovie.js
```

## Örnek 56 — Şimdi Terminale Geçebiliriz

```text
createMovie.js
↓
createMovie()
↓
initMongoConnection()
↓
new Movie(...)
↓
movie.save()
```

## Örnek 57 — Şimdi Terminale Geçebiliriz

```text
MongoDB bağlantısı başarılı.

Kaydetmeden önce:
{
  title: 'Interstellar',
  releaseYear: 2014,
  voteAverage: 8.7,
  _id: ...
}

Film başarıyla MongoDB'ye kaydedildi.
```

## Örnek 58 — Şimdi Terminale Geçebiliriz

```text
Kaydetmeden önce bile _id vardı.
```

## Örnek 59 — Şimdi Terminale Geçebiliriz

```js
await movie.save();
```

## Örnek 60 — Kaydı Atlas’ta Kontrol Edelim

```text
Database
↓
Data Explorer
```

## Örnek 61 — Kaydı Atlas’ta Kontrol Edelim

```json
{
  "_id": "...",
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7
}
```

## Örnek 62 — Kaydı Atlas’ta Kontrol Edelim

```text
MongoDB'de kalıcı veri
```

## Örnek 63 — Database ve Collection Neden Şimdi Görünebilir?

```text
MongoDB'ye bağlanmak
≠
Database oluşturmak
```

## Örnek 64 — Database ve Collection Neden Şimdi Görünebilir?

```js
await movie.save();
```

## Örnek 65 — Database ve Collection Neden Şimdi Görünebilir?

```text
MongoDB bağlantısı
↓
henüz veri yok

ilk save()
↓
ilk veri yazıldı

sonuç
↓
movieApp
↓
movies
↓
Interstellar
```

## Örnek 66 — Mongoose Document ve MongoDB Document

```text
Mongoose Document
↓
save()
↓
MongoDB Document
```

## Örnek 67 — Bu Bölümde Asıl Öğrendiğimiz Şey

```text
new Movie(...)
↓
Document oluşturur

movie.save()
↓
Document'ın verisini MongoDB'ye kaydeder
```

## Örnek 68 — Bu Bölümde Asıl Öğrendiğimiz Şey

```text
_id oluştu
≠
MongoDB'ye kaydedildi
```

## Örnek 69 — Bu Bölümde Asıl Öğrendiğimiz Şey

```js
const movie = new Movie({
  title: "Interstellar",
  releaseYear: 2014,
  voteAverage: 8.7,
});

await movie.save();
```

## Örnek 70 — Bu Bölümde Asıl Öğrendiğimiz Şey

```text
1. Interstellar için
   bir Mongoose Document oluştur.

2. Bu Document'ı
   MongoDB'ye kaydet.
```

## Örnek 71 — Bölüm Özeti

```text
Kodda Interstellar var.
Peki neden Atlas'ta yok?
```

## Örnek 72 — Bölüm Özeti

```text
MongoDB'ye veri yazmaz.
```

## Örnek 73 — Bölüm Özeti

```text
_id var
≠
MongoDB'ye kaydedildi
```

## Örnek 74 — Bölüm Özeti

```js
await movie.save();
```

## Örnek 75 — Bölüm Özeti

```bash
node src/scripts/createMovie.js
```

## Örnek 76 — Bölüm Özeti

```text
movieApp
↓
movies
↓
Interstellar
```

## Örnek 77 — Bölüm Özeti

```text
MongoDB bağlantısı
✅

Schema
✅

Model
✅

Mongoose Document
✅

İlk MongoDB kaydı
✅
```
