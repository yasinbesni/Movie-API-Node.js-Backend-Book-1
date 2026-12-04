# Bölüm 67 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Aynı Kontrolleri Her Değişiklikten Sonra Elle Yapmak Zorlaşıyor

```text
GET /movies
↓
200 dönüyor mu?

POST /movies
↓
201 dönüyor mu?

GET /movies/:movieId
↓
doğru Movie geliyor mu?

PATCH /movies/:movieId
↓
alan gerçekten değişiyor mu?

DELETE /movies/:movieId
↓
doğru Movie siliniyor mu?
```

## Örnek 2 — Aynı Kontrolleri Her Değişiklikten Sonra Elle Yapmak Zorlaşıyor

```text
Collection
↓
Movie API Request'lerini bir arada tutacak

Environment
↓
localhost gibi değişebilen URL’leri tek yerde tutacak

Post-response testleri
↓
Response'un beklediğimiz gibi olup olmadığını otomatik kontrol edecek
```

## Örnek 3 — Önce Movie API İçin Bir Collection Oluşturalım

```text
GET Movies
POST Movie
GET Movie By Id
PATCH Movie
DELETE Movie
```

## Örnek 4 — Önce Movie API İçin Bir Collection Oluşturalım

```text
Movie API
├── GET Movies
├── POST Movie
├── GET Movie By Id
├── PATCH Movie
└── DELETE Movie
```

## Örnek 5 — URL'nin Aynı Kısmını Her Request'te Tekrar Yazıyoruz

```http
GET http://localhost:3000/movies
```

## Örnek 6 — URL'nin Aynı Kısmını Her Request'te Tekrar Yazıyoruz

```http
POST http://localhost:3000/movies
```

## Örnek 7 — URL'nin Aynı Kısmını Her Request'te Tekrar Yazıyoruz

```http
GET http://localhost:3000/movies/68c900000000000000000001
```

## Örnek 8 — URL'nin Aynı Kısmını Her Request'te Tekrar Yazıyoruz

```text
http://localhost:3000
```

## Örnek 9 — URL'nin Aynı Kısmını Her Request'te Tekrar Yazıyoruz

```text
http://localhost:3000
```

## Örnek 10 — URL'nin Aynı Kısmını Her Request'te Tekrar Yazıyoruz

```text
https://movie-api.example.com
```

## Örnek 11 — Postman Environment Nedir?

```text
baseUrl = http://localhost:3000
```

## Örnek 12 — Postman Environment Nedir?

```http
GET {{baseUrl}}/movies
```

## Örnek 13 — Postman Environment Nedir?

```text
{{baseUrl}}
```

## Örnek 14 — Postman Environment Nedir?

```text
baseUrl = http://localhost:3000
```

## Örnek 15 — Postman Environment Nedir?

```http
GET http://localhost:3000/movies
```

## Örnek 16 — `Local` Environment'ını Postman'de Oluşturalım

```text
Local
└── baseUrl = http://localhost:3000
```

## Örnek 17 — `Local` Environment'ını Aktif Edelim

```text
Local
```

## Örnek 18 — `Local` Environment'ını Aktif Edelim

```http
GET {{baseUrl}}/movies
```

## Örnek 19 — `Local` Environment'ını Aktif Edelim

```text
{{baseUrl}}
↓
aktif Local Environment
↓
http://localhost:3000
↓
GET http://localhost:3000/movies
```

## Örnek 20 — `Local` Environment'ını Aktif Edelim

```text
Local Environment var mı?
↓
baseUrl değeri yazıldı mı?
↓
Local aktif mi?
```

## Örnek 21 — Node.js Environment ile Postman Environment Nerede Kullanılır?

```env
PORT=3000
MONGODB_URL=...
```

## Örnek 22 — Node.js Environment ile Postman Environment Nerede Kullanılır?

```js
process.env.PORT
```

## Örnek 23 — Şimdi İlk Otomatik Kontrolümüzü Yazalım

```text
Status: 200 OK
```

## Örnek 24 — Şimdi İlk Otomatik Kontrolümüzü Yazalım

```text
Scripts
↓
Post-response
```

## Örnek 25 — Şimdi İlk Otomatik Kontrolümüzü Yazalım

```text
Send
↓
Postman Request'i gönderir
↓
Movie API Response döndürür
↓
Postman Response'u alır
↓
Post-response script çalışır
```

## Örnek 26 — Şimdi İlk Otomatik Kontrolümüzü Yazalım

```js
pm.test(
  "Status 200 olmalı",
  function () {
    pm.response.to.have.status(200);
  },
);
```

