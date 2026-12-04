# Bölüm 63 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Aynı Kod Farklı Ortamlarda Çalıştığında Hangi Değerler Değişir?

```js
app.listen(3000);
```

## Örnek 2 — Aynı Kod Farklı Ortamlarda Çalıştığında Hangi Değerler Değişir?

```env
MONGODB_URL=mongodb+srv://...
```

## Örnek 3 — Aynı Kod Farklı Ortamlarda Çalıştığında Hangi Değerler Değişir?

```js
process.env.MONGODB_URL
```

## Örnek 4 — Aynı Kod Farklı Ortamlarda Çalıştığında Hangi Değerler Değişir?

```text
PORT=8080
```

## Örnek 5 — Aynı Kod Farklı Ortamlarda Çalıştığında Hangi Değerler Değişir?

```text
kendi bilgisayarımız
↓
PORT=3000
MONGODB_URL=geliştirme veritabanı

production ortamı
↓
PORT=8080
MONGODB_URL=production veritabanı
```

## Örnek 6 — Aynı Kod Farklı Ortamlarda Çalıştığında Hangi Değerler Değişir?

```text
film oluşturur
filmleri listeler
filmleri günceller
filmleri siler
```

## Örnek 7 — Aynı Kod Farklı Ortamlarda Çalıştığında Hangi Değerler Değişir?

```text
port
veritabanı bağlantı URL’si
izin verilen frontend origin’i
rate limit ayarları
```

## Örnek 8 — Aynı Kod Farklı Ortamlarda Çalıştığında Hangi Değerler Değişir?

```text
uygulamanın çalıştığı ortam
```

## Örnek 9 — Aynı Kod Farklı Ortamlarda Çalıştığında Hangi Değerler Değişir?

```text
development
```

## Örnek 10 — Aynı Kod Farklı Ortamlarda Çalıştığında Hangi Değerler Değişir?

```text
production
```

## Örnek 11 — `.env` Dosyasını Zaten Kullanıyoruz; Sorun Nerede?

```env
MONGODB_URL=mongodb+srv://...
```

## Örnek 12 — `.env` Dosyasını Zaten Kullanıyoruz; Sorun Nerede?

```js
import "dotenv/config";
```

## Örnek 13 — `.env` Dosyasını Zaten Kullanıyoruz; Sorun Nerede?

```js
process.env.MONGODB_URL
```

## Örnek 14 — `.env` Dosyasını Zaten Kullanıyoruz; Sorun Nerede?

```js
process.env.PORT
```

## Örnek 15 — `.env` Dosyasını Zaten Kullanıyoruz; Sorun Nerede?

```text
CORS_ORIGIN
RATE_LIMIT_LIMIT
RATE_LIMIT_WINDOW_MS
```

## Örnek 16 — `.env` Dosyasını Zaten Kullanıyoruz; Sorun Nerede?

```text
bu değer gerçekten var mı?
boş bırakılmış mı?
Number'a çevrilmeli mi?
geçersiz bir değer verilmiş mi?
değer verilmezse default kullanılacak mı?
```

## Örnek 17 — `.env` Dosyasını Zaten Kullanıyoruz; Sorun Nerede?

```js
const port = Number(process.env.PORT ?? 3000);

if (
  !Number.isSafeInteger(port) ||
  port < 1 ||
  port > 65535
) {
  throw new Error(
    "PORT 1 ile 65535 arasında tam sayı olmalıdır.",
  );
}
```

## Örnek 18 — `.env` Dosyasını Zaten Kullanıyoruz; Sorun Nerede?

```js
if (!process.env.MONGODB_URL) {
  throw new Error(
    "MONGODB_URL zorunludur.",
  );
}
```

## Örnek 19 — `.env` ile `config` Aynı Görevi Yapmaz

```env
MONGODB_URL=mongodb+srv://...
PORT=3000
```

## Örnek 20 — `.env` ile `config` Aynı Görevi Yapmaz

```text
process.env değerini oku
↓
eksik mi kontrol et
↓
gerekirse dönüştür
↓
geçerli mi kontrol et
↓
default gerekiyorsa uygula
↓
uygulamanın kullanacağı değeri export et
```

## Örnek 21 — `.env` ile `config` Aynı Görevi Yapmaz

