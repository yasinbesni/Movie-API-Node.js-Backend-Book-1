# Bölüm 56 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Yönetmenin `_id` Değerinden Bilgilerine Ulaşmak

```json
{
  "_id": "68c4f1a2b3c4d5e6f7890123",
  "name": "Christopher Nolan",
  "birthYear": 1970,
  "country": "United Kingdom"
}
```

## Örnek 2 — Yönetmenin `_id` Değerinden Bilgilerine Ulaşmak

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7,
  "director": "68c4f1a2b3c4d5e6f7890123"
}
```

## Örnek 3 — Yönetmenin `_id` Değerinden Bilgilerine Ulaşmak

```js
director: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Director",
},
```

## Örnek 4 — Yönetmenin `_id` Değerinden Bilgilerine Ulaşmak

```text
Movie Director'a referans veriyor
↓
ama Director bilgileri henüz Movie sonucuna gelmiyor
```

## Örnek 5 — Önce `populate()` Kullanmadan Sonuca Bakalım

```js
const movie = await Movie.findById(movieId).exec();
```

## Örnek 6 — Önce `populate()` Kullanmadan Sonuca Bakalım

```http
GET http://localhost:3000/movies/MOVIE_ID
```

## Örnek 7 — Önce `populate()` Kullanmadan Sonuca Bakalım

```json
{
  "message": "Film getirildi.",
  "data": {
    "_id": "MOVIE_ID",
    "title": "Interstellar",
    "releaseYear": 2014,
    "voteAverage": 8.7,
    "director": "68c4f1a2b3c4d5e6f7890123"
  }
}
```

## Örnek 8 — Önce `populate()` Kullanmadan Sonuca Bakalım

```text
director
↓
68c4f1a2b3c4d5e6f7890123
```

## Örnek 9 — Önce `populate()` Kullanmadan Sonuca Bakalım

```json
{
  "title": "Interstellar",
  "director": {
    "name": "Christopher Nolan",
    "birthYear": 1970,
    "country": "United Kingdom"
  }
}
```

## Örnek 10 — Önce `populate()` Kullanmadan Sonuca Bakalım

```text
Movie'yi bul
↓
director alanındaki ObjectId'yi oku
↓
ObjectId'nin işaret ettiği Director Document'ını bul
↓
Movie sonucunda Director bilgilerini de göster
```

## Örnek 11 — İlk `populate()` Kullanımımızı Yapalım

```js
const movie = await Movie.findById(movieId).exec();
```

## Örnek 12 — İlk `populate()` Kullanımımızı Yapalım

```js
.populate("director")
```

## Örnek 13 — İlk `populate()` Kullanımımızı Yapalım

```js
const movie = await Movie.findById(movieId)
  .populate("director")
  .exec();
```

## Örnek 14 — İlk `populate()` Kullanımımızı Yapalım

```text
findById(movieId)
↓
Movie Document'ını bul

populate("director")
↓
director referansını takip et
↓
ilgili Director Document'ını getir

exec()
↓
Query'yi çalıştır
```

## Örnek 15 — İlk `populate()` Kullanımımızı Yapalım

```json
{
  "message": "Film getirildi.",
  "data": {
    "_id": "MOVIE_ID",
    "title": "Interstellar",
    "releaseYear": 2014,
    "voteAverage": 8.7,
    "director": {
      "_id": "68c4f1a2b3c4d5e6f7890123",
      "name": "Christopher Nolan",
      "birthYear": 1970,
      "country": "United Kingdom",
      "createdAt": "...",
      "updatedAt": "...",
      "__v": 0
    }
  }
}
```

## Örnek 16 — İlk `populate()` Kullanımımızı Yapalım

```text
önce
↓
director: ObjectId

