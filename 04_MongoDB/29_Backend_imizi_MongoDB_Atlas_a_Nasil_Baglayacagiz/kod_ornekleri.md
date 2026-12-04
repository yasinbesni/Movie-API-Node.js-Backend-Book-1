# Bölüm 29 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — 1. Bağlantı URI’sini Kendi Ortamımıza Uyarlamak

```text
mongodb+srv://<db_username>:<db_password>@bookcluster.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=BookCluster
```

## Örnek 2 — Parolada özel karakter bulunması

```js
encodeURIComponent("Ornek@Parola:2026");
// "Ornek%40Parola%3A2026"
```

## Örnek 3 — Veritabanı adı

```text
mongodb+srv://book_user:KODLANMIS_PAROLA@bookcluster.xxxxx.mongodb.net/movieApp?retryWrites=true&w=majority&appName=BookCluster
```

## Örnek 4 — 2. Bağlantı Bilgisini `.env` Dosyasına Yerleştirmek

```env
MONGODB_URL=mongodb+srv://book_user:KODLANMIS_PAROLA@bookcluster.xxxxx.mongodb.net/movieApp?retryWrites=true&w=majority&appName=BookCluster
```

## Örnek 5 — Git takibinin dışında tutmak

```gitignore
.env
```

## Örnek 6 — Node.js sürümünü kontrol etmek

```bash
node -v
```

## Örnek 7 — Node.js sürümünü kontrol etmek

```bash
npm install dotenv mongoose
```

## Örnek 8 — Node.js sürümünü kontrol etmek

```bash
npm ls mongoose mongodb
```

## Örnek 9 — `.env` değerlerini uygulamaya yüklemek

```js
import "dotenv/config";
```

## Örnek 10 — 4. Bağlantı Fonksiyonunu Yazmak

```js
import mongoose from "mongoose";

export const initMongoConnection = async () => {
  await mongoose.connect(process.env.MONGODB_URL);

  console.log("MongoDB bağlantısı başarılı.");
};
```

## Örnek 11 — Eksik ayarı ve bağlantı hatasını ele almak

```js
import mongoose from "mongoose";

export const initMongoConnection = async () => {
  const mongoUrl = process.env.MONGODB_URL;

  if (!mongoUrl) {
    throw new Error("MONGODB_URL ortam değişkeni tanımlı değil.");
  }

  try {
    await mongoose.connect(mongoUrl);

    console.log("MongoDB bağlantısı başarılı.");
  } catch (error) {
    console.error("MongoDB bağlantısı kurulamadı:", error.message);
    throw error;
  }
};
```

## Örnek 12 — 5. Bağlantıyı Uygulamanın Başlangıcına Eklemek

```js
import "dotenv/config";
import { initMongoConnection } from "./src/db/initMongoConnection.js";
```

## Örnek 13 — 5. Bağlantıyı Uygulamanın Başlangıcına Eklemek

```js
const startServer = async () => {
  try {
    await initMongoConnection();

    app.listen(3000, () => {
      console.log("Server 3000 portunda çalışıyor.");
    });
  } catch (error) {
    console.error("Uygulama başlatılamadı:", error.message);
    process.exitCode = 1;
  }
};

startServer();
```

## Örnek 14 — 6. Uygulamayı Çalıştırmak ve Sonucu Görmek

```bash
npm run dev
```

## Örnek 15 — 6. Uygulamayı Çalıştırmak ve Sonucu Görmek

```text
MongoDB bağlantısı başarılı.
Server 3000 portunda çalışıyor.
```

## Örnek 16 — Bölüm Özeti ve Sonraki Adım

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "voteAverage": 8.7
}
```
