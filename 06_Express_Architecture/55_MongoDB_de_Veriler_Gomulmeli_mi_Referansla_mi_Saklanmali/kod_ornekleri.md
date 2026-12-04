# Bölüm 55 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Bir Filmin Dışındaki Bilgileri Nasıl Saklayacağız?

```json
{
  "_id": "...",
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7
}
```

## Örnek 2 — Bir Filmin Dışındaki Bilgileri Nasıl Saklayacağız?

```text
Interstellar
↓
Christopher Nolan
```

## Örnek 3 — Bir Filmin Dışındaki Bilgileri Nasıl Saklayacağız?

```json
{
  "title": "Interstellar",
  "director": "Christopher Nolan"
}
```

## Örnek 4 — Bir Filmin Dışındaki Bilgileri Nasıl Saklayacağız?

```text
name
birthYear
country
```

## Örnek 5 — Önce Aynı Veriyi İki Farklı Şekilde Saklayalım

```text
Interstellar
Oppenheimer
```

## Örnek 6 — 1. Yaklaşım: Yönetmeni Movie Document'ının İçine Gömmek

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7,
  "director": {
    "name": "Christopher Nolan",
    "birthYear": 1970,
    "country": "United Kingdom"
  }
}
```

## Örnek 7 — 1. Yaklaşım: Yönetmeni Movie Document'ının İçine Gömmek

```text
Movie Document
↓
director
↓
name
birthYear
country
```

## Örnek 8 — 1. Yaklaşım: Yönetmeni Movie Document'ının İçine Gömmek

```text
ilişkili veriyi Document'ın içine gömmek
```

## Örnek 9 — Embedding'in İlk Avantajını Hemen Görebiliriz

```http
GET /movies/MOVIE_ID
```

## Örnek 10 — Embedding'in İlk Avantajını Hemen Görebiliriz

```text
film adı
film yılı
puan
yönetmen adı
yönetmen doğum yılı
yönetmen ülkesi
```

## Örnek 11 — Embedding'in İlk Avantajını Hemen Görebiliriz

```text
Movie Document'ını getir
↓
film bilgisi + yönetmen bilgisi birlikte gelir
```

## Örnek 12 — Fakat Aynı Yönetmen Başka Bir Filmde de Varsa Ne Olur?

```json
{
  "title": "Oppenheimer",
  "releaseYear": 2023,
  "voteAverage": 8.6,
  "director": {
    "name": "Christopher Nolan",
    "birthYear": 1970,
    "country": "United Kingdom"
  }
}
```

## Örnek 13 — Fakat Aynı Yönetmen Başka Bir Filmde de Varsa Ne Olur?

```text
Interstellar
↓
Christopher Nolan bilgileri

Oppenheimer
↓
Christopher Nolan bilgileri
```

## Örnek 14 — Tekrarlanan Verinin Oluşturduğu Ek İşi Somut Görelim

```text
Interstellar içindeki director
↓
güncelle

Oppenheimer içindeki director
↓
güncelle

başka filmler varsa
↓
onları da güncelle
```

## Örnek 15 — Tekrarlanan Verinin Oluşturduğu Ek İşi Somut Görelim

```text
tek Query'de gelir
```

## Örnek 16 — 2. Yaklaşım: Yönetmeni Ayrı Bir Document Olarak Saklamak

```text
directors
```

## Örnek 17 — 2. Yaklaşım: Yönetmeni Ayrı Bir Document Olarak Saklamak

```json
{
  "_id": "DIRECTOR_ID",
  "name": "Christopher Nolan",
  "birthYear": 1970,
  "country": "United Kingdom"
}
```

## Örnek 18 — 2. Yaklaşım: Yönetmeni Ayrı Bir Document Olarak Saklamak

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7,
  "director": "DIRECTOR_ID"
}
```

## Örnek 19 — 2. Yaklaşım: Yönetmeni Ayrı Bir Document Olarak Saklamak

```json
{
  "title": "Oppenheimer",
  "releaseYear": 2023,
  "voteAverage": 8.6,
  "director": "DIRECTOR_ID"
}
```

