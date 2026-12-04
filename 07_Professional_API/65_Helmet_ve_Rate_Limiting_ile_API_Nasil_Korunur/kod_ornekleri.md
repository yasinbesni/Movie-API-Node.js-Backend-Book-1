# Bölüm 65 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — CORS'tan Sonra Hangi Güvenlik İhtiyaçları Kaldı?

```text
browser
↓
başka bir origin'den Response geldi
↓
JavaScript bu Response'u okuyabilir mi?
```

## Örnek 2 — CORS'tan Sonra Hangi Güvenlik İhtiyaçları Kaldı?

```text
Response güvenlik header'ları
↓
Helmet

çok sık Request
↓
Rate Limiting
```

## Örnek 3 — Response Tarafındaki Güvenlik Kararlarını Helmet ile Toplayalım

```http
GET http://localhost:3000/movies
```

## Örnek 4 — Response Tarafındaki Güvenlik Kararlarını Helmet ile Toplayalım

```text
Content-Type
Access-Control-Allow-Origin
```

## Örnek 5 — Response Tarafındaki Güvenlik Kararlarını Helmet ile Toplayalım

```text
yaygın güvenlik header kararları
↓
tek tek elle yazılmak yerine
↓
merkezi bir Middleware üzerinden yönetilsin
```

## Örnek 6 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```text
Response
├─ Body
└─ Headers
```

## Örnek 7 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```http
X-Content-Type-Options: nosniff
```

## Örnek 8 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```text
Sunucunun bildirdiği Content-Type'a bağlı kal.
İçeriğin türünü kendin tahmin etmeye çalışma.
```

## Örnek 9 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```http
Referrer-Policy: no-referrer
```

## Örnek 10 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```text
Content-Security-Policy
```

## Örnek 11 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```text
script'ler yalnızca izin verilen kaynaklardan yüklensin
↓
izin verilmeyen bir kaynaktan gelen içerik çalıştırılmasın
```

## Örnek 12 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```js
app.use((req, res, next) => {
  res.setHeader(
    "X-Content-Type-Options",
    "nosniff",
  );

  next();
});
```

## Örnek 13 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```text
Request gelir
↓
requestLogger
Request’i kaydeder
↓
Helmet Middleware çalışır
↓
Response'a uygun güvenlik header'ları eklenir
ve bazı gereksiz bilgi veren header'lar kaldırılır
↓
Response browser'a gönderilir
```

## Örnek 14 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```http
X-Powered-By: Express
```

## Örnek 15 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```text
X-Powered-By: Express
↓
Helmet
↓
Response'tan kaldırılır
```

## Örnek 16 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```text
güvenlik davranışı belirleyen header'lar
↓
eklenir veya uygun değerlerle yönetilir

uygulama hakkında gereksiz bilgi veren header'lar
↓
kaldırılabilir
```

## Örnek 17 — Helmet Response'ta Tam Olarak Ne Değiştirir?

```text
Helmet
↓
Request Body'yi doğrulamaz
kimlik doğrulaması yapmaz
Request sayısını sınırlamaz
↓
ama
↓
Response'un browser'a taşıdığı
güvenlik odaklı HTTP header'larını
merkezi biçimde ayarlar
```

## Örnek 18 — Helmet'i Ekleyelim ve Farkı Gözlemleyelim

```bash
npm install helmet
```

## Örnek 19 — Helmet'i Ekleyelim ve Farkı Gözlemleyelim

```js
import helmet from "helmet";
```

## Örnek 20 — Helmet'i Ekleyelim ve Farkı Gözlemleyelim

```js
app.use(helmet());
```

## Örnek 21 — Helmet'i Ekleyelim ve Farkı Gözlemleyelim

```js
export const app = express();

app.use(requestLogger);
app.use(helmet());

app.use(
  cors({
    origin: env.corsOrigin,
  }),
);

app.use(express.json());
```

## Örnek 22 — Helmet'i Ekleyelim ve Farkı Gözlemleyelim

```http
GET /movies
```

## Örnek 23 — Helmet'i Ekleyelim ve Farkı Gözlemleyelim

```text
X-Content-Type-Options
Referrer-Policy
Cross-Origin-Opener-Policy
Content-Security-Policy
```

## Örnek 24 — Helmet'i Ekleyelim ve Farkı Gözlemleyelim

```text
X-Powered-By
```

## Örnek 25 — Helmet'i Ekleyelim ve Farkı Gözlemleyelim

```text
önce
↓
Response güvenlik header kararları dağınık veya varsayılan durumda