## Örnek 27 — Şimdi İlk Otomatik Kontrolümüzü Yazalım

```js
pm
```

## Örnek 28 — `pm` Nedir?

```js
const pm = ...;
```

## Örnek 29 — `pm` Nedir?

```text
pm.response
↓
şu anki HTTP Response

pm.test()
↓
bir test tanımlama

pm.expect()
↓
bir değer için beklenti yazma

pm.collectionVariables
↓
Collection variable'larını okuma veya değiştirme
```

## Örnek 30 — `pm` Nedir?

```text
pm
↓
Postman'in script içinde kullanmamız için verdiği hazır nesne
```

## Örnek 31 — İlk Testi Satır Satır Okuyalım

```js
pm.test(
  "Status 200 olmalı",
  function () {
    pm.response.to.have.status(200);
  },
);
```

## Örnek 32 — İlk Testi Satır Satır Okuyalım

```js
pm.test(...)
```

## Örnek 33 — İlk Testi Satır Satır Okuyalım

```text
Status 200 olmalı
```

## Örnek 34 — İlk Testi Satır Satır Okuyalım

```js
pm.response
```

## Örnek 35 — İlk Testi Satır Satır Okuyalım

```js
.to.have.status(200)
```

## Örnek 36 — Response Body'yi de Kontrol Edelim

```js
const body = pm.response.json();
```

## Örnek 37 — Response Body'yi de Kontrol Edelim

```js
pm.test(
  "data bir Array olmalı",
  function () {
    const body = pm.response.json();

    pm.expect(body.data)
      .to.be.an("array");
  },
);
```

## Örnek 38 — Response Body'yi de Kontrol Edelim

```js
pm.expect(body.data)
```

## Örnek 39 — Response Body'yi de Kontrol Edelim

```js
.to.be.an("array")
```

## Örnek 40 — Response Body'yi de Kontrol Edelim

```text
status === 200
ve
data bir Array
```

## Örnek 41 — Response Body'yi de Kontrol Edelim

```js
pm.test("Sayfalama bilgileri meta içinde olmalı", function () {
  const body = pm.response.json();

  pm.expect(body.meta).to.be.an("object");

  for (const key of ["page", "limit", "totalItems", "totalPages"]) {
    pm.expect(body.meta[key]).to.be.a("number");
  }

  pm.expect(body.meta.hasNext).to.be.a("boolean");
  pm.expect(body.meta.hasPrevious).to.be.a("boolean");
});
```

## Örnek 42 — Bir Sonraki Problem: POST'un Ürettiği `_id` Değeri

```json
{
  "message": "Film oluşturuldu.",
  "data": {
    "_id": "68c900000000000000000001",
    "title": "Postman Test",
    "releaseYear": 2024,
    "voteAverage": 8.4
  }
}
```

## Örnek 43 — Bir Sonraki Problem: POST'un Ürettiği `_id` Değeri

```http
GET /movies/68c900000000000000000001
```

## Örnek 44 — Bir Sonraki Problem: POST'un Ürettiği `_id` Değeri

```text
POST Movie
↓
Response'taki _id'yi al
↓
movieId adıyla sakla
↓
GET /movies/{{movieId}}
↓
PATCH /movies/{{movieId}}
↓
DELETE /movies/{{movieId}}
```

## Örnek 45 — `baseUrl` ile `movieId` Neden Aynı Yerde Tutulmuyor?

```text
baseUrl
↓
Local veya Production ortamına göre değişir
↓
Environment variable
```

## Örnek 46 — `baseUrl` ile `movieId` Neden Aynı Yerde Tutulmuyor?

```text
movieId
↓
POST Request'i çalışınca oluşur
↓
aynı Collection'daki sonraki Request'lerde kullanılır
↓
Collection variable
```

## Örnek 47 — POST Movie: Filmi Oluşturalım ve `movieId`yi Saklayalım

```http
POST {{baseUrl}}/movies
```

## Örnek 48 — POST Movie: Filmi Oluşturalım ve `movieId`yi Saklayalım

```json
{
  "title": "Postman Test {{$randomUUID}}",
  "releaseYear": 2024,
  "voteAverage": 8.4
}
```

## Örnek 49 — POST Movie: Filmi Oluşturalım ve `movieId`yi Saklayalım

```js
pm.collectionVariables.unset("movieId");
```

## Örnek 50 — POST Movie: Filmi Oluşturalım ve `movieId`yi Saklayalım

