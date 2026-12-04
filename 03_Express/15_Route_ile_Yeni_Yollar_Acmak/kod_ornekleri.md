# Bölüm 15 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Tek Bir Adres Yeterli mi?

```text
http://localhost:3000
```

## Örnek 2 — Tek Bir Adres Yeterli mi?

```text
Merhaba Express!
```

## Örnek 3 — Tek Bir Adres Yeterli mi?

```text
/
↓
Ana sayfa

/movies
↓
Filmler görüntüleniyor.

/about
↓
Uygulama hakkında bilgiler

/contact
↓
İletişim bilgileri
```

## Örnek 4 — Tek Bir Adres Yeterli mi?

```js
app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});
```

## Örnek 5 — Express Hangi Adrese Hangi Cevabı Göndereceğini Nasıl Biliyor?

```text
/movies
```

## Örnek 6 — Express Hangi Adrese Hangi Cevabı Göndereceğini Nasıl Biliyor?

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 7 — Express Hangi Adrese Hangi Cevabı Göndereceğini Nasıl Biliyor?

```js
app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});
```

## Örnek 8 — Express Hangi Adrese Hangi Cevabı Göndereceğini Nasıl Biliyor?

```text
/
↓
Merhaba Express!

/movies
↓
Filmler görüntüleniyor.
```

## Örnek 9 — Route Nedir?

```text
Request hangi yöntemle geliyor?

Request hangi adrese geliyor?
```

## Örnek 10 — Route Nedir?

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 11 — Bir Route Hangi Parçalardan Oluşur?

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 12 — Bir Route Hangi Parçalardan Oluşur?

```text
app
↓
Express uygulamasına ulaşmamızı sağlayan değişken

get
↓
GET Request'lerini karşılayan Express metodu

"/movies"
↓
Route'un yolu

(req, res) => {}
↓
Eşleşme olduğunda çalışacak fonksiyon
```

## Örnek 13 — Bir Route Hangi Parçalardan Oluşur?

```text
HTTP yöntemi

Yol

Eşleşme olduğunda çalışacak fonksiyon
```

## Örnek 14 — `app`

```js
app
```

## Örnek 15 — `get`

```js
app.get()
```

## Örnek 16 — `"/movies"`

```js
app.get("/movies")
```

## Örnek 17 — `(req, res) => {}`

```js
(req, res) => {
  res.send("Filmler görüntüleniyor.");
}
```

## Örnek 18 — `(req, res) => {}`

```text
req
↓
Gelen Request'i temsil eder.

res
↓
Response oluşturmak ve göndermek için kullanılır.
```

## Örnek 19 — `(req, res) => {}`

```text
Filmler görüntüleniyor.
```

## Örnek 20 — `(req, res) => {}`

```text
GET Request
↓
/movies adresine gelir.
↓
Express eşleşen Route'u bulur.
↓
Route'un fonksiyonu çalışır.
↓
"Filmler görüntüleniyor." Response'u gönderilir.
```

## Örnek 21 — İlk Yeni Route'umuzu Uygulamaya Ekleyelim

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 22 — İlk Yeni Route'umuzu Uygulamaya Ekleyelim

```js
app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});
```

## Örnek 23 — İlk Yeni Route'umuzu Uygulamaya Ekleyelim

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 24 — İlk Yeni Route'umuzu Uygulamaya Ekleyelim

```js
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});

app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});

app.listen(3000, () => {
  console.log("Server 3000 portunda çalışıyor.");
});
```

## Örnek 25 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
/
↓
Merhaba Express!

/movies
↓
Filmler görüntüleniyor.
```

## Örnek 26 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
/about
```

## Örnek 27 — Her Yol Farklı Bir Response Gönderebilir mi?

```js
app.get("/about", (req, res) => {
  res.send("Uygulama hakkında bilgiler");
});
```

## Örnek 28 — Her Yol Farklı Bir Response Gönderebilir mi?

```js
app.get("/contact", (req, res) => {
  res.send("İletişim bilgileri");
});
```

## Örnek 29 — Her Yol Farklı Bir Response Gönderebilir mi?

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

app.listen(3000, () => {
  console.log("Server 3000 portunda çalışıyor.");
});
```

## Örnek 30 — Her Yol Farklı Bir Response Gönderebilir mi?

```bash
npm run dev
```

## Örnek 31 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
http://localhost:3000
```

## Örnek 32 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
Merhaba Express!
```

## Örnek 33 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
http://localhost:3000/movies
```

## Örnek 34 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
Filmler görüntüleniyor.
```

## Örnek 35 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
http://localhost:3000/about
```

## Örnek 36 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
Uygulama hakkında bilgiler
```

## Örnek 37 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
http://localhost:3000/contact
```

## Örnek 38 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
İletişim bilgileri
```

## Örnek 39 — Her Yol Farklı Bir Response Gönderebilir mi?

```text
GET /
↓
Ana sayfa Route'u çalışır.

GET /movies
↓
Filmler Route'u çalışır.

GET /about
↓
Hakkında Route'u çalışır.

GET /contact
↓
İletişim Route'u çalışır.
```

## Örnek 40 — Tanımlanmayan Bir Adrese Gidilirse Ne Olur?

```text
/

/movies

/about

/contact
```

## Örnek 41 — Tanımlanmayan Bir Adrese Gidilirse Ne Olur?

```text
http://localhost:3000/profile
```

## Örnek 42 — Tanımlanmayan Bir Adrese Gidilirse Ne Olur?

```text
Cannot GET /profile
```

## Örnek 43 — Tanımlanmayan Bir Adrese Gidilirse Ne Olur?

```text
GET Request
↓
/profile adresine gelir.
↓
Express eşleşen Route'u arar.
↓
Eşleşen Route bulunamaz.
↓
404 Response gönderilir.
```

## Örnek 44 — Tanımlanmayan Bir Adrese Gidilirse Ne Olur?

```js
app.get("/profile", (req, res) => {
  res.send("Profil");
});
```

## Örnek 45 — Tanımlanmayan Bir Adrese Gidilirse Ne Olur?

```text
Eşleşen Route varsa
↓
Route'un içindeki işlem çalışır.

Bu uygulamada eşleşen Route yoksa
↓
Express varsayılan 404 Response’unu gönderir.
```

## Örnek 46 — Bölüm Özeti

```text
Yöntem
↓
GET

Yol
↓
/movies

Çalışacak fonksiyon
↓
(req, res) => {}
```

## Örnek 47 — Bölüm Özeti

```text
Route
↓
Belirli bir yöntem ve adrese gelen Request karşısında
hangi işlemin yapılacağını belirler.
```

## Örnek 48 — Bölüm Özeti

```text
Yöntem + Yol
↓
Eşleşen Route
↓
Çalışacak işlem
↓
Response
```

## Örnek 49 — Sonraki Adım

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 50 — Sonraki Adım

```text
GET

POST

PUT

PATCH

DELETE
```