## Örnek 20 — 2. Yaklaşım: Yönetmeni Ayrı Bir Document Olarak Saklamak

```text
Movie Document
↓
director ObjectId
↓
Director Document
```

## Örnek 21 — Referencing'in Somut Avantajı Nedir?

```text
Interstellar
Oppenheimer
```

## Örnek 22 — Referencing'in Somut Avantajı Nedir?

```js
// Interstellar
{
  title: "Interstellar",
  director: {
    name: "Christopher Nolan",
  },
}

// Oppenheimer
{
  title: "Oppenheimer",
  director: {
    name: "Christopher Nolan",
  },
}
```

## Örnek 23 — Referencing'in Somut Avantajı Nedir?

```text
Christopher Nolan bilgisi
↓
Interstellar içinde bir kez

Christopher Nolan bilgisi
↓
Oppenheimer içinde bir kez
```

## Örnek 24 — Referencing'in Somut Avantajı Nedir?

```text
Interstellar
↓
director bilgisini güncelle

Oppenheimer
↓
director bilgisini güncelle
```

## Örnek 25 — Referencing'in Somut Avantajı Nedir?

```js
{
  _id: "DIRECTOR_ID",
  name: "Christopher Nolan",
}
```

## Örnek 26 — Referencing'in Somut Avantajı Nedir?

```js
// Interstellar
{
  title: "Interstellar",
  director: "DIRECTOR_ID",
}

// Oppenheimer
{
  title: "Oppenheimer",
  director: "DIRECTOR_ID",
}
```

## Örnek 27 — Referencing'in Somut Avantajı Nedir?

```text
              Director
         Christopher Nolan
                ↑
                │
        aynı _id değerine
          referans verir
          ↗           ↖
Interstellar       Oppenheimer
```

## Örnek 28 — Referencing'in Somut Avantajı Nedir?

```text
Director Document
↓
Christopher Nolan bilgisini güncelle
```

## Örnek 29 — Referencing'in Somut Avantajı Nedir?

```text
Bu filmin yönetmeni hangi Director Document'ı?
```

## Örnek 30 — Referencing'in Somut Avantajı Nedir?

```text
kendi başına ayrı bir varlıksa
birden fazla Document tarafından kullanılıyorsa
kendi başına güncellenmesi gerekiyorsa
```

## Örnek 31 — Referencing'in Somut Avantajı Nedir?

```text
Interstellar
Oppenheimer
The Dark Knight
Inception
...
```

## Örnek 32 — Referencing Ek Veri Getirme İhtiyacı Doğurur

```json
{
  "title": "Interstellar",
  "director": "DIRECTOR_ID"
}
```

## Örnek 33 — Referencing Ek Veri Getirme İhtiyacı Doğurur

```text
Christopher Nolan
1970
United Kingdom
```

## Örnek 34 — Referencing Ek Veri Getirme İhtiyacı Doğurur

```text
DIRECTOR_ID
```

## Örnek 35 — Referencing Ek Veri Getirme İhtiyacı Doğurur

```text
Movie'yi getir
↓
yönetmen bilgisi zaten içinde
```

## Örnek 36 — Referencing Ek Veri Getirme İhtiyacı Doğurur

```js
populate()
```

## Örnek 37 — Embedding ve Referencing'i Aynı Örnek Üzerinden Karşılaştıralım

```json
{
  "title": "Interstellar",
  "director": {
    "name": "Christopher Nolan",
    "birthYear": 1970
  }
}
```

## Örnek 38 — Embedding ve Referencing'i Aynı Örnek Üzerinden Karşılaştıralım

```text
Movie
↓
yönetmen verisini kendi içinde taşır
```

## Örnek 39 — Embedding ve Referencing'i Aynı Örnek Üzerinden Karşılaştıralım

```json
{
  "title": "Interstellar",
  "director": "DIRECTOR_ID"
}
```

## Örnek 40 — Embedding ve Referencing'i Aynı Örnek Üzerinden Karşılaştıralım