```js
let movieCreated = false;

pm.test("Film 201 ile oluşturulmalı ve _id dönmeli", function () {
  pm.response.to.have.status(201);

  const body = pm.response.json();

  pm.expect(body.data._id)
    .to.be.a("string")
    .and.match(/^[a-fA-F0-9]{24}$/);

  pm.collectionVariables.set("movieId", body.data._id);
  movieCreated = true;
});

if (!movieCreated) {
  pm.execution.setNextRequest(null);
}
```

## Örnek 51 — GET Movie By Id: Kaydettiğimiz `movieId`yi Kullanalım

```http
GET {{baseUrl}}/movies/{{movieId}}
```

## Örnek 52 — GET Movie By Id: Kaydettiğimiz `movieId`yi Kullanalım

```text
{{baseUrl}}
↓
aktif Local Environment

{{movieId}}
↓
Movie API Collection variable
```

## Örnek 53 — GET Movie By Id: Kaydettiğimiz `movieId`yi Kullanalım

```js
pm.test(
  "Film 200 ile gelmeli",
  function () {
    pm.response.to.have.status(200);
  },
);

pm.test(
  "Dönen id oluşturulan filmle aynı olmalı",
  function () {
    const body = pm.response.json();
    const movieId =
      pm.collectionVariables.get("movieId");

    pm.expect(body.data._id)
      .to.eql(movieId);
  },
);
```

## Örnek 54 — GET Movie By Id: Kaydettiğimiz `movieId`yi Kullanalım

```js
pm.collectionVariables.get("movieId")
```

## Örnek 55 — GET Movie By Id: Kaydettiğimiz `movieId`yi Kullanalım

```text
set()
↓
değeri sakla

get()
↓
saklanan değeri oku
```

## Örnek 56 — PATCH Movie: Status ile Birlikte Değişen Veriyi de Kontrol Edelim

```http
PATCH {{baseUrl}}/movies/{{movieId}}
```

## Örnek 57 — PATCH Movie: Status ile Birlikte Değişen Veriyi de Kontrol Edelim

```json
{
  "voteAverage": 9.1
}
```

## Örnek 58 — PATCH Movie: Status ile Birlikte Değişen Veriyi de Kontrol Edelim

```js
pm.test(
  "Film 200 ile güncellenmeli",
  function () {
    pm.response.to.have.status(200);
  },
);

pm.test(
  "voteAverage 9.1 olmalı",
  function () {
    const body = pm.response.json();

    pm.expect(body.data.voteAverage)
      .to.eql(9.1);
  },
);
```

## Örnek 59 — PATCH Movie: Status ile Birlikte Değişen Veriyi de Kontrol Edelim

```text
200 döndü mü?
↓
Request başarıyla tamamlandı mı?

voteAverage 9.1 oldu mu?
↓
PATCH yanıtında beklediğimiz yeni değer var mı?
```

## Örnek 60 — Güncellemenin Kaydedildiğini Yeni Bir İstekle Doğrulayalım

```http
GET {{baseUrl}}/movies/{{movieId}}
```

## Örnek 61 — Güncellemenin Kaydedildiğini Yeni Bir İstekle Doğrulayalım

```js
pm.test("Kaydedilen filmin puanı 9.1 olmalı", function () {
  pm.response.to.have.status(200);

  const body = pm.response.json();

  pm.expect(body.data._id)
    .to.eql(pm.collectionVariables.get("movieId"));
  pm.expect(body.data.voteAverage).to.eql(9.1);
});
```

## Örnek 62 — Geçersiz Body'yi de Test Edelim

```text
POST Movie - Invalid Body
```

## Örnek 63 — Geçersiz Body'yi de Test Edelim

```http
POST {{baseUrl}}/movies
```

## Örnek 64 — Geçersiz Body'yi de Test Edelim

```json
{
  "title": "   ",
  "releaseYear": "2024"
}
```

## Örnek 65 — Geçersiz Body'yi de Test Edelim

```http
400 Bad Request
```

## Örnek 66 — Geçersiz Body'yi de Test Edelim

```js
pm.test(
  "Geçersiz Body 400 dönmeli",
  function () {
    pm.response.to.have.status(400);
  },
);

pm.test(
  "Validation errors boş olmamalı",
  function () {
    const body = pm.response.json();

    pm.expect(body.errors)
      .to.be.an("array")
      .that.is.not.empty;
  },
);
```

## Örnek 67 — Geçersiz Body'yi de Test Edelim

```text
Joi Schema
↓
Validation Middleware
↓
Response sözleşmesi
↓
400 + errors
↓
Postman testi
```

## Örnek 68 — DELETE Movie: Oluşturduğumuz Test Verisini Temizleyelim

```http
DELETE {{baseUrl}}/movies/{{movieId}}
```

