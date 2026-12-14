# Bölüm 59 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Gelen İsteğin Veri Biçimini Doğrulamak

```text
title
↓
zorunlu

releaseYear
↓
en az 1888

voteAverage
↓
0 ile 10 arasında
```

## Örnek 2 — Gelen İsteğin Veri Biçimini Doğrulamak

```json
{
  "title": "",
  "releaseYear": 1800,
  "voteAverage": 25
}
```

## Örnek 3 — Gelen İsteğin Veri Biçimini Doğrulamak

```text
HTTP Request
↓
createMovie Controller
↓
new Movie(...)
↓
Mongoose validation
↓
MongoDB
```

## Örnek 4 — Request Body’nin Tamamını Kontrol Etmek

```js
export const createMovie = async (req, res) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      message: "Film bilgilerini bir JSON nesnesi olarak gönderin.",
    });
  }

  const {
    title,
    releaseYear,
    voteAverage,
  } = req.body;

  const movie = new Movie({
    title,
    releaseYear,
    voteAverage,
  });

  await movie.save();

  res.status(201).json({
    message: "Film oluşturuldu.",
    data: movie,
  });
};
```

## Örnek 5 — Request Body’nin Tamamını Kontrol Etmek

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAvarage": 8.3
}
```

## Örnek 6 — Movie API'nin Alan Kuralları

```json
{
  "title": "   ",
  "releaseYear": "2014",
  "voteAverage": 8.7
}
```

## Örnek 7 — Film Adında Yalnızca Boşluk Bulunması

```json
{
  "title": ""
}
```

## Örnek 8 — Film Adında Yalnızca Boşluk Bulunması

```json
{
  "title": "   "
}
```

## Örnek 9 — Film Adında Yalnızca Boşluk Bulunması

```text
title
↓
yalnızca gönderilmiş olmak yetmez
↓
en az bir gerçek karakter içermeli
```

## Örnek 10 — Yılın JSON Number Olarak Gönderilmesi

```text
"2014"
↓
Mongoose casting
↓
2014
```

## Örnek 11 — Yılın JSON Number Olarak Gönderilmesi

```text
releaseYear
↓
JSON Body içinde gerçekten Number olarak gönderilmeli
```

## Örnek 12 — Yılın JSON Number Olarak Gönderilmesi

```json
{ "releaseYear": 2014 }
```

## Örnek 13 — Yılın JSON Number Olarak Gönderilmesi

```json
{ "releaseYear": "2014" }
```

## Örnek 14 — Yılın JSON Number Olarak Gönderilmesi

```text
Mongoose
↓
Document veritabanı kurallarına uygun mu?

Request validation
↓
İstemci endpoint'in beklediği veri biçimini gönderdi mi?
```

## Örnek 15 — Önce Aynı Kontrolü `if` ile Yapalım

```text
title
↓
String olmalı
zorunlu olmalı
yalnızca boşluklardan oluşmamalı

releaseYear
↓
gönderilmesi isteğe bağlı
gönderildiyse Number ve tam sayı olmalı
1888 veya daha büyük olmalı

voteAverage
↓
gönderilmesi isteğe bağlı
gönderildiyse Number olmalı
0–10 arasında olmalı
```

## Örnek 16 — Önce Aynı Kontrolü `if` ile Yapalım

```js
const allowedFields = [
  "title",
  "releaseYear",
  "voteAverage",
];

const unknownField = Object.keys(req.body).find(
  (field) => !allowedFields.includes(field),
);

if (unknownField !== undefined) {
  return res.status(400).json({
    message: `Desteklenmeyen alan: ${unknownField}`,
  });
}

const {
  title,
  releaseYear,
  voteAverage,
} = req.body;

if (
  typeof title !== "string" ||
  !/\S/.test(title)
) {
  return res.status(400).json({
    message: "title geçerli bir metin olmalı.",
  });
}

if (
  releaseYear !== undefined &&
  (
    typeof releaseYear !== "number" ||
    !Number.isSafeInteger(releaseYear) ||
    releaseYear < 1888
  )
) {
  return res.status(400).json({
    message: "releaseYear geçerli bir yıl olmalı.",
  });
}

