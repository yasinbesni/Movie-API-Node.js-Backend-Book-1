# Bölüm 16 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Kullanıcı Her Zaman Yalnızca Bilgi mi İster?

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 2 — Kullanıcı Her Zaman Yalnızca Bilgi mi İster?

```text
Filmleri görüntülemek

Yeni bir film eklemek

Bir filmi güncellemek

Bir filmi silmek
```

## Örnek 3 — Kullanıcı Her Zaman Yalnızca Bilgi mi İster?

```text
/movies
```

## Örnek 4 — Kullanıcı Her Zaman Yalnızca Bilgi mi İster?

```text
Filmleri görmek

Yeni film eklemek

Bir filmi güncellemek

Bir filmi silmek
```

## Örnek 5 — Request Ne Yapmak İstediğini Nasıl Söyler?

```text
Hangi kaynak üzerinde işlem yapılacak?

Bu kaynak üzerinde hangi işlem yapılacak?
```

## Örnek 6 — Request Ne Yapmak İstediğini Nasıl Söyler?

```text
/movies
↓
Filmler görüntüleniyor.
```

## Örnek 7 — Request Ne Yapmak İstediğini Nasıl Söyler?

```text
GET /movies
↓
Filmleri görüntülemek

POST /movies
↓
Yeni bir film oluşturmak
```

## Örnek 8 — Request Ne Yapmak İstediğini Nasıl Söyler?

```text
Yol
↓
Hangi kaynak?

HTTP yöntemi
↓
Hangi işlem?
```

## Örnek 9 — HTTP Yöntemlerini Express'te Nasıl Kullanıyoruz?

```text
GET
↓
Bilgi veya kaynak istemek

POST
↓
Genellikle yeni bir veri oluşturmak

PUT
↓
Genellikle mevcut verinin tamamını değiştirmek

PATCH
↓
Genellikle mevcut verinin belirli alanlarını değiştirmek

DELETE
↓
Bir verinin silinmesini istemek
```

## Örnek 10 — HTTP Yöntemlerini Express'te Nasıl Kullanıyoruz?

```js
app.get();
app.post();
app.put();
app.patch();
app.delete();
```

## Örnek 11 — HTTP Yöntemlerini Express'te Nasıl Kullanıyoruz?

```text
GET
↓
HTTP yöntemi

get
↓
GET Request'lerini karşılayan Express metodu
```

## Örnek 12 — HTTP Yöntemlerini Express'te Nasıl Kullanıyoruz?

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 13 — HTTP Yöntemlerini Express'te Nasıl Kullanıyoruz?

```js
app.post("/movies", (req, res) => {
  res.send("Yeni film ekleme isteği alındı.");
});
```

## Örnek 14 — GET — Bilgi İstemek

```text
GET /movies
```

## Örnek 15 — GET — Bilgi İstemek

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});
```

## Örnek 16 — GET — Bilgi İstemek

```text
GET /movies
↓
Express eşleşen Route'u bulur.
↓
Route'un fonksiyonu çalışır.
↓
"Filmler görüntüleniyor." Response'u gönderilir.
```

## Örnek 17 — GET — Bilgi İstemek

```text
GET
↓
Bilgi veya kaynak istemek
```

## Örnek 18 — GET — Bilgi İstemek

```text
GET /movies
↓
Film listesini iste

GET /about
↓
Uygulama bilgilerini iste

GET /contact
↓
İletişim bilgilerini iste
```

## Örnek 19 — POST — Yeni Bir Veri Oluşturmak

```text
POST /movies
```

## Örnek 20 — POST — Yeni Bir Veri Oluşturmak

```js
app.post("/movies", (req, res) => {
  res.send("Yeni film ekleme isteği alındı.");
});
```

## Örnek 21 — POST — Yeni Bir Veri Oluşturmak

```text
POST
↓
çoğunlukla sunucuya yeni bir veri oluşturma isteği göndermek için kullanılır.
```

## Örnek 22 — POST — Yeni Bir Veri Oluşturmak

```text
GET /movies
↓
Filmleri görüntüle

POST /movies
↓
Yeni bir film oluştur
```

## Örnek 23 — POST — Yeni Bir Veri Oluşturmak

```text
/movies
```

## Örnek 24 — PUT ve PATCH — Mevcut Veriyi Güncellemek

```text
PUT

