# Bölüm 66 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Bir Request'in Yalnızca Geldiğini Bilmek Artık Yetmiyor

```js
console.log(
  `${req.method} ${req.originalUrl}`,
);
```

## Örnek 2 — Bir Request'in Yalnızca Geldiğini Bilmek Artık Yetmiyor

```text
GET /movies
```

## Örnek 3 — Bir Request'in Yalnızca Geldiğini Bilmek Artık Yetmiyor

```text
GET /movies
```

## Örnek 4 — Bir Request'in Yalnızca Geldiğini Bilmek Artık Yetmiyor

```text
hangi Request geldi?
↓
hangi status code ile tamamlandı?
↓
ne kadar sürdü?
↓
hata oluştu mu?
```

## Örnek 5 — Bir Request'in Yalnızca Geldiğini Bilmek Artık Yetmiyor

```text
GET /movies
status: 200
süre: 18 ms
```

## Örnek 6 — Bir Request'in Yalnızca Geldiğini Bilmek Artık Yetmiyor

```text
GET /movies
status: 200
süre: 1850 ms
```

## Örnek 7 — Bir Request'in Yalnızca Geldiğini Bilmek Artık Yetmiyor

```text
ne oldu?
↓
hangi Request sırasında oldu?
↓
Request nasıl tamamlandı?
```

## Örnek 8 — Önce En Basit Logu Yazalım

```bash
npm install pino pino-http
```

## Örnek 9 — Önce En Basit Logu Yazalım

```text
src/logging/logger.js
```

## Örnek 10 — Önce En Basit Logu Yazalım

```js
import pino from "pino";

export const logger = pino();
```

## Örnek 11 — Önce En Basit Logu Yazalım

```js
pino();
```

## Örnek 12 — Önce En Basit Logu Yazalım

```js
logger
```

## Örnek 13 — Önce En Basit Logu Yazalım

```text
pino()
↓
log yazabilen bir nesne oluşturur
↓
logger değişkenine atanır
```

## Örnek 14 — Önce En Basit Logu Yazalım

```js
logger.info(
  "Server çalışmaya başladı.",
);
```

## Örnek 15 — Önce En Basit Logu Yazalım

```js
.info(...)
```

## Örnek 16 — Önce En Basit Logu Yazalım

```text
logger
↓
Pino ile oluşturduğumuz nesne

logger.info(...)
↓
normal bir bilgi logu yaz
```

## Örnek 17 — Önce En Basit Logu Yazalım

```json
{
  "level": 30,
  "time": 1760000000000,
  "msg": "Server çalışmaya başladı."
}
```

## Örnek 18 — Önce En Basit Logu Yazalım

```text
msg
↓
yazdığımız mesaj

level
↓
logun önem seviyesi

time
↓
logun oluşturulduğu zaman
```

## Örnek 19 — Pino ile Şu Anda Neyi Yapabiliyoruz?

```js
logger.info(
  "Server çalışmaya başladı.",
);
```

## Örnek 20 — Pino ile Şu Anda Neyi Yapabiliyoruz?

```text
GET /movies geldi
↓
Response 200 ile tamamlandı
↓
18 ms sürdü
```

## Örnek 21 — Pino ile Şu Anda Neyi Yapabiliyoruz?

```text
methodu al
↓
URL'yi al
↓
başlangıç zamanını kaydet
↓
Response'un bitmesini bekle
↓
status code'u al
↓
geçen süreyi hesapla
↓
log yaz
```

## Örnek 22 — `pino` ile `pino-http` Arasındaki Fark

```text
pino
↓
log kayıtlarını yazan ana logger'ı oluşturur
```

## Örnek 23 — `pino` ile `pino-http` Arasındaki Fark

```text
pino-http
↓
HTTP Request ve Response akışını izleyen
Express Middleware'ini oluşturur
```

## Örnek 24 — Eski `requestLogger` Middleware'imizi Güncelleyelim

```text
src/middlewares/requestLogger.js
```

## Örnek 25 — Eski `requestLogger` Middleware'imizi Güncelleyelim

```js
import pinoHttp from "pino-http";

import { logger } from "../logging/logger.js";

export const requestLogger = pinoHttp({
  logger,
});
```

## Örnek 26 — Eski `requestLogger` Middleware'imizi Güncelleyelim

```js
import { logger } from "../logging/logger.js";
```

## Örnek 27 — Eski `requestLogger` Middleware'imizi Güncelleyelim

```js
pinoHttp({
  logger,
});
```

## Örnek 28 — Eski `requestLogger` Middleware'imizi Güncelleyelim

```js
requestLogger
```

## Örnek 29 — Eski `requestLogger` Middleware'imizi Güncelleyelim

```text
pino
↓
kütüphane
↓
logger nesnesini oluşturur
```