if (
  voteAverage !== undefined &&
  (
    typeof voteAverage !== "number" ||
    !Number.isFinite(voteAverage) ||
    voteAverage < 0 ||
    voteAverage > 10
  )
) {
  return res.status(400).json({
    message: "voteAverage 0 ile 10 arasında olmalı.",
  });
}
```

## Örnek 17 — Önce Aynı Kontrolü `if` ile Yapalım

```text
Request geldi
↓
alanları tek tek kontrol et
↓
hata varsa 400 döndür
↓
geçerliyse kayıt işlemine devam et
```

## Örnek 18 — `if` Kontrolleri Büyümeye Başladığında Ne Olur?

```js
if (voteAverage !== undefined) {
  if (
    typeof voteAverage !== "number" ||
    !Number.isFinite(voteAverage) ||
    voteAverage < 0 ||
    voteAverage > 10
  ) {
    return res.status(400).json({
      message: "voteAverage 0 ile 10 arasında olmalı.",
    });
  }
}
```

## Örnek 19 — `if` Kontrolleri Büyümeye Başladığında Ne Olur?

```text
POST /movies
↓
title kontrolü
releaseYear kontrolü
voteAverage kontrolü

PATCH /movies/:movieId
↓
title kontrolü
releaseYear kontrolü
voteAverage kontrolü
```

## Örnek 20 — `if` Kontrolleri Büyümeye Başladığında Ne Olur?

```text
film oluştur
film güncelle
```

## Örnek 21 — `if` Kontrolleri Büyümeye Başladığında Ne Olur?

```text
title en fazla 120 karakter olsun
```

## Örnek 22 — `if` Kontrolleri Büyümeye Başladığında Ne Olur?

```text
Request Body kuralları
↓
tek yerde tanımlansın
↓
ayrı ayrı if bloklarına dağılmasın
↓
aynı kurallar tekrar kullanılabilsin
↓
validation sonucu düzenli biçimde alınabilsin
```

## Örnek 23 — `if` Kontrolleri Büyümeye Başladığında Ne Olur?

```text
createMovieSchema
↓
title nasıl olmalı?
releaseYear nasıl olmalı?
voteAverage nasıl olmalı?
```

## Örnek 24 — Request Doğrulaması Akışta Nereye Oturacak?

```text
HTTP Request
↓
Request Body doğrulaması
↓
geçersizse 400 Bad Request
↓
geçerliyse Controller'ın kayıt işlemi
↓
Mongoose validation
↓
MongoDB
```

## Örnek 25 — Joi Geldiğinde Mongoose Validation Neden Hâlâ Kalıyor?

```text
HTTP Request
↓
Joi
API'nin kabul ettiği veri biçimi
↓
Controller / uygulama kodu
↓
Mongoose
Movie Document'ın Schema kuralları
↓
MongoDB
```

## Örnek 26 — Joi'yi Projeye Ekleyelim

```bash
npm install joi
```

## Örnek 27 — Joi'yi Projeye Ekleyelim

```js
import Joi from "joi";
```

## Örnek 28 — Joi'yi Projeye Ekleyelim

```text
package.json
package-lock.json
```

## Örnek 29 — İlk Joi Schema'mızı Doğrudan Movie Üzerinden Yazalım

```text
src/validation/movieSchemas.js
```

## Örnek 30 — İlk Joi Schema'mızı Doğrudan Movie Üzerinden Yazalım

```js
import Joi from "joi";

export const createMovieSchema = Joi.object({
  title: Joi.string()
    .pattern(/\S/)
    .required(),

  releaseYear: Joi.number()
    .integer()
    .min(1888),

  voteAverage: Joi.number()
    .min(0)
    .max(10),
}).required();
```

## Örnek 31 — İlk Joi Schema'mızı Doğrudan Movie Üzerinden Yazalım

```js
Joi.object({
  ...
})
```

## Örnek 32 — İlk Joi Schema'mızı Doğrudan Movie Üzerinden Yazalım

```text
doğrulayacağımız değer
↓
bir object olmalı
↓
object içindeki alanların kuralları burada tanımlanacak
```

## Örnek 33 — İlk Joi Schema'mızı Doğrudan Movie Üzerinden Yazalım

```text
title
releaseYear
voteAverage
```

## Örnek 34 — `title`

```js
title: Joi.string()
  .pattern(/\S/)
  .required(),