Helmet'ten sonra
↓
yaygın güvenlik header'ları merkezi bir Middleware üzerinden yönetiliyor
```

## Örnek 26 — Helmet'i Ekleyelim ve Farkı Gözlemleyelim

```js
app.use(helmet());
```

## Örnek 27 — Çok Sık Request Geldiğinde Ne Olur?

```text
browser
Postman
mobil uygulama
başka bir server
```

## Örnek 28 — Çok Sık Request Geldiğinde Ne Olur?

```http
GET /movies
```

## Örnek 29 — Çok Sık Request Geldiğinde Ne Olur?

```text
Request
↓
Middleware'ler
↓
Router
↓
Controller
↓
Service
↓
MongoDB Query
↓
Response
```

## Örnek 30 — Çok Sık Request Geldiğinde Ne Olur?

```text
aynı client
↓
belirli bir zaman aralığında
↓
belirli sayının üzerinde Request gönderemesin
```

## Örnek 31 — Rate Limiting'i Bir Sayaç Gibi Düşünelim

```text
60 saniye
↓
en fazla 100 Request
```

## Örnek 32 — Rate Limiting'i Bir Sayaç Gibi Düşünelim

```text
1. Request   → izin ver
2. Request   → izin ver
...
100. Request → izin ver
101. Request → sınır aşıldı
```

## Örnek 33 — Rate Limiting'i Bir Sayaç Gibi Düşünelim

```http
429 Too Many Requests
```

## Örnek 34 — Rate Limiting'i Bir Sayaç Gibi Düşünelim

```text
window
↓
Request'leri hangi zaman aralığında sayacağız?

limit
↓
bu zaman aralığında en fazla kaç Request'e izin vereceğiz?
```

## Örnek 35 — Rate Limiting'i Bir Sayaç Gibi Düşünelim

```text
window = 60 saniye
limit = 100 Request
```

## Örnek 36 — Rate Limiter'ı Projeye Ekleyelim

```bash
npm install express-rate-limit
```

## Örnek 37 — Rate Limiter'ı Projeye Ekleyelim

```text
src/middlewares/rateLimiter.js
```

## Örnek 38 — Rate Limiter'ı Projeye Ekleyelim

```text
60 saniye
100 Request
```

## Örnek 39 — Rate Limiter'ı Projeye Ekleyelim

```text
3 Request / 60 saniye
```

## Örnek 40 — Rate Limiter'ı Projeye Ekleyelim

```text
100 Request / 60 saniye
```

## Örnek 41 — Rate Limit Ayarlarını Config'e Ekleyelim

```env
MONGODB_URL=...
PORT=3000
CORS_ORIGIN=http://localhost:5173
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_LIMIT=100
```

## Örnek 42 — Rate Limit Ayarlarını Config'e Ekleyelim

```text
60000 ms
↓
60 saniye
```

## Örnek 43 — Rate Limit Ayarlarını Config'e Ekleyelim

```env
MONGODB_URL=your_mongodb_connection_string
PORT=3000
CORS_ORIGIN=http://localhost:5173
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_LIMIT=100
```

## Örnek 44 — Rate Limit Ayarlarını Config'e Ekleyelim

```env
RATE_LIMIT_LIMIT=100
```

## Örnek 45 — Rate Limit Ayarlarını Config'e Ekleyelim

```js
process.env.RATE_LIMIT_LIMIT
```

## Örnek 46 — Rate Limit Ayarlarını Config'e Ekleyelim

```text
"100"
```

## Örnek 47 — Rate Limit Ayarlarını Config'e Ekleyelim

```js
const getPositiveIntegerEnv = (
  name,
  max = Number.MAX_SAFE_INTEGER,
) => {
  const value = getRequiredEnv(name);
  const number = Number(value);

  if (
    !Number.isSafeInteger(number) ||
    number <= 0 ||
    number > max
  ) {
    throw new Error(
      `${name} 1 ile ${max} arasında tam sayı olmalıdır.`,
    );
  }

  return number;
};
```

## Örnek 48 — Rate Limit Ayarlarını Config'e Ekleyelim

```text
"100"
↓
100
```

## Örnek 49 — Rate Limit Ayarlarını Config'e Ekleyelim

```text
"abc"
0
-5
```

## Örnek 50 — Rate Limit Ayarlarını Config'e Ekleyelim

```js
export const env = {
  mongodbUrl: getRequiredEnv(
    "MONGODB_URL",
  ),
  port: parsePort(process.env.PORT),
  corsOrigin: getRequiredEnv(
    "CORS_ORIGIN",
  ),
  rateLimitWindowMs:
    getPositiveIntegerEnv(
      "RATE_LIMIT_WINDOW_MS",
      2147483647,
    ),
  rateLimitLimit:
    getPositiveIntegerEnv(
      "RATE_LIMIT_LIMIT",
    ),
};
```

## Örnek 51 — Rate Limiter Middleware'ini Yazalım

```js
import { rateLimit } from "express-rate-limit";