populate() sonrası
↓
director: Director bilgileri
```

## Örnek 17 — `populate("director")` Director Model'ını Nereden Biliyor?

```js
.populate("director")
```

## Örnek 18 — `populate("director")` Director Model'ını Nereden Biliyor?

```js
Director
```

## Örnek 19 — `populate("director")` Director Model'ını Nereden Biliyor?

```js
director: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Director",
},
```

## Örnek 20 — `populate("director")` Director Model'ını Nereden Biliyor?

```js
ref: "Director"
```

## Örnek 21 — `populate("director")` Director Model'ını Nereden Biliyor?

```text
director alanı populate edilirse
↓
hangi Model'a bakılacak?
↓
Director
```

## Örnek 22 — `populate("director")` Director Model'ını Nereden Biliyor?

```text
director = 68c4f1a2b3c4d5e6f7890123
```

## Örnek 23 — `populate("director")` Director Model'ını Nereden Biliyor?

```text
ref = Director
```

## Örnek 24 — `populate("director")` Director Model'ını Nereden Biliyor?

```text
Director Model'ına bak
↓
_id = 68c4f1a2b3c4d5e6f7890123 olan Document'ı bul
↓
director alanının sonucuna yerleştir
```

## Örnek 25 — `populate()` Veritabanındaki Movie Document'ını Değiştirir mi?

```json
{
  "title": "Interstellar",
  "director": "68c4f1a2b3c4d5e6f7890123"
}
```

## Örnek 26 — `populate()` Veritabanındaki Movie Document'ını Değiştirir mi?

```text
Movie
↓
Director ObjectId
```

## Örnek 27 — `populate()` Veritabanındaki Movie Document'ını Değiştirir mi?

```text
populate()
↓
Director verisini Movie'nin içine kaydet
```

## Örnek 28 — `populate()` Veritabanındaki Movie Document'ını Değiştirir mi?

```text
MongoDB'de Movie
↓
director: ObjectId

Query sırasında populate()
↓
ObjectId'nin işaret ettiği Director'ı getir
↓
Response hazırlanırken Director bilgisini göster
```

## Örnek 29 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```js
.populate("director")
```

## Örnek 30 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```text
_id
name
birthYear
country
createdAt
updatedAt
__v
```

## Örnek 31 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```text
hangi Document?
↓
filter

Document'ın hangi alanları?
↓
projection
```

## Örnek 32 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```text
name
birthYear
```

## Örnek 33 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```js
const movie = await Movie.findById(movieId)
  .populate({
    path: "director",
    select: {
      name: 1,
      birthYear: 1,
    },
  })
  .exec();
```

## Örnek 34 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```js
path: "director"
```

## Örnek 35 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```text
hangi referans alanı populate edilecek?
↓
director
```

## Örnek 36 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```js
select: {
  name: 1,
  birthYear: 1,
}
```

## Örnek 37 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```text
Director'dan hangi alanlar alınacak?
↓
name + birthYear
```

## Örnek 38 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```json
{
  "title": "Interstellar",
  "director": {
    "_id": "68c4f1a2b3c4d5e6f7890123",
    "name": "Christopher Nolan",
    "birthYear": 1970
  }
}
```

## Örnek 39 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```js
.populate({
  path: "director",
  select: {
    name: 1,
    birthYear: 1,
    _id: 0,
  },
})
```

## Örnek 40 — Director'ın Bütün Alanlarını Döndürmek Zorunda mıyız?

```text
Movie için select()
↓
Movie alanlarını belirler

populate içindeki select
↓
Director alanlarını belirler
```

## Örnek 41 — `getMovieById` Controller'ını Güncelleyelim

```text
src/controllers/movies.js
```

## Örnek 42 — `getMovieById` Controller'ını Güncelleyelim

```js
const movieQuery = Movie.findById(movieId)
  .populate({
    path: "director",
    select: {
      name: 1,
      birthYear: 1,
      country: 1,
      _id: 0,
    },
  });