PATCH
```

## Örnek 25 — PUT

```text
PUT /movies/42
```

## Örnek 26 — PUT

```js
app.put("/movies/42", (req, res) => {
  res.send("Filmi değiştirme isteği alındı.");
});
```

## Örnek 27 — PUT

```text
PUT
↓
Verinin tamamını güncelle

/movies/42
↓
42 numaralı film
```

## Örnek 28 — PATCH

```text
PATCH /movies/42
```

## Örnek 29 — PATCH

```js
app.patch("/movies/42", (req, res) => {
  res.send("Kısmi güncelleme isteği alındı.");
});
```

## Örnek 30 — PATCH

```text
PUT
↓
Verinin tamamını güncelle

PATCH
↓
Verinin belirli alanlarını güncelle
```

## Örnek 31 — PATCH

```text
Başlık: Interstellar
Yıl: 2014
Puan: 8.7
```

## Örnek 32 — PATCH

```text
Puan: 8.8
```

## Örnek 33 — DELETE — Bir Veriyi Silmek

```text
DELETE /movies/42
```

## Örnek 34 — DELETE — Bir Veriyi Silmek

```js
app.delete("/movies/42", (req, res) => {
  res.send("Film silme isteği alındı.");
});
```

## Örnek 35 — DELETE — Bir Veriyi Silmek

```text
DELETE
↓
Bir veriyi silme isteği

/movies/42
↓
Silinmek istenen film
```

## Örnek 36 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```js
app.get("/movies", (req, res) => {
  res.send("Filmler görüntüleniyor.");
});

app.post("/movies", (req, res) => {
  res.send("Yeni film ekleme isteği alındı.");
});
```

## Örnek 37 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
/movies
```

## Örnek 38 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
GET

POST
```

## Örnek 39 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
GET /movies
↓
Filmler görüntüleniyor.

POST /movies
↓
Yeni film ekleme isteği alındı.
```

## Örnek 40 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
HTTP yöntemi + Yol
↓
Eşleşen Route
```

## Örnek 41 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
/movies
↓
Filmlerin tamamı
```

## Örnek 42 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
GET /movies
↓
Film listesini görüntüle

POST /movies
↓
Yeni bir film oluştur
```

## Örnek 43 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
/movies/42
```

## Örnek 44 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
/movies
↓
Filmlerin tamamı

/movies/42
↓
42 kimlikli belirli bir film
```

## Örnek 45 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```js
app.get("/movies/42", (req, res) => {
  res.send("Film bilgileri");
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

## Örnek 46 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
/movies/42
```

## Örnek 47 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
GET /movies/42
↓
Filmi görüntüle

PUT /movies/42
↓
Filmi tamamen güncelle

PATCH /movies/42
↓
Filmin belirli alanlarını güncelle

DELETE /movies/42
↓
Filmi sil
```

## Örnek 48 — Aynı Yol Farklı Yöntemlerle Kullanılabilir mi?

```text
Yol
↓
Hangi kaynak üzerinde işlem yapılacak?

HTTP yöntemi
↓
Kaynak üzerinde hangi işlem yapılacak?
```

## Örnek 49 — Route’ları Aynı Dosyada Birleştirelim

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

## Örnek 50 — Bu Yöntemleri Nasıl Deneyeceğiz?

```text
HTTP yöntemini seç
↓
Request'in gideceği adresi yaz
↓
Request'i gönder
↓
Dönen Response'u incele
```

## Örnek 51 — Bölüm Özeti

```text
GET
↓
Bilgi veya kaynak istemek

POST
↓
Yeni veri oluşturmak

PUT
↓
Mevcut verinin tamamını güncellemek

PATCH
↓
Mevcut verinin belirli alanlarını güncellemek

DELETE
↓
Bir veriyi silmek
```

## Örnek 52 — Bölüm Özeti

```js
app.get();
app.post();
app.put();
app.patch();
app.delete();
```

## Örnek 53 — Bölüm Özeti

```text
GET /movies
↓
Filmleri görüntüle

POST /movies
↓
Yeni film oluştur
```

## Örnek 54 — Bölüm Özeti

```text
HTTP yöntemi + Yol
↓
Route
```
