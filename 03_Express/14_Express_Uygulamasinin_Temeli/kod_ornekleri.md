# Bölüm 14 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — index.js Artık Ne Yapacak?

```text
movie-api
```

## Örnek 2 — index.js Artık Ne Yapacak?

```text
node_modules/
package.json
package-lock.json
```

## Örnek 3 — index.js Artık Ne Yapacak?

```text
movie-api/
├── node_modules/
├── index.js
├── movieData.js
├── movieUtils.js
├── createMessage.js
├── package.json
└── package-lock.json
```

## Örnek 4 — index.js Artık Ne Yapacak?

```text
index.js
```

## Örnek 5 — Kodun Tamamını Önce Görelim

```js
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});

app.listen(3000, () => {
  console.log("Server 3000 portunda çalışıyor.");
});
```

## Örnek 6 — Kodun Tamamını Önce Görelim

```text
import express from "express";
↓
Express paketini bu dosyada kullan.

const app = express();
↓
Express uygulamasını oluştur.

app.get(...)
↓
Bir Request geldiğinde ne yapılacağını belirt.

res.send(...)
↓
Response gönder.

app.listen(...)
↓
Uygulamanın Request beklemeye başlamasını sağla.
```

## Örnek 7 — Kurduğumuz Express Paketine Nasıl Ulaşıyoruz?

```js
import express from "express";
```

## Örnek 8 — Kurduğumuz Express Paketine Nasıl Ulaşıyoruz?

```js
import { movies } from "./movieData.js";
```

## Örnek 9 — Kurduğumuz Express Paketine Nasıl Ulaşıyoruz?

```js
"express"
```

## Örnek 10 — Kurduğumuz Express Paketine Nasıl Ulaşıyoruz?

```text
./
```

## Örnek 11 — Kurduğumuz Express Paketine Nasıl Ulaşıyoruz?

```text
"./movieData.js"
↓
Yerel dosya

"express"
↓
Kurulu npm paketi
```

## Örnek 12 — Kurduğumuz Express Paketine Nasıl Ulaşıyoruz?

```js
import express from "express";
```

## Örnek 13 — Kurduğumuz Express Paketine Nasıl Ulaşıyoruz?

```text
npm install express
↓
Express'i projeye ekler.

import express from "express";
↓
Kurulu Express paketini
bu dosyada kullanmamızı sağlar.
```

## Örnek 14 — Express Uygulaması Nasıl Oluşuyor?

```js
const app = express();
```

## Örnek 15 — Express Uygulaması Nasıl Oluşuyor?

```js
express()
```

## Örnek 16 — Express Uygulaması Nasıl Oluşuyor?

```js
const app = express();
```

## Örnek 17 — Express Uygulaması Nasıl Oluşuyor?

```text
app
```

## Örnek 18 — Express Uygulaması Nasıl Oluşuyor?

```text
application
```

## Örnek 19 — Express Uygulaması Nasıl Oluşuyor?

```text
uygulama
```

## Örnek 20 — Express Uygulaması Nasıl Oluşuyor?

```js
const app = express();
```

## Örnek 21 — Express Uygulaması Nasıl Oluşuyor?

```text
express
↓
Import ettiğimiz paket üzerinden
kullandığımız yapı

express()
↓
Express uygulaması oluşturur.

app
↓
Oluşturulan uygulamaya
ulaştığımız değişken
```

## Örnek 22 — İlk Request Kuralımızı Ekleyelim

```js
app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});
```

## Örnek 23 — İlk Request Kuralımızı Ekleyelim

```text
GET /
↓
Ana adrese GET Request'i gelir.

app.get(...)
↓
Uygun kod çalışır.

res.send(...)
↓
Response gönderilir.
```

## Örnek 24 — İlk Request Kuralımızı Ekleyelim

```js
req
```

## Örnek 25 — İlk Request Kuralımızı Ekleyelim

```js
res
```

## Örnek 26 — İlk Request Kuralımızı Ekleyelim

```text
Request
Response
```

## Örnek 27 — İlk Request Kuralımızı Ekleyelim

```text
Request
↓
req

Response
↓
res
```

## Örnek 28 — İlk Response'umuzu Gönderelim

```js
res.send("Merhaba Express!");
```

## Örnek 29 — İlk Response'umuzu Gönderelim

```js
res.send()
```

## Örnek 30 — İlk Response'umuzu Gönderelim

```text
Merhaba Express!
```

## Örnek 31 — İlk Response'umuzu Gönderelim

```text
Response
↓
res

Response Body
↓
res.send("Merhaba Express!");
```

## Örnek 32 — Uygulama Neden Hemen Bitmeyecek?

```text
Program başlar.
↓
Kod çalışır.
↓
İş biter.
↓
Program sona erer.
```

## Örnek 33 — Uygulama Neden Hemen Bitmeyecek?

```text
Request beklemesi,

Request geldiğinde işlemesi,

Response göndermesi,

sonra yeni Request'leri
beklemeye devam etmesi
```

## Örnek 34 — Uygulama Neden Hemen Bitmeyecek?

```js
app.listen(3000, () => {
  console.log("Server 3000 portunda çalışıyor.");
});
```

## Örnek 35 — app.listen() Ne Yapıyor?

```js
app.listen(3000)
```

## Örnek 36 — app.listen() Ne Yapıyor?

```text
3000
```

## Örnek 37 — app.listen() Ne Yapıyor?

```text
app.listen(3000)
↓
Uygulama çalışmaya devam eder.
↓
3000 numaralı portu dinler.
↓
Yeni Request'leri bekler.
```

## Örnek 38 — app.listen() Ne Yapıyor?

