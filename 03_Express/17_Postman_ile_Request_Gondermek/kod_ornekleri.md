# Bölüm 17 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Tarayıcının Adres Çubuğu Neden Yeterli Değil?

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});

app.post("/movies", (req, res) => {
  res.send("Yeni film ekleme isteği alındı.");
});

app.put("/movies/42", (req, res) => {
  res.send("Filmi değiştirme isteği alındı.");
});

app.patch("/movies/42", (req, res) => {
  res.send("Kısmi güncelleme isteği alındı.");
});

app.delete("/movies/42", (req, res) => {
  res.send("Film silme isteği alındı.");
});
```

## Örnek 2 — Tarayıcının Adres Çubuğu Neden Yeterli Değil?

```text
GET

POST

PUT

PATCH

DELETE
```

## Örnek 3 — Tarayıcının Adres Çubuğu Neden Yeterli Değil?

```text
http://localhost:3000/movies
```

## Örnek 4 — Tarayıcının Adres Çubuğu Neden Yeterli Değil?

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 5 — Tarayıcının Adres Çubuğu Neden Yeterli Değil?

```js
app.post("/movies", (req, res) => {
  res.send("Yeni film ekleme isteği alındı.");
});
```

## Örnek 6 — Tarayıcının Adres Çubuğu Neden Yeterli Değil?

```text
http://localhost:3000/movies
```

## Örnek 7 — Tarayıcının Adres Çubuğu Neden Yeterli Değil?

```text
Adres çubuğuna adres yazılır.
↓
Tarayıcı GET Request'i gönderir.
↓
app.get("/movies") Route'u çalışır.
```

## Örnek 8 — Tarayıcının Adres Çubuğu Neden Yeterli Değil?

```text
POST /movies

PUT /movies/42

PATCH /movies/42

DELETE /movies/42
```

## Örnek 9 — Postman Nedir?

```text
Postman
↓
Request gönderir.

Express uygulaması
↓
Request'i karşılar ve işler.

Postman
↓
Dönen Response'u gösterir.
```

## Örnek 10 — Postman Nedir?

```text
GET

POST

PUT

PATCH

DELETE
```

## Örnek 11 — Postman Nedir?

```text
Postman
↓
Request gönderen istemci

Express
↓
Request'i karşılayan sunucu uygulaması
```

## Örnek 12 — Postman Nedir?

```text
Postman'de HTTP yöntemi seçilir.
↓
Request'in gideceği adres yazılır.
↓
Request gönderilir.
↓
Express eşleşen Route'u bulur.
↓
Route'un fonksiyonu çalışır.
↓
Response Postman'e döner.
↓
Postman Response'u ekranda gösterir.
```

## Örnek 13 — Postman'i Hazırlayalım

```text
HTTP yöntemi

Request URL’si

Send düğmesi

Response alanı
```

## Örnek 14 — Postman'de Bir Request Nasıl Oluşturulur?

```text
HTTP yöntemini seç

Request URL’sini yaz

Send düğmesine bas
```

## Örnek 15 — Postman'de Bir Request Nasıl Oluşturulur?

```text
GET

POST

PUT

PATCH

DELETE
```

## Örnek 16 — Postman'de Bir Request Nasıl Oluşturulur?

```text
http://localhost:3000/movies
```

## Örnek 17 — Postman'de Bir Request Nasıl Oluşturulur?

```text
Tam Request URL’si
↓
http://localhost:3000/movies

Route'un yolu
↓
/movies
```

## Örnek 18 — Postman'de Bir Request Nasıl Oluşturulur?

```text
HTTP yöntemini seç
↓
Adresi yaz
↓
Send düğmesine bas
↓
Response'u incele
```

## Örnek 19 — İlk GET Request'imizi Gönderelim

```js
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});

app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});

app.get("/about", (req, res) => {
  res.send("Uygulama hakkında bilgiler");
});

app.get("/contact", (req, res) => {
  res.send("İletişim bilgileri");
});