```json
{
  "_id": "DIRECTOR_ID",
  "name": "Christopher Nolan",
  "birthYear": 1970
}
```

## Örnek 41 — Embedding ve Referencing'i Aynı Örnek Üzerinden Karşılaştıralım

```text
Movie
↓
yönetmenin _id değerini taşır
↓
yönetmen ayrı Document'tır
```

## Örnek 42 — Embedding mi Referencing mi? Kararı Nasıl Veririz?

```text
çoğu zaman ana veriyle birlikte okunuyorsa
ana Document olmadan fazla anlam taşımıyorsa
birlikte oluşturulup birlikte değişiyorsa
boyutu kontrollü kalıyorsa
```

## Örnek 43 — Embedding mi Referencing mi? Kararı Nasıl Veririz?

```text
kendi başına anlamlıysa
birçok Document tarafından paylaşılıyorsa
bağımsız güncelleniyorsa
çok büyüyebilecek bir liste oluşturuyorsa
```

## Örnek 44 — İlişkinin Türünü de Görelim

```text
Christopher Nolan
├── Interstellar
├── Oppenheimer
└── Inception
```

## Örnek 45 — İlişkinin Türünü de Görelim

```text
bir yönetmen
↓
birçok film
```

## Örnek 46 — İlişkinin Türünü de Görelim

```text
Movie
↓
bir Director
```

## Örnek 47 — İlişkinin Türünü de Görelim

```text
one-to-one
one-to-many
many-to-many
```

## Örnek 48 — İlişkinin Türünü de Görelim

```text
bir oyuncu → birçok film
bir film → birçok oyuncu
```

## Örnek 49 — İlişkinin Türünü de Görelim

```text
Director → Movies
```

## Örnek 50 — Movie API İçin Hangi Yaklaşımı Seçelim?

```text
birden fazla filme sahip olabilir
kendi bilgilerine sahip olabilir
ileride kendi Route'larına sahip olabilir
Movie'den bağımsız güncellenebilir
```

## Örnek 51 — Movie API İçin Hangi Yaklaşımı Seçelim?

```text
embedding kötüdür
```

## Örnek 52 — Movie API'de Referansı Kuralım

```text
src/db/models/director.js
```

## Örnek 53 — Movie API'de Referansı Kuralım

```js
import mongoose from "mongoose";

const directorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [
        true,
        "Yönetmen adı zorunludur.",
      ],
    },
    birthYear: {
      type: Number,
    },
    country: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

export const Director =
  mongoose.models.Director ||
  mongoose.model("Director", directorSchema);
```

## Örnek 54 — Movie API'de Referansı Kuralım

```text
Schema oluştur
↓
Model oluştur
```

## Örnek 55 — Movie API'de Referansı Kuralım

```js
import "./director.js";
```

## Örnek 56 — Movie Schema'ya Director Referansı Ekleyelim

```text
src/db/models/movie.js
```

## Örnek 57 — Movie Schema'ya Director Referansı Ekleyelim

```js
director: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Director",
},
```

## Örnek 58 — Movie Schema'ya Director Referansı Ekleyelim

```js
const movieSchema = new mongoose.Schema(
  {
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
    director: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Director",
    },
  },
  {
    timestamps: true,
  },
);
```

## Örnek 59 — `type: mongoose.Schema.Types.ObjectId` Ne Anlatıyor?

```js
type: mongoose.Schema.Types.ObjectId
```

## Örnek 60 — `type: mongoose.Schema.Types.ObjectId` Ne Anlatıyor?

```text
director alanında
↓
bir ObjectId değeri saklanacak
```

## Örnek 61 — `type: mongoose.Schema.Types.ObjectId` Ne Anlatıyor?

```json
{
  "title": "Interstellar",
  "director": "68c4f1a2b3c4d5e6f7890123"
}
```

## Örnek 62 — `ref: "Director"` Ne Anlatıyor?

```js
ref: "Director"
```

## Örnek 63 — `ref: "Director"` Ne Anlatıyor?