```

## Örnek 35 — `title`

```text
title
↓
String olmalı
↓
içinde en az bir boşluk olmayan karakter bulunmalı
↓
alan mutlaka gönderilmeli
```

## Örnek 36 — `title`

```js
.pattern(/\S/)
```

## Örnek 37 — `title`

```js
/\S/
```

## Örnek 38 — `title`

```text
\S
```

## Örnek 39 — `title`

```text
title içinde
↓
en az bir whitespace olmayan karakter var mı?
```

## Örnek 40 — `title`

```text
"   "
↓
sadece whitespace
↓
pattern eşleşmez
```

## Örnek 41 — `title`

```text
"Dune"
↓
D, u, n, e whitespace değildir
↓
pattern eşleşir
```

## Örnek 42 — `title`

```json
{
  "title": "   "
}
```

## Örnek 43 — `title`

```json
{
  "title": "Dune"
}
```

## Örnek 44 — `releaseYear`

```js
releaseYear: Joi.number()
  .integer()
  .min(1888),
```

## Örnek 45 — `releaseYear`

```text
Number
↓
tam sayı
↓
1888 veya daha büyük
```

## Örnek 46 — `voteAverage`

```js
voteAverage: Joi.number()
  .min(0)
  .max(10),
```

## Örnek 47 — `voteAverage`

```text
0 <= voteAverage <= 10
```

## Örnek 48 — Az Önceki Hatalı Body'yi Joi ile Deneyelim

```js
const body = {
  title: "   ",
  releaseYear: "2014",
  voteAverage: 8.7,
};
```

## Örnek 49 — Az Önceki Hatalı Body'yi Joi ile Deneyelim

```js
const result = createMovieSchema.validate(
  body,
  {
    abortEarly: false,
    convert: false,
  },
);
```

## Örnek 50 — Az Önceki Hatalı Body'yi Joi ile Deneyelim

```text
true / false
```

## Örnek 51 — Az Önceki Hatalı Body'yi Joi ile Deneyelim

```js
const {
  error,
  value,
} = createMovieSchema.validate(
  body,
  {
    abortEarly: false,
    convert: false,
  },
);
```

## Örnek 52 — Az Önceki Hatalı Body'yi Joi ile Deneyelim

```text
error
↓
validation başarısızsa hata bilgisi
```

## Örnek 53 — Az Önceki Hatalı Body'yi Joi ile Deneyelim

```text
value
↓
validation sonucundaki kullanılabilir değer
```

## Örnek 54 — Az Önceki Hatalı Body'yi Joi ile Deneyelim

```text
title = "   "
↓
pattern kuralından geçmez

releaseYear = "2014"
↓
String
↓
Number bekleniyor
```

## Örnek 55 — Az Önceki Hatalı Body'yi Joi ile Deneyelim

```text
Request
↓
Controller'ın asıl işine geçmeden önce
↓
API sözleşmesine göre kontrol edildi
```

## Örnek 56 — `convert: false` Neden Özellikle Önemli?

```text
"2014"
```

## Örnek 57 — `convert: false` Neden Özellikle Önemli?

```js
convert: false
```

## Örnek 58 — `convert: false` Neden Özellikle Önemli?

```json
{
  "releaseYear": "2014"
}
```

## Örnek 59 — `convert: false` Neden Özellikle Önemli?

```json
{
  "releaseYear": 2014
}
```

## Örnek 60 — `abortEarly: false` Neden Kullanıyoruz?

```json
{
  "title": "   ",
  "releaseYear": "abc",
  "voteAverage": 15
}
```

## Örnek 61 — `abortEarly: false` Neden Kullanıyoruz?

```js
abortEarly: false
```

## Örnek 62 — `abortEarly: false` Neden Kullanıyoruz?

```text
ilk hata
↓
durma
↓
diğer alanları da kontrol et
↓
bulunan validation hatalarını birlikte döndür
```

## Örnek 63 — API'nin Tanımadığı Bir Alan Gönderilirse Ne Olacak?

```json
{
  "title": "Dune",
  "releaseYear": 2021,
  "voteAverage": 8.3,
  "isAdmin": true
}
```

## Örnek 64 — API'nin Tanımadığı Bir Alan Gönderilirse Ne Olacak?

```text
isAdmin
```

## Örnek 65 — API'nin Tanımadığı Bir Alan Gönderilirse Ne Olacak?

```text
Request Body
↓
yalnızca endpoint'in bildiği alanlar
```

## Örnek 66 — Joi Hata Mesajlarını Nereden Getiriyor?

```text
hata var
```

## Örnek 67 — Joi Hata Mesajlarını Nereden Getiriyor?

```json
{}
```

## Örnek 68 — Joi Hata Mesajlarını Nereden Getiriyor?

```text
"title" is required
```

## Örnek 69 — Joi Hata Mesajlarını Nereden Getiriyor?

```json
{
  "title": "Interstellar",
  "releaseYear": "2014"
}
```

## Örnek 70 — Joi Hata Mesajlarını Nereden Getiriyor?

```text
"releaseYear" must be a number
```

## Örnek 71 — Joi Hata Mesajlarını Nereden Getiriyor?

```text
"voteAverage" must be less than or equal to 10
```

## Örnek 72 — Joi Hangi Kuralın Hata Verdiğini de Söyler

```text
type
```

## Örnek 73 — Joi Hangi Kuralın Hata Verdiğini de Söyler

```js
.pattern(/\S/)
```

## Örnek 74 — Joi Hangi Kuralın Hata Verdiğini de Söyler

```js
{
  message: "...",
  path: ["title"],
  type: "string.pattern.base",
}
```

## Örnek 75 — Joi Hangi Kuralın Hata Verdiğini de Söyler

```text
string.pattern.base
```

## Örnek 76 — Joi Hangi Kuralın Hata Verdiğini de Söyler

```text
any.required
↓
zorunlu alan gönderilmedi