## Örnek 30 — Eski `requestLogger` Middleware'imizi Güncelleyelim

```text
pino-http
↓
kütüphane
↓
HTTP logging Middleware'i oluşturur
```

## Örnek 31 — Eski `requestLogger` Middleware'imizi Güncelleyelim

```text
requestLogger
↓
bizim Express'e ekleyeceğimiz Middleware
```

## Örnek 32 — `requestLogger` Express Akışına Nasıl Giriyor?

```js
app.use(requestLogger);
```

## Örnek 33 — `requestLogger` Express Akışına Nasıl Giriyor?

```text
GET /movies gelir
↓
requestLogger çalışır
↓
pino-http Request'i izlemeye başlar
↓
Request diğer Middleware ve Route'lara devam eder
↓
Response tamamlanır
↓
pino-http HTTP sonucunu loglar
```

## Örnek 34 — `requestLogger` Express Akışına Nasıl Giriyor?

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

## Örnek 35 — İlk HTTP Logunu Okuyalım

```http
GET http://localhost:3000/movies
```

## Örnek 36 — İlk HTTP Logunu Okuyalım

```json
{
  "level": 30,
  "req": {
    "method": "GET",
    "url": "/movies"
  },
  "res": {
    "statusCode": 200
  },
  "responseTime": 18,
  "msg": "request completed"
}
```

## Örnek 37 — İlk HTTP Logunu Okuyalım

```text
req.method
↓
GET
```

## Örnek 38 — İlk HTTP Logunu Okuyalım

```text
req.url
↓
/movies
```

## Örnek 39 — İlk HTTP Logunu Okuyalım

```text
res.statusCode
↓
200
```

## Örnek 40 — İlk HTTP Logunu Okuyalım

```text
responseTime
↓
18 ms
```

## Örnek 41 — İlk HTTP Logunu Okuyalım

```text
GET /movies
```

## Örnek 42 — İlk HTTP Logunu Okuyalım

```text
GET /movies
↓
200 ile tamamlandı
↓
18 ms sürdü
```

## Örnek 43 — `req.log` Nereden Geliyor?

```js
req.log
```

## Örnek 44 — `req.log` Nereden Geliyor?

```text
Express'in normal req nesnesi
↓
req.params
req.query
req.body
```

## Örnek 45 — `req.log` Nereden Geliyor?

```text
req.log
```

## Örnek 46 — `req.log` Nereden Geliyor?

```text
requestLogger
↓
pino-http
↓
req.log
```

## Örnek 47 — `req.log` Nereden Geliyor?

```js
req.log.info(
  {
    movieId: req.params.movieId,
  },
  "Movie getiriliyor.",
);
```

## Örnek 48 — Belirli bir Request yoksa: `logger`

```js
logger.info(
  "Server çalışmaya başladı.",
);
```

## Örnek 49 — Belirli bir Request yoksa: `logger`

```text
GET /movies
POST /movies
```

## Örnek 50 — Belirli bir Request yoksa: `logger`

```js
logger
```

## Örnek 51 — Belirli bir Request içindeysek: `req.log`

```js
req.log.error(
  {
    err: error,
  },
  "Request işlenirken hata oluştu.",
);
```

## Örnek 52 — Belirli bir Request içindeysek: `req.log`

```text
uygulamanın genel olayı
↓
logger
```

## Örnek 53 — Belirli bir Request içindeysek: `req.log`

```text
belirli bir HTTP Request'e ait olay
↓
req.log
```

## Örnek 54 — Merkezi `errorHandler` İçinde Log Yazalım

```js
export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "İstek gövdesi geçerli JSON olmalıdır.",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "İstek gövdesi izin verilen boyutu aşıyor.",
    });
  }

  if (error.name === "ValidationError") {
    const errors = Object.values(error.errors).map((item) => {
      if (item.name === "CastError") {
        return `${item.path} alanı için gönderilen değer uygun türde değil.`;
      }

      return item.message;
    });

    return res.status(400).json({
      message: "Gönderilen film bilgileri geçersiz.",
      errors,
    });
  }

  req.log.error(
    { err: error },
    "Request işlenirken beklenmeyen hata oluştu.",
  );

  return res.status(500).json({
    message: "Sunucuda beklenmeyen bir hata oluştu.",
  });
};
```

## Örnek 55 — Merkezi `errorHandler` İçinde Log Yazalım

```json
{
  "message": "Sunucuda beklenmeyen bir hata oluştu."
}
```

## Örnek 56 — Merkezi `errorHandler` İçinde Log Yazalım

```text
hangi Request sırasında oldu?
↓
hata nesnesi ne?
↓
stack bilgisi ne?
```

## Örnek 57 — Merkezi `errorHandler` İçinde Log Yazalım