```text
.env
↓
ham değer

config/env.js
↓
uygulamaya hazır değer
```

## Örnek 22 — `.env` ile `config` Aynı Görevi Yapmaz

```text
değer hangi kaynaktan geldi?
↓
.env veya deployment platformu

uygulama ne okuyor?
↓
process.env
```

## Örnek 23 — Önce `PORT` Değerini de Dışarı Alalım

```env
MONGODB_URL=mongodb+srv://...
PORT=3000
```

## Örnek 24 — Önce `PORT` Değerini de Dışarı Alalım

```js
app.listen(process.env.PORT);
```

## Örnek 25 — Önce `PORT` Değerini de Dışarı Alalım

```text
PORT hiç verilmezse ne olacak?
PORT boşsa ne olacak?
PORT="abc" ise ne olacak?
PORT JavaScript tarafında Number mı gelecek?
```

## Örnek 26 — `process.env` Değerleri String Olarak Gelir

```env
PORT=3000
```

## Örnek 27 — `process.env` Değerleri String Olarak Gelir

```js
console.log(process.env.PORT);
console.log(typeof process.env.PORT);
```

## Örnek 28 — `process.env` Değerleri String Olarak Gelir

```text
3000
string
```

## Örnek 29 — `process.env` Değerleri String Olarak Gelir

```text
.env
↓
PORT=3000
↓
process.env.PORT
↓
"3000"
```

## Örnek 30 — Merkezi Config Dosyasını Oluşturalım

```text
src/config/env.js
```

## Örnek 31 — Merkezi Config Dosyasını Oluşturalım

```js
import "dotenv/config";
```

## Örnek 32 — Merkezi Config Dosyasını Oluşturalım

```text
MONGODB_URL
↓
zorunlu String olarak kontrol et

PORT
↓
Number'a dönüştür ve geçerli aralıkta mı kontrol et
```

## Örnek 33 — Zorunlu Değerleri Kontrol Edelim

```js
const getRequiredEnv = (name) => {
  const value = process.env[name];

  if (
    typeof value !== "string" ||
    value.trim() === ""
  ) {
    throw new Error(
      `${name} environment variable zorunludur.`,
    );
  }

  return value;
};
```

## Örnek 34 — Zorunlu Değerleri Kontrol Edelim

```text
getRequiredEnv("MONGODB_URL")
↓
process.env.MONGODB_URL değerini oku
↓
yok mu veya boş mu?
├─ evet → hata üret
└─ hayır → değeri döndür
```

## Örnek 35 — Zorunlu Değerleri Kontrol Edelim

```env
MONGODB_URL=
```

## Örnek 36 — Zorunlu Değerleri Kontrol Edelim

```text
MONGODB_URL environment variable zorunludur.
```

## Örnek 37 — `PORT` Değerini Number'a Çevirelim

```text
PORT=3000
PORT=abc
PORT=70000
```

## Örnek 38 — `PORT` Değerini Number'a Çevirelim

```js
const parsePort = (value) => {
  const port = Number(value ?? 3000);

  if (
    !Number.isSafeInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    throw new Error(
      "PORT 1 ile 65535 arasında tam sayı olmalıdır.",
    );
  }

  return port;
};
```

## Örnek 39 — `PORT` Değerini Number'a Çevirelim

```text
process.env.PORT
↓
"3000"
↓
Number(...)
↓
3000
↓
tam sayı mı?
↓
1–65535 aralığında mı?
↓
geçerliyse kullan
```

## Örnek 40 — `??` Burada Neden Kullanılıyor?

```js
value ?? 3000
```

## Örnek 41 — `??` Burada Neden Kullanılıyor?

```text
null
veya
undefined
```

## Örnek 42 — `??` Burada Neden Kullanılıyor?

```text
undefined
↓
3000
```

## Örnek 43 — `??` Burada Neden Kullanılıyor?

```env
PORT=abc
```

## Örnek 44 — `??` Burada Neden Kullanılıyor?

```text
değer verilmemiş
↓
default kullanılabilir

değer verilmiş ama hatalı
↓
hata üret
```

## Örnek 45 — Uygulamanın Kullanacağı `env` Nesnesini Oluşturalım