number.base
↓
Number beklenirken farklı tip geldi

number.integer
↓
Number geldi ama tam sayı değildi

number.min
↓
minimum sınırının altında kaldı

number.max
↓
maksimum sınırının üstüne çıktı

object.unknown
↓
Schema'da tanımlanmayan bir alan gönderildi
```

## Örnek 77 — Kendi Hata Mesajımızı Yazabilir miyiz?

```js
.messages({
  ...
})
```

## Örnek 78 — Kendi Hata Mesajımızı Yazabilir miyiz?

```js
title: Joi.string()
  .pattern(/\S/)
  .required()
  .messages({
    "string.base":
      "title String olmalıdır.",
    "string.empty":
      "title boş bırakılamaz.",
    "string.pattern.base":
      "title yalnızca boşluklardan oluşamaz.",
    "any.required":
      "title zorunludur.",
  }),
```

## Örnek 79 — Kendi Hata Mesajımızı Yazabilir miyiz?

```text
string.base hatası oluşursa
↓
"title String olmalıdır."

string.pattern.base hatası oluşursa
↓
"title yalnızca boşluklardan oluşamaz."

any.required hatası oluşursa
↓
"title zorunludur."
```

## Örnek 80 — Kendi Hata Mesajımızı Yazabilir miyiz?

```text
hangi veri geçerli?
```

## Örnek 81 — Kendi Hata Mesajımızı Yazabilir miyiz?

```text
kural başarısız olduğunda hangi mesaj gösterilecek?
```

## Örnek 82 — Kendi Hata Mesajımızı Yazabilir miyiz?

```js
releaseYear: Joi.number()
  .integer()
  .min(1888)
  .messages({
    "number.base":
      "releaseYear Number olmalıdır.",
    "number.integer":
      "releaseYear tam sayı olmalıdır.",
    "number.min":
      "releaseYear 1888 veya daha büyük olmalıdır.",
  }),

voteAverage: Joi.number()
  .min(0)
  .max(10)
  .messages({
    "number.base":
      "voteAverage Number olmalıdır.",
    "number.min":
      "voteAverage 0 veya daha büyük olmalıdır.",
    "number.max":
      "voteAverage 10 veya daha küçük olmalıdır.",
  }),
```

## Örnek 83 — Kendi Hata Mesajımızı Yazabilir miyiz?

```text
Joi default mesajları
↓
hızlıca kullanılabilir