app.post("/movies", (req, res) => {
  res.send("Yeni film ekleme isteği alındı.");
});

app.put("/movies/42", (req, res) => {
  res.send("Filmi değiştirme isteği alındı.");
});

app.patch("/movies/42", (req, res) => {
  res.send("Kısmi güncelleme isteği alındı.");
});

app.delete("/movies/42", (req, res) => {
  res.send("Film silme isteği alındı.");
});

app.listen(3000, () => {
  console.log("Server 3000 portunda çalışıyor.");
});
```

## Örnek 20 — İlk GET Request'imizi Gönderelim

```bash
npm run dev
```

## Örnek 21 — İlk GET Request'imizi Gönderelim

```text
Server 3000 portunda çalışıyor.
```

## Örnek 22 — İlk GET Request'imizi Gönderelim

```text
GET
```

## Örnek 23 — İlk GET Request'imizi Gönderelim

```text
http://localhost:3000/movies
```

## Örnek 24 — İlk GET Request'imizi Gönderelim

```text
GET http://localhost:3000/movies
```

## Örnek 25 — İlk GET Request'imizi Gönderelim

```text
Yöntem
↓
GET

Yol
↓
/movies
```

## Örnek 26 — İlk GET Request'imizi Gönderelim

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 27 — İlk GET Request'imizi Gönderelim

```text
Filmler görüntüleniyor.
```

## Örnek 28 — İlk GET Request'imizi Gönderelim

```text
200 OK
```

## Örnek 29 — İlk GET Request'imizi Gönderelim

```text
Postman Request'i gönderdi.
↓
Express Request'i aldı.
↓
Eşleşen GET Route'u bulundu.
↓
Route'un fonksiyonu çalıştı.
↓
Response Postman'e döndü.
```

## Örnek 30 — POST Request'i Gönderelim

```js
app.post("/movies", (req, res) => {
  res.send("Yeni film ekleme isteği alındı.");
});
```

## Örnek 31 — POST Request'i Gönderelim

```text
/movies
```

## Örnek 32 — POST Request'i Gönderelim

```text
POST
```

## Örnek 33 — POST Request'i Gönderelim

```text
http://localhost:3000/movies
```

## Örnek 34 — POST Request'i Gönderelim

```text
POST http://localhost:3000/movies
```

## Örnek 35 — POST Request'i Gönderelim

```text
POST

/movies
```

## Örnek 36 — POST Request'i Gönderelim

```js
app.post("/movies", (req, res) => {
  res.send("Yeni film ekleme isteği alındı.");
});
```

## Örnek 37 — POST Request'i Gönderelim

```text
Yeni film ekleme isteği alındı.
```

## Örnek 38 — POST Request'i Gönderelim

```text
200 OK
```

## Örnek 39 — POST Request'i Gönderelim

```text
/movies
```

## Örnek 40 — POST Request'i Gönderelim

```text
GET /movies
↓
Filmler görüntüleniyor.

POST /movies
↓
Yeni film ekleme isteği alındı.
```

## Örnek 41 — POST Request'i Gönderelim

```text
GET http://localhost:3000/movies
```

## Örnek 42 — POST Request'i Gönderelim

```text
Yol aynı olabilir.

Ancak yöntem değiştiğinde

eşleşen Route da değişir.
```

## Örnek 43 — PUT ve PATCH Request'lerini Gönderelim

```js
app.put("/movies/42", (req, res) => {
  res.send("Filmi değiştirme isteği alındı.");
});

