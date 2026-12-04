# Bölüm 64 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Postman'de Çalışıyor, Tarayıcıda Neden Çalışmıyor?

```text
http://localhost:5173
```

## Örnek 2 — Postman'de Çalışıyor, Tarayıcıda Neden Çalışmıyor?

```text
http://localhost:3000
```

## Örnek 3 — Postman'de Çalışıyor, Tarayıcıda Neden Çalışmıyor?

```js
const response = await fetch(
  "http://localhost:3000/movies",
);
```

## Örnek 4 — Önce `Origin` Ne Demek?

```text
protocol
+
host
+
port
```

## Örnek 5 — Önce `Origin` Ne Demek?

```text
http://localhost:5173
```

## Örnek 6 — Önce `Origin` Ne Demek?

```text
protocol → http
host     → localhost
port     → 5173
```

## Örnek 7 — Önce `Origin` Ne Demek?

```text
http://localhost:3000
```

## Örnek 8 — Önce `Origin` Ne Demek?

```text
http://localhost:5173
≠
http://localhost:3000
```

## Örnek 9 — Önce `Origin` Ne Demek?

```text
cross-origin
```

## Örnek 10 — Tarayıcı Neden Böyle Bir Kontrol Yapıyor?

```text
same-origin policy
```

## Örnek 11 — Tarayıcı Neden Böyle Bir Kontrol Yapıyor?

```text
frontend başka origin'de
↓
API başka origin'de
↓
tarayıcı Response'un JavaScript tarafından okunmasına izin verilip verilmediğini kontrol eder
```

## Örnek 12 — CORS Nedir?

```text
Cross-Origin Resource Sharing
```

## Örnek 13 — CORS Nedir?

```http
Access-Control-Allow-Origin: http://localhost:5173
```

## Örnek 14 — CORS Nedir?

```text
bu Response'u
http://localhost:5173 origin'indeki JavaScript okuyabilir
```

## Örnek 15 — CORS Browser’ın Response Erişimini Yönetir

```text
"yalnızca bu domain API'me Request gönderebilir"
```

## Örnek 16 — CORS Browser’ın Response Erişimini Yönetir

```text
Postman
curl
başka bir backend server
```

## Örnek 17 — CORS Browser’ın Response Erişimini Yönetir

```text
Postman çalışıyor
ama browser fetch hata veriyor
```

## Örnek 18 — Deneme İçin Küçük Bir Sayfa Hazırlayalım

```js
import express from "express";

const demo = express();

demo.get("/", (req, res) => {
  res.type("html").send(`
    <!doctype html>
    <html lang="tr">
      <head>
        <meta charset="utf-8">
        <title>CORS denemesi</title>
      </head>
      <body>
        <button id="load">Filmleri getir</button>
        <pre id="result">Henüz istek gönderilmedi.</pre>
        <script>
          const result = document.querySelector("#result");

          document.querySelector("#load").onclick = async () => {
            try {
              const response = await fetch(
                "http://localhost:3000/movies"
              );
              const body = await response.json();
              result.textContent = JSON.stringify(body, null, 2);
            } catch (error) {
              result.textContent = "Yanıt okunamadı: " + error.message;
            }
          };
        </script>
      </body>
    </html>
  `);
});

demo.listen(5173, () => {
  console.log("Deneme sayfası: http://localhost:5173");
});
```

## Örnek 19 — Deneme İçin Küçük Bir Sayfa Hazırlayalım

```bash
node src/scripts/corsDemo.js
```

## Örnek 20 — CORS Header'larını Elle Yazmak Zorunda mıyız?

```text
cors
```

## Örnek 21 — CORS Header'larını Elle Yazmak Zorunda mıyız?

```bash
npm install cors
```

## Örnek 22 — CORS Header'larını Elle Yazmak Zorunda mıyız?

```js
import cors from "cors";
```

## Örnek 23 — İlk Denemede Her Origin'e İzin Versek?

```js
app.use(cors());
```

## Örnek 24 — İlk Denemede Her Origin'e İzin Versek?

```http
Access-Control-Allow-Origin: *
```

## Örnek 25 — İlk Denemede Her Origin'e İzin Versek?

```text
her origin Response’u okuyabilir
```

## Örnek 26 — Hangi Origin'e İzin Vereceğimiz Kodun İçine Gömülmeli mi?

```js
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
```

## Örnek 27 — Hangi Origin'e İzin Vereceğimiz Kodun İçine Gömülmeli mi?

```text
https://movies.example.com
```

## Örnek 28 — `.env` Dosyasına `CORS_ORIGIN` Ekleyelim

```env
MONGODB_URL=...
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

## Örnek 29 — `.env` Dosyasına `CORS_ORIGIN` Ekleyelim

```env
MONGODB_URL=your_mongodb_connection_string
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

## Örnek 30 — Merkezi Config'i Genişletelim

```text
src/config/env.js
```

## Örnek 31 — Merkezi Config'i Genişletelim

```js
corsOrigin: getRequiredEnv(
  "CORS_ORIGIN",
),
```

## Örnek 32 — Merkezi Config'i Genişletelim

```js
export const env = {
  mongodbUrl: getRequiredEnv(
    "MONGODB_URL",
  ),
  port: parsePort(process.env.PORT),
  corsOrigin: getRequiredEnv(
    "CORS_ORIGIN",
  ),
};
```