```js
export const env = {
  mongodbUrl: getRequiredEnv(
    "MONGODB_URL",
  ),
  port: parsePort(process.env.PORT),
};
```

## Örnek 46 — Uygulamanın Kullanacağı `env` Nesnesini Oluşturalım

```js
import "dotenv/config";

const getRequiredEnv = (name) => {
  const value = process.env[name];

  if (
    typeof value !== "string" ||
    value.trim() === ""
  ) {
    throw new Error(
      `${name} environment variable zorunludur.`,
    );
  }

  return value;
};

const parsePort = (value) => {
  const port = Number(value ?? 3000);

  if (
    !Number.isSafeInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    throw new Error(
      "PORT 1 ile 65535 arasında tam sayı olmalıdır.",
    );
  }

  return port;
};

export const env = {
  mongodbUrl: getRequiredEnv(
    "MONGODB_URL",
  ),
  port: parsePort(process.env.PORT),
};
```

## Örnek 47 — Uygulamanın Kullanacağı `env` Nesnesini Oluşturalım

```text
process.env.MONGODB_URL
↓
zorunlu olduğu kontrol edilmemiş ham String

env.mongodbUrl
↓
varlığı kontrol edilmiş değer
```

## Örnek 48 — Uygulamanın Kullanacağı `env` Nesnesini Oluşturalım

```text
process.env.PORT
↓
"3000"

env.port
↓
3000
```

## Örnek 49 — Uygulamanın Kullanacağı `env` Nesnesini Oluşturalım

```text
.env veya deployment ortamı
↓
process.env
↓
src/config/env.js
↓
doğrulanmış / dönüştürülmüş env nesnesi
↓
uygulamanın geri kalanı
```

## Örnek 50 — MongoDB Bağlantısını Merkezi Config'e Bağlayalım

```js
await mongoose.connect(
  process.env.MONGODB_URL,
);
```

## Örnek 51 — MongoDB Bağlantısını Merkezi Config'e Bağlayalım

```js
import mongoose from "mongoose";

import { env } from "../config/env.js";

export const initMongoConnection = async () => {
  await mongoose.connect(env.mongodbUrl);
};
```

## Örnek 52 — MongoDB Bağlantısını Merkezi Config'e Bağlayalım

```text
environment variable'ın adı ne?
değer boş olabilir mi?
nereden yüklendi?
```

## Örnek 53 — MongoDB Bağlantısını Merkezi Config'e Bağlayalım

```text
MongoDB'ye bağlanacağım URL nedir?
↓
env.mongodbUrl
```

## Örnek 54 — Server Portunu da `env` Üzerinden Kullanalım

```js
app.listen(3000, () => {
  console.log(
    "Server 3000 portunda çalışıyor.",
  );
});
```

## Örnek 55 — Server Portunu da `env` Üzerinden Kullanalım

```js
import { env } from "./config/env.js";
import { initMongoConnection } from "./db/initMongoConnection.js";
import { app } from "./server.js";

const startServer = async () => {
  try {
    await initMongoConnection();

    app.listen(env.port, () => {
      console.log(
        `Server ${env.port} portunda çalışıyor.`,
      );
    });
  } catch (error) {
    console.error(
      "Uygulama başlatılamadı:",
      error.message,
    );

    process.exitCode = 1;
  }
};

startServer();
```

## Örnek 56 — Server Portunu da `env` Üzerinden Kullanalım

```env
PORT=4000
```

## Örnek 57 — Server Portunu da `env` Üzerinden Kullanalım

```text
env.port
↓
4000
```

## Örnek 58 — `dotenv/config` Neden Artık `env.js` İçinde?

```js
import "dotenv/config";
```

## Örnek 59 — `dotenv/config` Neden Artık `env.js` İçinde?

```text
src/config/env.js
```

## Örnek 60 — `dotenv/config` Neden Artık `env.js` İçinde?

```text
.env değerlerini yükle
↓
process.env üzerinden oku
↓
doğrula / dönüştür
↓
env nesnesi olarak export et
```

## Örnek 61 — Geçersiz Port

```env
PORT=abc
```

## Örnek 62 — Geçersiz Port

```text
PORT 1 ile 65535 arasında tam sayı olmalıdır.
```