```text
req.log.error(...)
↓
hatanın kendisini anlatır
```

## Örnek 58 — Merkezi `errorHandler` İçinde Log Yazalım

```text
pino-http otomatik HTTP logu
↓
Request'in hangi status ile
ve ne kadar sürede tamamlandığını anlatır
```

## Örnek 59 — Structured Logging Ne Demek?

```text
GET /movies 200 18ms
```

## Örnek 60 — Structured Logging Ne Demek?

```json
{
  "method": "GET",
  "url": "/movies",
  "statusCode": 200,
  "responseTime": 18
}
```

## Örnek 61 — Structured Logging Ne Demek?

```text
statusCode = 500 olan kayıtları bul
```

## Örnek 62 — Structured Logging Ne Demek?

```text
/movies Request'lerini ayır
```

## Örnek 63 — Structured Logging Ne Demek?

```text
responseTime değeri yüksek kayıtları bul
```

## Örnek 64 — Log Seviyesi Nedir?

```text
Server başladı
```

## Örnek 65 — Log Seviyesi Nedir?

```text
MongoDB bağlantısı kurulamadı
```

## Örnek 66 — Log Seviyesi Nedir?

```js
logger.info(
  "Server çalışmaya başladı.",
);
```

## Örnek 67 — Log Seviyesi Nedir?

```js
logger.error(
  {
    err: error,
  },
  "MongoDB bağlantısı kurulamadı.",
);
```

## Örnek 68 — Log Seviyesi Nedir?

```text
level: 30
↓
info
```

## Örnek 69 — Log Seviyesi Nedir?

```js
logger.info()
logger.warn()
logger.error()
```

## Örnek 70 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```js
export const logger = pino();
```

## Örnek 71 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```env
LOG_LEVEL=info
```

## Örnek 72 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```text
LOG_LEVEL
↓
logger'ın kullanacağı minimum log seviyesi

info
↓
bu örnekte seçtiğimiz değer
```

## Örnek 73 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```js
process.env.LOG_LEVEL
```

## Örnek 74 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```js
"info"
```

## Örnek 75 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```js
const LOG_LEVELS = [
  "fatal",
  "error",
  "warn",
  "info",
  "debug",
  "trace",
  "silent",
];
```

## Örnek 76 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```js
const parseLogLevel = (value) => {
  const logLevel =
    (value ?? "info")
      .trim()
      .toLowerCase();

  if (!LOG_LEVELS.includes(logLevel)) {
    throw new Error(
      "LOG_LEVEL geçerli bir log seviyesi olmalıdır.",
    );
  }

  return logLevel;
};
```

## Örnek 77 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```text
LOG_LEVEL verilmemişse
↓
"info" kullan

LOG_LEVEL verilmişse
↓
küçük harfe çevir
↓
geçerli seviyeler arasında mı kontrol et
↓
geçerliyse geri döndür
```

## Örnek 78 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```js
export const env = {
  mongodbUrl: getRequiredEnv(
    "MONGODB_URL",
  ),
  port: parsePort(process.env.PORT),
  corsOrigin: getRequiredEnv("CORS_ORIGIN"),
  rateLimitWindowMs: getPositiveIntegerEnv(
    "RATE_LIMIT_WINDOW_MS",
    2147483647,
  ),
  rateLimitLimit: getPositiveIntegerEnv(
    "RATE_LIMIT_LIMIT",
  ),
  logLevel: parseLogLevel(
    process.env.LOG_LEVEL,
  ),
};
```

## Örnek 79 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```env
LOG_LEVEL=info
```

## Örnek 80 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```text
.env
↓
LOG_LEVEL=info
↓
process.env.LOG_LEVEL
↓
"info"
↓
parseLogLevel("info")
↓
env.logLevel
↓
"info"
```

## Örnek 81 — Hangi Seviyelerin Yazılacağını Ayarlanabilir Yapalım

```js
env.logLevel === "info";
```

## Örnek 82 — Logger'ı `env.logLevel` ile Güncelleyelim

```js
import pino from "pino";

import { env } from "../config/env.js";

export const logger = pino({
  level: env.logLevel,
});
```

## Örnek 83 — Logger'ı `env.logLevel` ile Güncelleyelim

```env
LOG_LEVEL=info
```

## Örnek 84 — Logger'ı `env.logLevel` ile Güncelleyelim

```js
export const logger = pino({
  level: "info",
});
```

## Örnek 85 — Logger'ı `env.logLevel` ile Güncelleyelim

```text
debug
↓
gösterilmez