import { env } from "../config/env.js";

export const apiRateLimiter = rateLimit({
  windowMs: env.rateLimitWindowMs,
  limit: env.rateLimitLimit,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (req, res) => {
    return res.status(429).json({
      message:
        "Çok fazla Request gönderildi. Lütfen daha sonra tekrar deneyin.",
    });
  },
});
```

## Örnek 52 — `windowMs` ve `limit`

```js
windowMs: env.rateLimitWindowMs,
limit: env.rateLimitLimit,
```

## Örnek 53 — `windowMs` ve `limit`

```text
windowMs
↓
Request'leri ne kadar süre aynı pencere içinde sayacağız?

limit
↓
o pencere içinde kaç Request'e kadar izin vereceğiz?
```

## Örnek 54 — `windowMs` ve `limit`

```env
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_LIMIT=100
```

## Örnek 55 — `windowMs` ve `limit`

```text
60 saniye içinde
↓
en fazla 100 Request
```

## Örnek 56 — `windowMs` ve `limit`

```text
IP A
↓
kendi sayacı

IP B
↓
kendi sayacı
```

## Örnek 57 — Limit Aşılırsa Neden `429` Dönüyoruz?

```http
429 Too Many Requests
```

## Örnek 58 — Limit Aşılırsa Neden `429` Dönüyoruz?

```json
{
  "message": "..."
}
```

## Örnek 59 — Limit Aşılırsa Neden `429` Dönüyoruz?

```js
handler: (req, res) => {
  return res.status(429).json({
    message:
      "Çok fazla Request gönderildi. Lütfen daha sonra tekrar deneyin.",
  });
},
```

## Örnek 60 — Rate Limit Bilgisini Header'larda da Taşıyalım

```js
standardHeaders: "draft-8",
legacyHeaders: false,
```

## Örnek 61 — Rate Limit Bilgisini Header'larda da Taşıyalım

```text
RateLimit
RateLimit-Policy
```

## Örnek 62 — Middleware'i Request Akışında Doğru Yere Koyalım

```js
import cors from "cors";
import express from "express";
import helmet from "helmet";

import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { apiRateLimiter } from "./middlewares/rateLimiter.js";
import { requestLogger } from "./middlewares/requestLogger.js";
import moviesRouter from "./routers/movies.js";
```

## Örnek 63 — Middleware'i Request Akışında Doğru Yere Koyalım

```js
export const app = express();

app.use(requestLogger);
app.use(helmet());

app.use(
  cors({
    origin: env.corsOrigin,
  }),
);

app.use(apiRateLimiter);
app.use(express.json());

app.use("/movies", moviesRouter);

app.use((req, res) => {
  res.status(404).json({
    message: "İstenen kaynak bulunamadı.",
  });
});