## Örnek 63 — Geçersiz Port

```env
PORT=3000
```

## Örnek 64 — Eksik MongoDB Bağlantı URL’si

```env
MONGODB_URL=
```

## Örnek 65 — Eksik MongoDB Bağlantı URL’si

```text
MONGODB_URL environment variable zorunludur.
```

## Örnek 66 — Eksik MongoDB Bağlantı URL’si

```text
hatalı config
↓
server Request kabul etmeye başlamadan fark edilir
```

## Örnek 67 — `example.env` Neden Gerekli?

```text
hangi environment variable'ları tanımlamalıyım?
```

## Örnek 68 — `example.env` Neden Gerekli?

```text
example.env
```

## Örnek 69 — `example.env` Neden Gerekli?

```env
MONGODB_URL=your_mongodb_connection_string
PORT=3000
```

## Örnek 70 — `example.env` Neden Gerekli?

```text
example.env
↓
hangi key'ler gerekli gör
↓
kendi .env dosyanı oluştur
↓
gerçek değerleri yaz
```

## Örnek 71 — `example.env` Neden Gerekli?

```text
.env
↓
gerçek değerler
↓
Git'e gönderilmez

example.env
↓
şablon
↓
Git'e gönderilebilir
```

## Örnek 72 — `config` ile `constants` Arasındaki Farkı Şimdi Netleştirelim

```js
export const HIGH_RATING_THRESHOLD = 8;
```

## Örnek 73 — `config` ile `constants` Arasındaki Farkı Şimdi Netleştirelim

```text
src/config/env.js
```

## Örnek 74 — `config` ile `constants` Arasındaki Farkı Şimdi Netleştirelim

```text
HIGH_RATING_THRESHOLD = 8
↓
uygulamanın kendi kararı
↓
constants

DEFAULT_LIMIT = 10
↓
uygulamanın kendi kararı
↓
constants

PORT=3000 veya PORT=8080
↓
çalışma ortamına göre değişebilir
↓
config

MONGODB_URL
↓
ortama göre değişir
↓
config
```

## Örnek 75 — `config` ile `constants` Arasındaki Farkı Şimdi Netleştirelim

```text
constants
↓
kodun ortak sabit kararları

config
↓
çalışma ortamına göre değişebilen ayarlar
```

## Örnek 76 — Proje Yapımız Şimdi Nasıl?

```text
project
├── .env
├── example.env
└── src
    ├── config
    │   └── env.js
    ├── constants
    ├── controllers
    ├── db
    ├── middlewares
    ├── routers
    ├── services
    ├── utils
    ├── validation
    ├── index.js
    └── server.js
```

## Örnek 77 — Proje Yapımız Şimdi Nasıl?

```text
src/config/env.js
↓
environment ayarlarını hazırlar

src/constants
↓
uygulamanın ortak sabit kararlarını tutar
```

## Örnek 78 — Yeni Çalışma Ayarlarını Config’e Eklemek

```text
MONGODB_URL
PORT
```

## Örnek 79 — Yeni Çalışma Ayarlarını Config’e Eklemek

```text
CORS_ORIGIN
```

## Örnek 80 — Yeni Çalışma Ayarlarını Config’e Eklemek

```text
uygulama gerçekten bu ayara ihtiyaç duyuyor mu?
├─ evet → config'e ekle
└─ hayır → şimdilik ekleme
```

## Örnek 81 — 🧠 Akılda Kalsın

```text
uygulamanın çalıştığı ortama göre değişebilen dış değer
```

## Örnek 82 — 🧠 Akılda Kalsın

```text
process.env
↓
oku
↓
doğrula
↓
dönüştür / default uygula
↓
env nesnesi
↓
uygulama
```

## Örnek 83 — 🧠 Akılda Kalsın

```js
process.env.X
```

## Örnek 84 — 🧠 Akılda Kalsın

```text
.env / deployment environment
↓
ham değerleri sağlar

config/env.js
↓
bu değerleri uygulamaya hazırlar

constants
↓
uygulamanın ortak sabit kararlarını tutar
```

## Örnek 85 — Sonraki Adım

```text
http://localhost:5173
```

## Örnek 86 — Sonraki Adım

```text
http://localhost:3000
```