kendi .messages() tanımlarımız
↓
API dilimize ve sözleşmemize göre özelleştirilebilir
```

## Örnek 84 — Kendi Hata Mesajımızı Yazabilir miyiz?

```js
export const createMovieSchema = Joi.object({
  title: Joi.string()
    .pattern(/\S/)
    .required()
    .messages({
      "string.base":
        "title String olmalıdır.",
      "string.empty":
        "title boş bırakılamaz.",
      "string.pattern.base":
        "title yalnızca boşluklardan oluşamaz.",
      "any.required":
        "title zorunludur.",
    }),

  releaseYear: Joi.number()
    .integer()
    .min(1888)
    .messages({
      "number.base":
        "releaseYear Number olmalıdır.",
      "number.integer":
        "releaseYear tam sayı olmalıdır.",
      "number.min":
        "releaseYear 1888 veya daha büyük olmalıdır.",
    }),

  voteAverage: Joi.number()
    .min(0)
    .max(10)
    .messages({
      "number.base":
        "voteAverage Number olmalıdır.",
      "number.min":
        "voteAverage 0 veya daha büyük olmalıdır.",
      "number.max":
        "voteAverage 10 veya daha küçük olmalıdır.",
    }),
}).required();
```

## Örnek 85 — Şimdi Joi'yi Gerçek `createMovie` Controller'ında Kullanalım

```text
src/controllers/movies.js
```

## Örnek 86 — Şimdi Joi'yi Gerçek `createMovie` Controller'ında Kullanalım

```js
import {
  createMovieSchema,
} from "../validation/movieSchemas.js";
```

## Örnek 87 — Şimdi Joi'yi Gerçek `createMovie` Controller'ında Kullanalım

```js
export const createMovie = async (req, res) => {
  const {
    error,
    value,
  } = createMovieSchema.validate(
    req.body,
    {
      abortEarly: false,
      convert: false,
    },
  );

  if (error !== undefined) {
    return res.status(400).json({
      message: "Geçersiz Request Body.",
      errors: error.details.map(
        (detail) => detail.message,
      ),
    });
  }

  const {
    title,
    releaseYear,
    voteAverage,
  } = value;

  const movie = new Movie({
    title,
    releaseYear,
    voteAverage,
  });

  await movie.save();

  res.status(201).json({
    message: "Film oluşturuldu.",
    data: movie,
  });
};
```

## Örnek 88 — `error.details.map(...)` Ne Yapıyor?

```js
errors: error.details.map(
  (detail) => detail.message,
),
```

## Örnek 89 — `error.details.map(...)` Ne Yapıyor?

```text
error.details
↓
[
  title hatası,
  releaseYear hatası,
  voteAverage hatası
]
```

## Örnek 90 — `error.details.map(...)` Ne Yapıyor?

```text
message
```

## Örnek 91 — `error.details.map(...)` Ne Yapıyor?

```js
error.details.map(
  (detail) => detail.message,
)
```

## Örnek 92 — `error.details.map(...)` Ne Yapıyor?

```text
her validation hatasını al
↓
onun message değerini seç
↓
yalnızca mesajlardan oluşan yeni listeyi oluştur
```

## Örnek 93 — `error.details.map(...)` Ne Yapıyor?

```text
req.body
↓
Joi
↓
error var mı?
├── evet → 400
└── hayır → value
             ↓
             Movie oluştur
```

## Örnek 94 — Neden `req.body` Yerine `value` Kullanıyoruz?

```js
value
```

## Örnek 95 — Neden `req.body` Yerine `value` Kullanıyoruz?

```text
Controller'ın asıl işi
↓
validation'dan geçmiş veriyle devam et
```

## Örnek 96 — 1. Geçerli Request

```http
POST http://localhost:3000/movies
```

## Örnek 97 — 1. Geçerli Request

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7
}
```

## Örnek 98 — 1. Geçerli Request

```text
Joi geçer
↓
Controller çalışır
↓
Mongoose validation çalışır
↓
film kaydedilir
↓
201 Created
```

## Örnek 99 — 2. `releaseYear` String Gönderelim

```json
{
  "title": "Interstellar",
  "releaseYear": "2014",
  "voteAverage": 8.7
}
```

## Örnek 100 — 2. `releaseYear` String Gönderelim

```text
convert: false
↓
"2014" String olarak kalır
↓
Joi Number bekler
↓
400 Bad Request
```

## Örnek 101 — 3. Birden Fazla Hata Gönderelim

```json
{
  "title": "   ",
  "releaseYear": "abc",
  "voteAverage": 15
}
```

## Örnek 102 — 4. Tanımadığımız Alanı Gönderelim

```json
{
  "title": "Dune",
  "isAdmin": true
}
```

## Örnek 103 — PATCH Aynı Sözleşmeyi Kullanabilir mi?

```http
PATCH /movies/:movieId
```

## Örnek 104 — PATCH Aynı Sözleşmeyi Kullanabilir mi?

```json
{
  "voteAverage": 9.1
}
```

## Örnek 105 — PATCH Aynı Sözleşmeyi Kullanabilir mi?

```js
export const updateMovieSchema = Joi.object({
  title: Joi.string()
    .pattern(/\S/)
    .messages({
      "string.base":
        "title String olmalıdır.",
      "string.empty":
        "title boş bırakılamaz.",
      "string.pattern.base":
        "title yalnızca boşluklardan oluşamaz.",
    }),

  releaseYear: Joi.number()
    .integer()
    .min(1888)
    .messages({
      "number.base":
        "releaseYear Number olmalıdır.",
      "number.integer":
        "releaseYear tam sayı olmalıdır.",
      "number.min":
        "releaseYear 1888 veya daha büyük olmalıdır.",
    }),

  voteAverage: Joi.number()
    .min(0)
    .max(10)
    .messages({
      "number.base":
        "voteAverage Number olmalıdır.",
      "number.min":
        "voteAverage 0 veya daha büyük olmalıdır.",
      "number.max":
        "voteAverage 10 veya daha küçük olmalıdır.",
    }),
})
  .required()
  .min(1)
  .messages({
    "object.min":
      "Güncellemek için en az bir alan gönderilmelidir.",
  });
```