const movie = await movieQuery.exec();
```

## Örnek 43 — `getMovieById` Controller'ını Güncelleyelim

```js
export const getMovieById = async (
  req,
  res,
) => {
  const { movieId } = req.params;

  if (!mongoose.isObjectIdOrHexString(movieId)) {
    return res.status(400).json({
      message: "Geçersiz film kimliği.",
    });
  }

  const movieQuery = Movie.findById(movieId)
    .populate({
      path: "director",
      select: {
        name: 1,
        birthYear: 1,
        country: 1,
        _id: 0,
      },
    });

  const movie = await movieQuery.exec();

  if (movie === null) {
    return res.status(404).json({
      message: "Film bulunamadı.",
    });
  }

  res.status(200).json({
    message: "Film getirildi.",
    data: movie,
  });
};
```

## Örnek 44 — `getMovieById` Controller'ını Güncelleyelim

```text
movieId geçerli mi?
↓
Movie'yi bul
↓
bulunamadıysa 404
↓
bulunduysa Response gönder
```

## Örnek 45 — `getMovieById` Controller'ını Güncelleyelim

```text
Movie bulunduğunda
↓
director referansını da getir
```

## Örnek 46 — Referans Verilen Director Bulunamazsa Ne Olur?

```js
ref: "Director"
```

## Örnek 47 — Referans Verilen Director Bulunamazsa Ne Olur?

```json
{
  "title": "Interstellar",
  "director": "68c4f1a2b3c4d5e6f7890123"
}
```

## Örnek 48 — Referans Verilen Director Bulunamazsa Ne Olur?

```js
Movie.findById(movieId)
  .populate("director")
```

## Örnek 49 — Referans Verilen Director Bulunamazsa Ne Olur?

```json
{
  "title": "Interstellar",
  "director": null
}
```

## Örnek 50 — Referans Verilen Director Bulunamazsa Ne Olur?

```text
Movie bulunamadı
↓
movie === null
↓
404 Film bulunamadı
```

## Örnek 51 — Referans Verilen Director Bulunamazsa Ne Olur?

```text
Movie bulundu
↓
Movie içinde director ObjectId var
↓
ama o Director Document'ı yok
↓
director: null
```

## Örnek 52 — Referans Verilen Director Bulunamazsa Ne Olur?

```text
referans tanımlamak
≠
referansın her zaman geçerli olduğunu garanti etmek
```

## Örnek 53 — Liste Query'sinde de `populate()` Kullanabilir miyiz?

```js
const moviesQuery = Movie.find(filter)
  .forMovieList()
  .skip(skip)
  .limit(limit)
  .lean();
```

## Örnek 54 — Liste Query'sinde de `populate()` Kullanabilir miyiz?

```js
const moviesQuery = Movie.find(filter)
  .forMovieList()
  .populate({
    path: "director",
    select: {
      name: 1,
      _id: 0,
    },
  })
  .skip(skip)
  .limit(limit)
  .lean();
```

## Örnek 55 — Liste Query'sinde de `populate()` Kullanabilir miyiz?

```json
{
  "_id": "MOVIE_ID",
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7,
  "director": {
    "name": "Christopher Nolan"
  }
}
```

## Örnek 56 — Liste Query'sinde de `populate()` Kullanabilir miyiz?

```text
find(filter)
↓
forMovieList()
↓
populate("director")
↓
skip + limit
↓
lean
↓
exec
```

## Örnek 57 — Movie ve Director Alanlarını Ayrı Ayrı Seçelim

```js
movieSchema.query.forMovieList = function () {
  return this
    .select({
      title: 1,
      releaseYear: 1,
      voteAverage: 1,
    })
    .sort({
      voteAverage: -1,
      releaseYear: -1,
      _id: 1,
    });
};
```

## Örnek 58 — Movie ve Director Alanlarını Ayrı Ayrı Seçelim

```js
movieSchema.query.forMovieList = function () {
  return this
    .select({
      title: 1,
      releaseYear: 1,
      voteAverage: 1,
      director: 1,
    })
    .sort({
      voteAverage: -1,
      releaseYear: -1,
      _id: 1,
    });
};
```

## Örnek 59 — Movie ve Director Alanlarını Ayrı Ayrı Seçelim

```js
.select({
  title: 1,
  releaseYear: 1,
  voteAverage: 1,
  director: 1,
})
```

## Örnek 60 — Movie ve Director Alanlarını Ayrı Ayrı Seçelim

```js
.populate({
  path: "director",
  select: {
    name: 1,
    _id: 0,
  },
})
```

## Örnek 61 — Movie ve Director Alanlarını Ayrı Ayrı Seçelim

```text
Movie select()
↓
Movie alanları