```text
director
↓
ObjectId
↓
Director Model'ındaki Document
```

## Örnek 64 — `ref: "Director"` Ne Anlatıyor?

```text
Director
```

## Örnek 65 — `ref: "Director"` Ne Anlatıyor?

```js
export const Director =
  mongoose.models.Director ||
  mongoose.model("Director", directorSchema);
```

## Örnek 66 — `ref: "Director"` Ne Anlatıyor?

```js
ref: "Director"
```

## Örnek 67 — Referansı Kurduk; İlişkili Veriyi Sonuca Nasıl Getireceğiz?

```text
veri modelini kur
↓
Movie hangi Director'a bağlı?
```

## Örnek 68 — Referansı Kurduk; İlişkili Veriyi Sonuca Nasıl Getireceğiz?

```text
referansı takip et
↓
Director'ın bilgilerini de Query sonucuna getir
```

## Örnek 69 — Referansı Kurduk; İlişkili Veriyi Sonuca Nasıl Getireceğiz?

```text
referencing
≠
populate
```

## Örnek 70 — Neden `director` Alanını Şimdilik `required` Yapmadık?

```text
director
```

## Örnek 71 — Array Gördüğümüzde Otomatik Olarak Embedding Yapmamalıyız

```text
actors
```

## Örnek 72 — Array Gördüğümüzde Otomatik Olarak Embedding Yapmamalıyız

```json
{
  "title": "Interstellar",
  "actors": [
    {
      "name": "Matthew McConaughey"
    },
    {
      "name": "Anne Hathaway"
    }
  ]
}
```

## Örnek 73 — Array Gördüğümüzde Otomatik Olarak Embedding Yapmamalıyız

```text
MongoDB array destekliyor
```

## Örnek 74 — Array Gördüğümüzde Otomatik Olarak Embedding Yapmamalıyız

```text
Actor kendi başına bir varlık mı?
Aynı Actor birçok filmde bulunacak mı?
Actor bilgileri bağımsız güncellenecek mi?
Liste zamanla ne kadar büyüyebilir?
```

## Örnek 75 — Çok Büyüyen İç İçe Listelere Dikkat

```js
reviews: []
```

## Örnek 76 — Çok Büyüyen İç İçe Listelere Dikkat

```text
sürekli büyüyen
çok yüksek sayıya ulaşabilen
bağımsız sorgulanması gereken
```

## Örnek 77 — Embedding İçin Daha Doğal Bir Movie Örneği Ne Olabilir?

```json
{
  "title": "Interstellar",
  "releaseInfo": {
    "year": 2014,
    "country": "USA"
  }
}
```

## Örnek 78 — Embedding İçin Daha Doğal Bir Movie Örneği Ne Olabilir?

```text
Movie olmadan ayrı bir varlık değilse
her zaman Movie ile birlikte okunuyorsa
küçük ve kontrollü bir yapıysa
```

## Örnek 79 — Bir Filmle Yönetmenini Gerçek Veride İlişkilendirelim

```js
import "dotenv/config";
import mongoose from "mongoose";
import { initMongoConnection } from "../db/initMongoConnection.js";
import { Movie } from "../db/models/movie.js";
import { Director } from "../db/models/director.js";

const movieId = process.argv[2];

if (!mongoose.isObjectIdOrHexString(movieId)) {
  console.error("Komutun sonuna filmin geçerli _id değerini yazın.");
  process.exitCode = 1;
} else {
  try {
    await initMongoConnection();

    const movie = await Movie.findById(movieId).exec();

    if (movie === null) {
      throw new Error("Bu _id değerine sahip film bulunamadı.");
    }

    let director = await Director.findOne({
      name: "Christopher Nolan",
      birthYear: 1970,
    }).exec();

    if (director === null) {
      director = new Director({
        name: "Christopher Nolan",
        birthYear: 1970,
        country: "United Kingdom",
      });

      await director.save();
    }

    movie.director = director._id;
    await movie.save();

    console.log("İlişkilendirilen film:", movie.title);
    console.log("Yönetmenin _id değeri:", director._id.toString());
  } catch (error) {
    console.error("İlişki kurulamadı:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
```