app.patch("/movies/42", (req, res) => {
  res.send("Kısmi güncelleme isteği alındı.");
});
```

## Örnek 44 — PUT ve PATCH Request'lerini Gönderelim

```text
/movies/42
```

## Örnek 45 — PUT Request'i Gönderelim

```text
PUT
```

## Örnek 46 — PUT Request'i Gönderelim

```text
http://localhost:3000/movies/42
```

## Örnek 47 — PUT Request'i Gönderelim

```text
PUT http://localhost:3000/movies/42
```

## Örnek 48 — PUT Request'i Gönderelim

```js
app.put("/movies/42", (req, res) => {
  res.send("Filmi değiştirme isteği alındı.");
});
```

## Örnek 49 — PUT Request'i Gönderelim

```text
Filmi değiştirme isteği alındı.
```

## Örnek 50 — PATCH Request'i Gönderelim

```text
PATCH
```

## Örnek 51 — PATCH Request'i Gönderelim

```text
http://localhost:3000/movies/42
```

## Örnek 52 — PATCH Request'i Gönderelim

```text
PATCH http://localhost:3000/movies/42
```

## Örnek 53 — PATCH Request'i Gönderelim

```js
app.patch("/movies/42", (req, res) => {
  res.send("Kısmi güncelleme isteği alındı.");
});
```

## Örnek 54 — PATCH Request'i Gönderelim

```text
Kısmi güncelleme isteği alındı.
```

## Örnek 55 — PATCH Request'i Gönderelim

```text
/movies/42
```

## Örnek 56 — PATCH Request'i Gönderelim

```text
PUT /movies/42
↓
Filmi değiştirme isteği alındı.

PATCH /movies/42
↓
Kısmi güncelleme isteği alındı.
```

## Örnek 57 — DELETE Request'i Gönderelim

```js
app.delete("/movies/42", (req, res) => {
  res.send("Film silme isteği alındı.");
});
```

## Örnek 58 — DELETE Request'i Gönderelim

```text
DELETE
```

## Örnek 59 — DELETE Request'i Gönderelim

```text
http://localhost:3000/movies/42
```

## Örnek 60 — DELETE Request'i Gönderelim

```text
DELETE http://localhost:3000/movies/42
```

## Örnek 61 — DELETE Request'i Gönderelim

```text
Yöntem
↓
DELETE

Yol
↓
/movies/42
```

## Örnek 62 — DELETE Request'i Gönderelim

```js
app.delete("/movies/42", (req, res) => {
  res.send("Film silme isteği alındı.");
});
```

## Örnek 63 — DELETE Request'i Gönderelim

```text
Film silme isteği alındı.
```

## Örnek 64 — DELETE Request'i Gönderelim

```text
DELETE Request'i gönderildi.
↓
Eşleşen Route bulundu.
↓
Route'un fonksiyonu çalıştı.
↓
"Film silme isteği alındı." Response'u gönderildi.
```

## Örnek 65 — DELETE Request'i Gönderelim

```text
GET

POST

PUT

PATCH

DELETE
```

## Örnek 66 — Gönderdiğimiz Request'e Sunucu Nasıl Cevap Veriyor?

```text
Postman
↓
Request'i gönderir.

Express
↓
Request'i karşılar.

Route
↓
Yapılacak işlemi belirler.

Response
↓
Postman'e geri döner.
```

## Örnek 67 — Gönderdiğimiz Request'e Sunucu Nasıl Cevap Veriyor?

```text
PATCH http://localhost:3000/movies/42
```

## Örnek 68 — Gönderdiğimiz Request'e Sunucu Nasıl Cevap Veriyor?

```text
HTTP yöntemi
↓
PATCH

Yol
↓
/movies/42
```

## Örnek 69 — Gönderdiğimiz Request'e Sunucu Nasıl Cevap Veriyor?

```js
app.patch("/movies/42", (req, res) => {
  res.send("Kısmi güncelleme isteği alındı.");
});
```

## Örnek 70 — Gönderdiğimiz Request'e Sunucu Nasıl Cevap Veriyor?

```js
res.send("Kısmi güncelleme isteği alındı.");
```

## Örnek 71 — Gönderdiğimiz Request'e Sunucu Nasıl Cevap Veriyor?

```text
Request
↓
PATCH /movies/42

Eşleşen Route
↓
app.patch("/movies/42")

Çalışan kod
↓
res.send(...)

Response
↓
Kısmi güncelleme isteği alındı.
```

## Örnek 72 — Gönderdiğimiz Request'e Sunucu Nasıl Cevap Veriyor?

```text
Response Body
↓
Sunucunun gönderdiği içerik