## Örnek 33 — Merkezi Config'i Genişletelim

```js
env.corsOrigin
```

## Örnek 34 — `server.js` İçinde CORS'u Aktifleştirelim

```js
import cors from "cors";
import express from "express";

import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { requestLogger } from "./middlewares/requestLogger.js";
import moviesRouter from "./routers/movies.js";
```

## Örnek 35 — `server.js` İçinde CORS'u Aktifleştirelim

```js
app.use(
  cors({
    origin: env.corsOrigin,
  }),
);
```

## Örnek 36 — `server.js` İçinde CORS'u Aktifleştirelim

```js
export const app = express();

app.use(requestLogger);

app.use(
  cors({
    origin: env.corsOrigin,
  }),
);

app.use(express.json());

app.use("/movies", moviesRouter);

app.use((req, res) => {
  res.status(404).json({
    message: "İstenen kaynak bulunamadı.",
  });
});

app.use(errorHandler);
```

## Örnek 37 — `origin` Seçeneği Ne Yapıyor?

```js
cors({
  origin: env.corsOrigin,
})
```

## Örnek 38 — `origin` Seçeneği Ne Yapıyor?

```text
CORS Response header'larını
bu origin'e göre oluştur
```

## Örnek 39 — `origin` Seçeneği Ne Yapıyor?

```env
CORS_ORIGIN=http://localhost:5173
```

## Örnek 40 — `origin` Seçeneği Ne Yapıyor?

```http
Access-Control-Allow-Origin: http://localhost:5173
```

## Örnek 41 — Postman'de CORS'u Nasıl Gözlemleyebiliriz?

```http
GET http://localhost:3000/movies
```

## Örnek 42 — Postman'de CORS'u Nasıl Gözlemleyebiliriz?

```text
Access-Control-Allow-Origin
```

## Örnek 43 — Postman'de CORS'u Nasıl Gözlemleyebiliriz?

```text
http://localhost:5173
```

## Örnek 44 — Browser Tarafında Akışı Nasıl Düşünmeliyiz?

```text
http://localhost:5173
```

## Örnek 45 — Browser Tarafında Akışı Nasıl Düşünmeliyiz?

```js
fetch("http://localhost:3000/movies");
```

## Örnek 46 — Browser Tarafında Akışı Nasıl Düşünmeliyiz?

```text
Browser
↓
API'ye Request
↓
API Response
↓
Access-Control-Allow-Origin header'ı
↓
Browser kontrolü
↓
uygunsa JavaScript Response'u okuyabilir
```

## Örnek 47 — `*` Ne Zaman Kullanılır?

```text
*
```

## Örnek 48 — `*` Ne Zaman Kullanılır?

```text
her origin'e izin ver
```

## Örnek 49 — `*` Ne Zaman Kullanılır?

```text
"kolay olsun, her projede * yazalım"
```

## Örnek 50 — `*` Ne Zaman Kullanılır?

```js
origin: env.corsOrigin
```

## Örnek 51 — CORS'ta Port Neden Önemliydi?

```text
http://localhost:5173
http://localhost:3000
```

## Örnek 52 — CORS'ta Port Neden Önemliydi?

```text
http://example.com
https://example.com
```

## Örnek 53 — Asıl İstekten Önceki Kontrol: Preflight

```http
OPTIONS /movies
Origin: http://localhost:5173
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type
```

## Örnek 54 — Aynı Kodla Farklı Origin’lere İzin Vermek

```js
origin: "http://localhost:5173"
```

## Örnek 55 — Aynı Kodla Farklı Origin’lere İzin Vermek

```text
development
↓
CORS_ORIGIN=http://localhost:5173

production
↓
CORS_ORIGIN=https://movies.example.com
```

## Örnek 56 — Proje Akışımız Şimdi Nasıl?

```text
Browser frontend
↓
Cross-origin Request
↓
CORS Middleware
↓
uygun CORS header'ları
↓
diğer Middleware'ler
↓
Router
↓
Controller
↓
Service
↓
Response
↓
Browser CORS header'larını kontrol eder
```

## Örnek 57 — Proje Akışımız Şimdi Nasıl?

```text
Controller'ın işi değil
Service'in işi değil
Model'ın işi değil
```

## Örnek 58 — 🧠 Akılda Kalsın

```text
protocol + host + port
```

## Örnek 59 — 🧠 Akılda Kalsın

```text
sunucu Response header'ları
↓
browser kontrolü
↓
JavaScript Response'u okuyabilir mi?
```

## Örnek 60 — 🧠 Akılda Kalsın

```text
CORS
≠
authentication

CORS
≠
authorization

CORS
≠
API'ye hiç Request ulaşmaması
```

## Örnek 61 — 🧠 Akılda Kalsın

```js
cors({
  origin: env.corsOrigin,
})
```

## Örnek 62 — Sonraki Adım

```text
CORS tek başına API güvenliği değildir
```

## Örnek 63 — Sonraki Adım

```text
1000
10000
çok daha fazla
```

## Örnek 64 — Sonraki Adım

```text
security headers
↓
Helmet

çok sık Request
↓
Rate Limiting
```