```text
Basit program
↓
İşini tamamlayıp sona erebilir.

Backend uygulaması
↓
Yeni Request'leri beklemeye devam eder.
```

## Örnek 39 — app.listen() Ne Yapıyor?

```js
() => {
  console.log("Server 3000 portunda çalışıyor.");
}
```

## Örnek 40 — app.listen() Ne Yapıyor?

```text
Server 3000 portunda çalışıyor.
```

## Örnek 41 — Uygulamamızı Nasıl Çalıştıracağız?

```json
{
  "scripts": {
    "start": "node index.js"
  }
}
```

## Örnek 42 — Uygulamamızı Nasıl Çalıştıracağız?

```bash
npm start
```

## Örnek 43 — Uygulamamızı Nasıl Çalıştıracağız?

```text
start
```

## Örnek 44 — Uygulamamızı Nasıl Çalıştıracağız?

```bash
node index.js
```

## Örnek 45 — Uygulamamızı Nasıl Çalıştıracağız?

```text
npm start
↓
package.json
↓
"start": "node index.js"
↓
Node.js index.js dosyasını çalıştırır.
```

## Örnek 46 — Uygulamamızı Nasıl Çalıştıracağız?

```text
Server 3000 portunda çalışıyor.
```

## Örnek 47 — Uygulamamızı Nasıl Çalıştıracağız?

```js
app.listen(3000)
```

## Örnek 48 — Uygulamaya Tarayıcıdan Ulaşalım

```text
http://localhost:3000
```

## Örnek 49 — Uygulamaya Tarayıcıdan Ulaşalım

```text
Merhaba Express!
```

## Örnek 50 — Uygulamaya Tarayıcıdan Ulaşalım

```text
localhost:3000
```

## Örnek 51 — localhost Nedir?

```text
localhost
↓
Bu bilgisayar
```

## Örnek 52 — localhost Nedir?

```text
http://localhost:3000
```

## Örnek 53 — 3000 Nedir?

```js
app.listen(3000)
```

## Örnek 54 — 3000 Nedir?

```text
http://localhost:3000
```

## Örnek 55 — 3000 Nedir?

```text
localhost
↓
Hangi bilgisayar?

3000
↓
O bilgisayardaki hangi port?
```

## Örnek 56 — 3000 Nedir?

```text
localhost
↓
Bina

3000
↓
Kapı numarası
```

## Örnek 57 — 3000 Nedir?

```js
app.listen(5000, () => {
  console.log("Server 5000 portunda çalışıyor.");
});
```

## Örnek 58 — 3000 Nedir?

```text
http://localhost:5000
```

## Örnek 59 — 3000 Nedir?

```text
3000
```

## Örnek 60 — Tarayıcı İlk İsteği Nasıl Gönderdi?

```text
http://localhost:3000
```

## Örnek 61 — Tarayıcı İlk İsteği Nasıl Gönderdi?

```text
/
```

## Örnek 62 — Tarayıcı İlk İsteği Nasıl Gönderdi?

```js
app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});
```

## Örnek 63 — Tarayıcı İlk İsteği Nasıl Gönderdi?

```text
Merhaba Express!
```

## Örnek 64 — Tarayıcı İlk İsteği Nasıl Gönderdi?

```text
Tarayıcı
↓
GET /
↓
Express uygulaması
↓
app.get(...)
↓
res.send(...)
↓
Response
↓
Tarayıcı
```

## Örnek 65 — Tarayıcı İlk İsteği Nasıl Gönderdi?

```text
Request
↓
Backend
↓
Response
```

## Örnek 66 — Kodu Kaydettik, Peki Yanıt Neden Değişmedi?

```js
res.send("İlk değişikliğimiz hazır!");
```

## Örnek 67 — Kodu Kaydettik, Peki Yanıt Neden Değişmedi?

```bash
npm start
```

## Örnek 68 — nodemon ile Değişiklikleri Daha Kolay Deneyelim

```bash
npm install --save-dev nodemon
```

## Örnek 69 — nodemon ile Değişiklikleri Daha Kolay Deneyelim

```json
{
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  }
}
```

## Örnek 70 — nodemon ile Değişiklikleri Daha Kolay Deneyelim

```bash
npm run dev
```

## Örnek 71 — Aynı Değişikliği Bu Kez Otomatik Yeniden Başlatmayla Görelim

```js
res.send("Bu kez nodemon ile yenilendi!");
```

## Örnek 72 — Bölüm Özeti

```text
index.js
```

## Örnek 73 — Bölüm Özeti

```js
import express from "express";
```

## Örnek 74 — Bölüm Özeti

```js
const app = express();
```

## Örnek 75 — Bölüm Özeti

```js
app.get("/", (req, res) => {
  res.send("Merhaba Express!");
});
```

## Örnek 76 — Bölüm Özeti

```js
app.listen(3000)
```

## Örnek 77 — Bölüm Özeti

```bash
npm start
```

## Örnek 78 — Bölüm Özeti

```text
http://localhost:3000
```

## Örnek 79 — Bölüm Özeti

```text
import express from "express"
↓
Express paketini dosyada kullan.

express()
↓
Express uygulamasını oluştur.

app
↓
Oluşturulan uygulamaya ulaş.

app.get(...)
↓
Bir Request için işlem tanımla.

res.send(...)
↓
Response gönder.

app.listen(3000)
↓
Uygulamayı 3000 portunda
Request bekler hâle getir.

npm start
↓
index.js dosyasını çalıştır.
```

## Örnek 80 — Sonraki Adım

```text
/
```

## Örnek 81 — Sonraki Adım

```text
/movies

/about

/contact
```