## Örnek 80 — Bir Filmle Yönetmenini Gerçek Veride İlişkilendirelim

```bash
node src/scripts/linkMovieDirector.js FILMIN_ID_DEGERI
```

## Örnek 81 — Movie ve Director Yapımız Artık Nasıl Görünüyor?

```json
{
  "_id": "68c4f1a2b3c4d5e6f7890123",
  "name": "Christopher Nolan",
  "birthYear": 1970,
  "country": "United Kingdom"
}
```

## Örnek 82 — Movie ve Director Yapımız Artık Nasıl Görünüyor?

```json
{
  "_id": "68c4f2a2b3c4d5e6f7890456",
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7,
  "director": "68c4f1a2b3c4d5e6f7890123"
}
```

## Örnek 83 — Movie ve Director Yapımız Artık Nasıl Görünüyor?

```text
Movie
Interstellar
↓
director
68c4f1a2...
↓
Director
Christopher Nolan
```

## Örnek 84 — 1. Aynı Yönetmeni İki Şekilde Modelleyin

```json
{
  "title": "Interstellar",
  "director": {
    "name": "Christopher Nolan",
    "birthYear": 1970
  }
}
```

## Örnek 85 — 1. Aynı Yönetmeni İki Şekilde Modelleyin

```json
{
  "title": "Oppenheimer",
  "director": {
    "name": "Christopher Nolan",
    "birthYear": 1970
  }
}
```

## Örnek 86 — 2. Aynı Modeli Referencing ile Yazın

```json
{
  "_id": "DIRECTOR_ID",
  "name": "Christopher Nolan",
  "birthYear": 1970
}
```

## Örnek 87 — 2. Aynı Modeli Referencing ile Yazın

```json
{
  "director": "DIRECTOR_ID"
}
```

## Örnek 88 — 3. Director Model'ını Projeye Ekleyin

```text
src/db/models/director.js
```

## Örnek 89 — 4. Movie Schema'ya Referansı Ekleyin

```js
director: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Director",
},
```

## Örnek 90 — 6. Karar Verme Alıştırması

```text
Movie'nin küçük releaseInfo bilgisi
Director
Actor
binlerce Review
```

## Örnek 91 — 6. Karar Verme Alıştırması

```text
Bu veri ana Document ile birlikte mi yaşar?

Bu veri bağımsız olarak paylaşılır veya büyür mü?
```

## Örnek 92 — 🧠 Akılda Kalsın

```text
ilişkili veriyi
↓
aynı Document'ın içine koy
```

## Örnek 93 — 🧠 Akılda Kalsın

```json
{
  "title": "Interstellar",
  "director": {
    "name": "Christopher Nolan"
  }
}
```

## Örnek 94 — 🧠 Akılda Kalsın

```text
ilişkili veriyi ayrı Document'ta tut
↓
ObjectId ile bağlantı kur
```

## Örnek 95 — 🧠 Akılda Kalsın

```json
{
  "title": "Interstellar",
  "director": "DIRECTOR_ID"
}
```

## Örnek 96 — 🧠 Akılda Kalsın

```js
director: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Director",
},
```

## Örnek 97 — 🧠 Akılda Kalsın

```text
ref var
↓
Director bilgileri otomatik gelir
```

## Örnek 98 — Sonraki Adım

```text
Movie
↓
director ObjectId
↓
Director
```

## Örnek 99 — Sonraki Adım

```js
Movie.findById(movieId);
```

## Örnek 100 — Sonraki Adım

```json
{
  "title": "Interstellar",
  "director": {
    "name": "Christopher Nolan",
    "birthYear": 1970
  }
}
```

## Örnek 101 — Sonraki Adım

```text
Movie içindeki director referansını takip et
↓
ilgili Director Document'ını bul
↓
sonuçta Director bilgilerini de getir
```

## Örnek 102 — Sonraki Adım

```js
populate()
```