Director populate select
↓
Director alanları
```

## Örnek 62 — `populate()` ile `lean()` Birlikte Çalışır mı?

```js
Movie.find(filter)
  .populate("director")
  .lean();
```

## Örnek 63 — `populate()` ile `lean()` Birlikte Çalışır mı?

```text
Movie sonuçları
↓
sade object

populate edilen Director sonuçları
↓
sade object
```

## Örnek 64 — `populate()` Her Query'ye Otomatik Eklenmeli mi?

```text
film adı
yıl
puan
```

## Örnek 65 — `populate()` Her Query'ye Otomatik Eklenmeli mi?

```text
film adı
yönetmen adı
```

## Örnek 66 — `populate()` Her Query'ye Otomatik Eklenmeli mi?

```text
ref tanımladım
↓
her Query'de populate kullanmalıyım
```

## Örnek 67 — `populate()` Her Query'ye Otomatik Eklenmeli mi?

```text
populate()
↓
ilgili veriyi almak için ek veritabanı çalışması gerekir
```

## Örnek 68 — 1. Önce `populate()` Olmadan Deneyin

```js
const movie = await Movie.findById(movieId).exec();
```

## Örnek 69 — 1. Önce `populate()` Olmadan Deneyin

```json
{
  "director": "DIRECTOR_ID"
}
```

## Örnek 70 — 2. `populate("director")` Ekleyin

```js
const movie = await Movie.findById(movieId)
  .populate("director")
  .exec();
```

## Örnek 71 — 3. Director Alanlarını Sadeleştirin

```js
.populate({
  path: "director",
  select: {
    name: 1,
    birthYear: 1,
    _id: 0,
  },
})
```

## Örnek 72 — 3. Director Alanlarını Sadeleştirin

```text
name
birthYear
```

## Örnek 73 — 4. Liste Query'sinde Kullanın

```js
director: 1,
```

## Örnek 74 — 4. Liste Query'sinde Kullanın

```js
.populate({
  path: "director",
  select: {
    name: 1,
    _id: 0,
  },
})
```

## Örnek 75 — 5. Eksik Referans Durumunu Düşünün

```text
Movie'nin bulunması
ile
referans verilen Director'ın bulunması
aynı şey değildir.
```

## Örnek 76 — 🧠 Akılda Kalsın

```js
director: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Director",
},
```

## Örnek 77 — 🧠 Akılda Kalsın

```text
referans alanındaki ObjectId'yi kullanır
↓
ilgili Document'ı getirir
↓
Query sonucunda referans alanının yerine ilişkili veriyi koyar
```

## Örnek 78 — 🧠 Akılda Kalsın

```js
Movie.findById(movieId)
  .populate("director")
  .exec();
```

## Örnek 79 — 🧠 Akılda Kalsın

```js
.populate({
  path: "director",
  select: {
    name: 1,
    birthYear: 1,
    _id: 0,
  },
})
```

## Örnek 80 — 🧠 Akılda Kalsın

```text
director: ObjectId
```

## Örnek 81 — 🧠 Akılda Kalsın

```text
referans var
↓
her Query otomatik populate edilir
```

## Örnek 82 — Sonraki Adım

```json
{
  "name": "Christopher Nolan",
  "birthYear": 1970
}
```

## Örnek 83 — Sonraki Adım

```text
2026 - 1970
↓
56
```

## Örnek 84 — Sonraki Adım

```text
2027 - 1970
↓
57
```

## Örnek 85 — Sonraki Adım

```text
age: 56
```

## Örnek 86 — Sonraki Adım

```text
birthYear
↓
veritabanında saklanması anlamlı olan kaynak bilgi

age
↓
birthYear ve mevcut yıldan hesaplanabilecek türetilmiş bilgi
```