app.use(errorHandler);
```

## Örnek 64 — Middleware'i Request Akışında Doğru Yere Koyalım

```text
Request gelir
↓
Helmet
Response güvenlik header'larını yönetir
↓
CORS
cross-origin Response erişimi için header kararlarını uygular
↓
apiRateLimiter
Request sayısı limiti aştı mı kontrol eder
↓
express.json()
JSON Body'yi parse eder
↓
/movies Router
normal API akışı devam eder
↓
errorHandler
Route akışında oluşan hataları karşılar
```

## Örnek 65 — Middleware'i Request Akışında Doğru Yere Koyalım

```text
requestLogger
↓
rate limiter'dan önce
```

## Örnek 66 — Middleware'i Request Akışında Doğru Yere Koyalım

```text
rate limiter
↓
express.json()'dan önce
```

## Örnek 67 — Rate Limiting'i Gerçek Request'lerle Doğrulayalım

```env
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_LIMIT=3
```

## Örnek 68 — Rate Limiting'i Gerçek Request'lerle Doğrulayalım

```http
GET /movies
```

## Örnek 69 — Rate Limiting'i Gerçek Request'lerle Doğrulayalım

```text
1. Request
↓
başarılı

2. Request
↓
başarılı

3. Request
↓
başarılı

4. Request
↓
429 Too Many Requests
```

## Örnek 70 — Rate Limiting'i Gerçek Request'lerle Doğrulayalım

```json
{
  "message": "Çok fazla Request gönderildi. Lütfen daha sonra tekrar deneyin."
}
```

## Örnek 71 — Rate Limiting'i Gerçek Request'lerle Doğrulayalım

```env
RATE_LIMIT_LIMIT=100
```

## Örnek 72 — Rate Limiting'i Gerçek Request'lerle Doğrulayalım

```text
config
↓
rateLimiter Middleware
↓
Middleware sırası
↓
429 Response
↓
Response sözleşmesi
```

## Örnek 73 — Rate Limiting Tek Başına DDoS Koruması Değildir

```text
Express'e ulaşan Request'ler
↓
belirli bir zaman aralığında sayılır
↓
limit aşılırsa Request reddedilir
```

## Örnek 74 — Varsayılan MemoryStore Ne Anlama Geliyor?

```text
Node.js process memory
↓
IP A → 12 Request
IP B → 4 Request
```

## Örnek 75 — Varsayılan MemoryStore Ne Anlama Geliyor?

```text
Server A
↓
kendi sayaçları

Server B
↓
kendi sayaçları
```

## Örnek 76 — CORS, Helmet ve Rate Limiting Artık Nerede Duruyor?

```text
CORS
↓
browser'ın cross-origin Response'a erişimini yönetir

Helmet
↓
HTTP Response güvenlik header'larını yönetir

Rate Limiting
↓
Request sıklığına sınır koyar
```

## Örnek 77 — CORS, Helmet ve Rate Limiting Artık Nerede Duruyor?

```text
CORS kullanmak
↓
client'ın kimliğini doğrulamaz

Helmet kullanmak
↓
çok sık Request'i sınırlamaz

Rate limiting kullanmak
↓
HTTP güvenlik header'larını oluşturmaz
```

## Örnek 78 — Proje Yapımızdaki Yeni Sorumluluk

```text
src
├── config
│   └── env.js
├── constants
├── controllers
├── db
├── middlewares
│   ├── errorHandler.js
│   ├── rateLimiter.js
│   ├── requestLogger.js
│   └── validateBody.js
├── routers
├── services
├── utils
├── validation
├── index.js
└── server.js
```

## Örnek 79 — Proje Yapımızdaki Yeni Sorumluluk

```text
.env
↓
config/env.js
↓
rateLimiter.js
```

## Örnek 80 — 🧠 Akılda Kalsın

```text
Response
↓
güvenlik odaklı HTTP header kararlarını yönetmek
```

## Örnek 81 — 🧠 Akılda Kalsın

```text
client Request'leri
↓
belirli zaman aralığında say
↓
limit aşılırsa
429 Too Many Requests
```

## Örnek 82 — 🧠 Akılda Kalsın

```text
windowMs
↓
zaman aralığı

limit
↓
izin verilen Request sayısı
```

## Örnek 83 — 🧠 Akılda Kalsın

```text
CORS
Helmet
Rate Limiting
↓
aynı güvenlik problemini çözmez
```

## Örnek 84 — Sonraki Adım

```text
GET /movies
```

## Örnek 85 — Sonraki Adım

```text
hangi status döndü?
Request ne kadar sürdü?
hangi hata oluştu?
hangi Request sırasında oluştu?
```