## Örnek 69 — DELETE Movie: Oluşturduğumuz Test Verisini Temizleyelim

```text
200 OK
+
silinen Movie verisi
```

## Örnek 70 — DELETE Movie: Oluşturduğumuz Test Verisini Temizleyelim

```js
pm.test(
  "Film 200 ile silinmeli",
  function () {
    pm.response.to.have.status(200);
  },
);

pm.test(
  "Silinen film doğru id'ye sahip olmalı",
  function () {
    const body = pm.response.json();
    const movieId =
      pm.collectionVariables.get("movieId");

    pm.expect(body.data._id)
      .to.eql(movieId);
  },
);
```

## Örnek 71 — DELETE Movie: Oluşturduğumuz Test Verisini Temizleyelim

```http
GET {{baseUrl}}/movies/{{movieId}}
```

## Örnek 72 — DELETE Movie: Oluşturduğumuz Test Verisini Temizleyelim

```js
pm.test("Silinen film artık bulunamamalı", function () {
  pm.response.to.have.status(404);

  const body = pm.response.json();
  pm.expect(body.message).to.eql("Film bulunamadı.");

  pm.collectionVariables.unset("movieId");
});
```

## Örnek 73 — Collection Runner ile Hepsini Sırayla Çalıştıralım

```text
Environment = Local

Request sırası =
GET Movies
POST Movie
GET Movie By Id
PATCH Movie
GET Movie By Id - After Update
POST Movie - Invalid Body
DELETE Movie
GET Movie By Id - After Delete
```

## Örnek 74 — Collection Runner ile Hepsini Sırayla Çalıştıralım

```text
GET Movies                      Passed
POST Movie                      Passed
GET Movie By Id                 Passed
PATCH Movie                     Passed
GET Movie By Id - After Update  Passed
POST Movie - Invalid Body       Passed
DELETE Movie                    Passed
GET Movie By Id - After Delete  Passed
```

## Örnek 75 — Collection Runner ile Hepsini Sırayla Çalıştıralım

```text
Film 200 ile güncellenmeli     Passed
voteAverage 9.1 olmalı         Failed
```

## Örnek 76 — Collection Runner ile Hepsini Sırayla Çalıştıralım

```text
Request çalıştı
↓
200 döndü

ama
↓
beklenen veri değişmedi
```

## Örnek 77 — Local ve Production İçin Aynı Request'leri Kullanabiliriz

```text
Local
└── baseUrl = http://localhost:3000
```

## Örnek 78 — Local ve Production İçin Aynı Request'leri Kullanabiliriz

```text
Production
└── baseUrl = https://movie-api.example.com
```

## Örnek 79 — Local ve Production İçin Aynı Request'leri Kullanabiliriz

```http
{{baseUrl}}/movies
```

## Örnek 80 — Local ve Production İçin Aynı Request'leri Kullanabiliriz

```text
Local aktif
↓
localhost API

Production aktif
↓
canlı API
```

## Örnek 81 — Postman Testleri Neyi Çözüyor, Neyi Çözmüyor?

```text
POST gerçekten 201 dönüyor mu?
PATCH gerçekten alanı değiştiriyor mu?
validation gerçekten 400 dönüyor mu?
DELETE gerçekten doğru Movie'yi siliyor mu?
```

## Örnek 82 — 🧠 Akılda Kalsın

```text
Collection
↓
Request'leri bir arada tutar

Local Environment
↓
baseUrl değerini sağlar

{{baseUrl}}
↓
Request gönderilmeden önce gerçek URL ile değiştirilir

Scripts → Post-response
↓
Response geldikten sonra JavaScript çalışır

pm
↓
Postman'in hazır verdiği nesne

pm.response
↓
mevcut Response

pm.test()
↓
test tanımı

pm.expect()
↓
beklenti

pm.collectionVariables.set()
↓
POST'tan gelen movieId değerini saklar

Collection Runner
↓
CRUD akışını sırayla çalıştırır
```

## Örnek 83 — 🧠 Akılda Kalsın

```text
önce
↓
Send
↓
Response'a gözümüzle bak

şimdi
↓
Send veya Runner
↓
önceden yazdığımız beklentiler otomatik kontrol edilsin
```

## Örnek 84 — Sonraki Adım

```text
hangi endpoint'ler var?
hangi Request Body gönderilmeli?
hangi query parameter'lar destekleniyor?
hangi Response yapıları dönebilir?
```

## Örnek 85 — Sonraki Adım

```text
API beklediğimiz gibi çalışıyor mu?
```

## Örnek 86 — Sonraki Adım

```text
API nasıl kullanılmalı?
```