## Örnek 106 — PATCH Aynı Sözleşmeyi Kullanabilir mi?

```json
{}
```

## Örnek 107 — PATCH Aynı Sözleşmeyi Kullanabilir mi?

```js
.min(1)
```

## Örnek 108 — PATCH Aynı Sözleşmeyi Kullanabilir mi?

```text
"en az bir desteklenen alan gönder"
```

## Örnek 109 — PATCH Aynı Sözleşmeyi Kullanabilir mi?

```text
.min(1)
↓
object içinde en az bir key olsun

Joi Schema
↓
tanımadığımız key'leri reddet
```

## Örnek 110 — PATCH Controller'da Ne Değişiyor?

```js
const {
  error,
  value,
} = updateMovieSchema.validate(
  req.body,
  {
    abortEarly: false,
    convert: false,
  },
);

if (error !== undefined) {
  return res.status(400).json({
    message: "Geçersiz Request Body.",
    errors: error.details.map(
      (detail) => detail.message,
    ),
  });
}
```

## Örnek 111 — PATCH Controller'da Ne Değişiyor?

```js
const {
  title,
  releaseYear,
  voteAverage,
} = value;
```

## Örnek 112 — PATCH Controller'da Ne Değişiyor?

```js
const hasUpdate =
  title !== undefined ||
  releaseYear !== undefined ||
  voteAverage !== undefined;
```

## Örnek 113 — PATCH Controller'da Ne Değişiyor?

```js
.min(1)
```

## Örnek 114 — PATCH Controller'da Ne Değişiyor?

```js
const fieldsToSet = {};

if (title !== undefined) {
  fieldsToSet.title = title;
}

if (releaseYear !== undefined) {
  fieldsToSet.releaseYear = releaseYear;
}

if (voteAverage !== undefined) {
  fieldsToSet.voteAverage = voteAverage;
}
```

## Örnek 115 — PATCH Controller'da Ne Değişiyor?

```text
Joi
↓
Request Body geçerli mi?

fieldsToSet
↓
veritabanı update işlemine hangi alanlar gidecek?
```

## Örnek 116 — PATCH Doğrulamasını Mevcut Model Kuralıyla Birleştirelim

```text
HTTP Request
↓
Joi
↓
Controller
↓
Mongoose
↓
MongoDB
```

## Örnek 117 — PATCH Doğrulamasını Mevcut Model Kuralıyla Birleştirelim

```text
Request validation var
↓
Mongoose validation gereksiz
```

## Örnek 118 — PATCH Doğrulamasını Mevcut Model Kuralıyla Birleştirelim

```text
Joi
↓
API'ye gelen veri

Mongoose
↓
veritabanına yazılan Document
```

## Örnek 119 — 🧠 Akılda Kalsın

```text
HTTP Request
↓
veritabanı işlemine geçmeden önce
↓
API'nin kabul ettiği veri biçimine uyuyor mu?
```

## Örnek 120 — 🧠 Akılda Kalsın

```text
Request sözleşmesi
↓
kodla görünür hâle gelir
```

## Örnek 121 — 🧠 Akılda Kalsın

```js
.messages({
  "hata.kodu": "Kendi mesajımız",
})
```

## Örnek 122 — 🧠 Akılda Kalsın

```text
Document kuralları
↓
korunmaya devam eder
```

## Örnek 123 — 🧠 Akılda Kalsın

```text
Joi ≠ Mongoose validation'ın yerine geçen şey
```

## Örnek 124 — 🧠 Akılda Kalsın

```text
Joi
+
Mongoose validation
↓
farklı katmanlarda iki koruma
```

## Örnek 125 — 🧠 Akılda Kalsın

```json
{
  "title": "   ",
  "releaseYear": "2014",
  "voteAverage": 15
}
```

## Örnek 126 — Sonraki Adım

```text
schema.validate(req.body)
↓
error kontrolü
↓
400 Response
```

## Örnek 127 — Sonraki Adım

```text
Request
↓
Validation Middleware
↓
Controller
```