info
warn
error
fatal
↓
gösterilir
```

## Örnek 86 — Logger'ı `env.logLevel` ile Güncelleyelim

```env
LOG_LEVEL=error
```

## Örnek 87 — Logger'ı `env.logLevel` ile Güncelleyelim

```env
LOG_LEVEL=info
```

## Örnek 88 — Request Body'yi Neden Olduğu Gibi Loglamıyoruz?

```js
req.log.info({
  body: req.body,
});
```

## Örnek 89 — Request Body'yi Neden Olduğu Gibi Loglamıyoruz?

```text
password
access token
kişisel bilgi
özel uygulama verisi
```

## Örnek 90 — Request Body'yi Neden Olduğu Gibi Loglamıyoruz?

```text
mümkün olan her şeyi kaydetmek
```

## Örnek 91 — Request Body'yi Neden Olduğu Gibi Loglamıyoruz?

```js
import pino from "pino";

import { env } from "../config/env.js";

export const logger = pino({
  level: env.logLevel,
  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      'res.headers["set-cookie"]',
    ],
    remove: true,
  },
});
```

## Örnek 92 — Başlangıç ve Bağlantı Hatalarını Aynı Logger ile İzleyelim

```js
import { env } from "./config/env.js";
import { initMongoConnection } from "./db/initMongoConnection.js";
import { logger } from "./logging/logger.js";
import { app } from "./server.js";

const startServer = async () => {
  try {
    await initMongoConnection();

    const server = app.listen(env.port, () => {
      logger.info(
        { port: env.port },
        "Server çalışmaya başladı.",
      );
    });

    server.on("error", (error) => {
      logger.fatal({ err: error }, "Server dinlemeye başlayamadı.");
      process.exit(1);
    });
  } catch (error) {
    logger.fatal({ err: error }, "MongoDB bağlantısı kurulamadı.");
    process.exit(1);
  }
};

startServer();
```

## Örnek 93 — Logging Parçaları Projede Nerede Duruyor?

```text
src
├── config
│   └── env.js
├── logging
│   └── logger.js
├── middlewares
│   ├── errorHandler.js
│   └── requestLogger.js
├── routers
├── controllers
├── services
├── index.js
└── server.js
```

## Örnek 94 — Logging Parçaları Projede Nerede Duruyor?

```text
.env
↓
config/env.js
↓
env.logLevel
↓
logging/logger.js
↓
logger
```

## Örnek 95 — Logging Parçaları Projede Nerede Duruyor?

```text
logger
↓
requestLogger.js
↓
pino-http
↓
requestLogger Middleware'i
↓
app.use(requestLogger)
```

## Örnek 96 — Logging Parçaları Projede Nerede Duruyor?

```text
Request
↓
requestLogger
↓
req.log kullanılabilir olur
↓
Router / Controller / Service çalışır
↓
Response tamamlanır
↓
pino-http HTTP özet logunu yazar
```

## Örnek 97 — Baştan Sona Bir Request'i Takip Edelim

```http
GET /movies
```

## Örnek 98 — 1. Request Express'e gelir

```text
GET /movies
```

## Örnek 99 — 2. `requestLogger` Request'i görür

```text
requestLogger
↓
pino-http tarafından oluşturulmuş Middleware
```

## Örnek 100 — 3. `req.log` kullanılabilir hâle gelir

```js
req.log.info(...);
req.log.error(...);
```

## Örnek 101 — 4. Normal API akışı devam eder

```text
Rate Limiter
↓
JSON Parser
↓
Router
↓
Controller
↓
Service
↓
MongoDB
```

## Örnek 102 — 5. Response tamamlanır

```text
200 OK
```

## Örnek 103 — 6. `pino-http` HTTP sonucunu loglar

```text
GET /movies
↓
200
↓
18 ms
```

## Örnek 104 — 🧠 Akılda Kalsın

```text
pino
↓
ana logging kütüphanesi
```

## Örnek 105 — 🧠 Akılda Kalsın

```text
logger
↓
pino() ile bizim oluşturduğumuz ana logger nesnesi
```

## Örnek 106 — 🧠 Akılda Kalsın

```text
pino-http
↓
HTTP Request / Response akışını izleyen Middleware'i üretir
```

## Örnek 107 — 🧠 Akılda Kalsın

```text
req.log
↓
pino-http'ın belirli bir Request için kullanılabilir hâle getirdiği logger
```

## Örnek 108 — 🧠 Akılda Kalsın

```text
LOG_LEVEL=info
↓
process.env.LOG_LEVEL = "info"
↓
env.logLevel = "info"
↓
pino({ level: "info" })
```

## Örnek 109 — 🧠 Akılda Kalsın

```text
bir problem oldu
↓
uygulamada ne yaşandığını tahmin etmek zorunda kalmayalım
↓
loglardan geriye dönüp inceleyebilelim
```

## Örnek 110 — Sonraki Adım

```text
geldiğini
↓
nasıl tamamlandığını
↓
ne kadar sürdüğünü
↓
hata oluştuysa hata bilgisini
```