Status Code
↓
Request'in sonucunu belirten kod

Response Time
↓
Cevabın ne kadar sürede geldiği

Response Size
↓
Dönen cevabın boyutu

Headers
↓
Response hakkında ek bilgiler
```

## Örnek 73 — Gönderdiğimiz Request'e Sunucu Nasıl Cevap Veriyor?

```text
Response Body

Status Code
```

## Örnek 74 — Gönderdiğimiz Request'e Sunucu Nasıl Cevap Veriyor?

```text
Status Code
↓
200 OK

Response Body
↓
Filmler görüntüleniyor.
```

## Örnek 75 — Gönderdiğimiz Request'e Sunucu Nasıl Cevap Veriyor?

```text
Postman Response oluşturmaz.

Postman Request'i gönderir.

Response'u Express uygulaması oluşturur.

Postman yalnızca dönen Response'u gösterir.
```

## Örnek 76 — Eşleşen Route Bulunamazsa Ne Olur?

```js
app.delete("/movies/42", (req, res) => {
  res.send("Film silme isteği alındı.");
});
```

## Örnek 77 — Eşleşen Route Bulunamazsa Ne Olur?

```text
POST /movies/42
```

## Örnek 78 — Eşleşen Route Bulunamazsa Ne Olur?

```text
POST + /movies/42
↓
Eşleşen Route yok
```

## Örnek 79 — Eşleşen Route Bulunamazsa Ne Olur?

```text
Cannot POST /movies/42
```

## Örnek 80 — Eşleşen Route Bulunamazsa Ne Olur?

```text
404 Not Found
```

## Örnek 81 — Eşleşen Route Bulunamazsa Ne Olur?

```text
404 Not Found
↓
Sunucuya ulaşıldı.

Fakat eşleşen Route bulunamadı.
```

## Örnek 82 — Sunucu Çalışmıyorsa Ne Olur?

```bash
npm run dev
```

## Örnek 83 — Sunucu Çalışmıyorsa Ne Olur?

```text
Doğru adres
↓
http://localhost:3000

Yanlış port
↓
http://localhost:4000
```

## Örnek 84 — Sunucu Çalışmıyorsa Ne Olur?

```text
404 Not Found
↓
Sunucuya ulaşıldı.
Eşleşen Route bulunamadı.

Bağlantı hatası
↓
Sunucuya ulaşılamadı.
```

## Örnek 85 — Sunucu Çalışmıyorsa Ne Olur?

```text
Sunucu çalışıyor mu?

Port doğru mu?

HTTP yöntemi doğru mu?

Route yolu doğru mu?
```

## Örnek 86 — Bölüm Özeti

```text
HTTP yöntemini seç

Request URL’sini yaz

Send düğmesine bas
```

## Örnek 87 — Bölüm Özeti

```text
GET /movies
```

## Örnek 88 — Bölüm Özeti

```text
POST /movies
```

## Örnek 89 — Bölüm Özeti

```text
PUT /movies/42

PATCH /movies/42

DELETE /movies/42
```

## Örnek 90 — Bölüm Özeti

```text
HTTP yöntemi + Yol
↓
Eşleşen Route
```

## Örnek 91 — Bölüm Özeti

```text
Response Body

Status Code

Response Time

Response Size

Headers
```

## Örnek 92 — Bölüm Özeti

```text
Postman
↓
Request gönderen istemci

Express
↓
Request'i karşılayan sunucu uygulaması
```

## Örnek 93 — Bölüm Özeti

```text
Eşleşen Route yok
↓
404 Not Found

Hedef portta dinleyen sunucu yok
↓
Bağlantı hatası
```

## Örnek 94 — Sonraki Adım

```text
POST /movies
```

## Örnek 95 — Sonraki Adım

```text
Başlığı

Yayın yılı

Puanı
```

## Örnek 96 — Sonraki Adım

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "rating": 8.7
}
```
