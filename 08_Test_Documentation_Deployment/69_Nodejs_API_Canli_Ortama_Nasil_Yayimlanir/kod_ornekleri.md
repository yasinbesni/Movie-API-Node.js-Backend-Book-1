# Bölüm 69 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Arkadaşımıza `localhost` Linkini Göndersek Neden Çalışmaz?

```text
http://localhost:3000
```

## Örnek 2 — Arkadaşımıza `localhost` Linkini Göndersek Neden Çalışmaz?

```text
http://localhost:3000/movies
```

## Örnek 3 — Arkadaşımıza `localhost` Linkini Göndersek Neden Çalışmaz?

```text
localhost
↓
onun kendi bilgisayarı
```

## Örnek 4 — Arkadaşımıza `localhost` Linkini Göndersek Neden Çalışmaz?

```text
internetten erişilebilen bir server'da çalışması
+
public bir URL'ye sahip olması
```

## Örnek 5 — Projeyi Terminalden Başlatabildiğimizi Doğrulayalım

```text
Run
```

## Örnek 6 — Projeyi Terminalden Başlatabildiğimizi Doğrulayalım

```json
{
  "scripts": {
    "dev": "nodemon src/index.js",
    "start": "node src/index.js"
  }
}
```

## Örnek 7 — Projeyi Terminalden Başlatabildiğimizi Doğrulayalım

```bash
npm start
```

## Örnek 8 — Projeyi Terminalden Başlatabildiğimizi Doğrulayalım

```http
GET http://localhost:3000/movies
```

## Örnek 9 — Projeyi Terminalden Başlatabildiğimizi Doğrulayalım

```text
npm start
```

## Örnek 10 — Node.js Sürümünü de Belirtelim

```json
{
  "engines": {
    "node": ">=24.0.0 <25.0.0"
  }
}
```

## Örnek 11 — Canlı Server Bizim `.env` Dosyamızı Nereden Bulacak?

```text
.env
```

## Örnek 12 — Canlı Server Bizim `.env` Dosyamızı Nereden Bulacak?

```text
MONGODB_URL
CORS_ORIGIN
RATE_LIMIT_WINDOW_MS
RATE_LIMIT_LIMIT
LOG_LEVEL
```

## Örnek 13 — Canlı Server Bizim `.env` Dosyamızı Nereden Bulacak?

```text
lokal
↓
.env

canlı platform
↓
platformun environment variable ayarları
```

## Örnek 14 — Canlı Server Bizim `.env` Dosyamızı Nereden Bulacak?

```js
env.mongodbUrl
env.port
env.corsOrigin
```

## Örnek 15 — Portu Kodun İçine Yazmamak Neden Önemliydi?

```env
PORT=3000
```

## Örnek 16 — Portu Kodun İçine Yazmamak Neden Önemliydi?

```js
const server = app.listen(
  env.port,
  "0.0.0.0",
  () => {
    logger.info(
      { port: env.port },
      "Server çalışmaya başladı.",
    );
  },
);
```

## Örnek 17 — Portu Kodun İçine Yazmamak Neden Önemliydi?

```text
0.0.0.0
```

## Örnek 18 — Portu Kodun İçine Yazmamak Neden Önemliydi?

```text
server yalnızca kendi makinesinden gelen bağlantıyı dinlemesin
↓
platformun yönlendirdiği dış bağlantıları da kabul edebilsin
```

## Örnek 19 — Canlıya Göndermeden Önce Basit Bir `/health` Endpoint'i Ekleyelim

```js
app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
  });
});
```

## Örnek 20 — Canlıya Göndermeden Önce Basit Bir `/health` Endpoint'i Ekleyelim

```json
{
  "status": "ok"
}
```

## Örnek 21 — Canlıya Göndermeden Önce Basit Bir `/health` Endpoint'i Ekleyelim

```text
HTTP server ayakta mı?
```

## Örnek 22 — Deployment Öncesi Lokal Kontrol

```text
npm ci
↓
kilit dosyasındaki bağımlılıklar kuruluyor mu?

npm start
↓
uygulama başlıyor mu?

GET /health
↓
200 dönüyor mu?

Postman Local Collection
↓
temel testler geçiyor mu?
```

## Örnek 23 — Render'da İlk Web Service'i Oluşturalım

```text
Git repository bağla
↓
Node.js Web Service oluştur
↓
build / start komutlarını belirt
↓
environment variables ekle
↓
deploy
```

## Örnek 24 — Build Command

```bash
npm ci
```

## Örnek 25 — Start Command

```text
npm start
```

## Örnek 26 — İlk Deploy Başarısız Olursa Nereden Bakacağız?

```text
uygulama başladı
ama platform public URL'ye bağlanamıyor
```

## Örnek 27 — İlk Deploy Başarısız Olursa Nereden Bakacağız?

```text
build tamamlandı mı?
↓
start komutu çalıştı mı?
↓
config hatası var mı?
↓
MongoDB bağlantısı kuruluyor mu?
↓
server doğru portta dinliyor mu?
```

## Örnek 28 — MongoDB Atlas Canlı Server'a İzin Veriyor mu?

```text
Render Web Service
↓
MONGODB_URL
↓
MongoDB Atlas
```

## Örnek 29 — Public URL Geldi: Gerçekten Çalışıyor mu?

```text
https://movie-api-example.onrender.com
```

## Örnek 30 — Public URL Geldi: Gerçekten Çalışıyor mu?

```http
GET https://movie-api-example.onrender.com/health
```

## Örnek 31 — Public URL Geldi: Gerçekten Çalışıyor mu?

```http
200 OK
```

## Örnek 32 — Public URL Geldi: Gerçekten Çalışıyor mu?

```http
GET https://movie-api-example.onrender.com/movies
```

## Örnek 33 — Public URL Geldi: Gerçekten Çalışıyor mu?

```text
https://movie-api-example.onrender.com/docs
```

## Örnek 34 — Aynı Postman Testlerini Production'da Çalıştıralım

```text
Local
↓
baseUrl = http://localhost:3000
```

## Örnek 35 — Aynı Postman Testlerini Production'da Çalıştıralım

```text
baseUrl = https://movie-api-example.onrender.com
```

## Örnek 36 — Aynı Postman Testlerini Production'da Çalıştıralım

```http
{{baseUrl}}/movies
```

## Örnek 37 — Aynı Postman Testlerini Production'da Çalıştıralım

```text
aynı test akışı
↓
Local API'de geçti
↓
Production API'de de geçiyor mu?
```

## Örnek 38 — Proxy Üzerinden Gelen İsteklerde IP’yi Doğrulayalım

```js
const parseTrustProxyHops = (value) => {
  const hops = Number(value ?? 0);

  if (!Number.isSafeInteger(hops) || hops < 0) {
    throw new Error("TRUST_PROXY_HOPS sıfır veya pozitif tam sayı olmalıdır.");
  }

  return hops;
};
```

## Örnek 39 — Proxy Üzerinden Gelen İsteklerde IP’yi Doğrulayalım

```js
trustProxyHops: parseTrustProxyHops(
  process.env.TRUST_PROXY_HOPS,
),
```

## Örnek 40 — Proxy Üzerinden Gelen İsteklerde IP’yi Doğrulayalım

```js
app.set("trust proxy", env.trustProxyHops);
```

## Örnek 41 — Proxy Üzerinden Gelen İsteklerde IP’yi Doğrulayalım

```js
app.get("/ip-check", (req, res) => {
  res.json({ ip: req.ip });
});
```

## Örnek 42 — CORS Neden Canlıda Tekrar Karşımıza Çıkabilir?

```env
CORS_ORIGIN=http://localhost:5173
```

## Örnek 43 — CORS Neden Canlıda Tekrar Karşımıza Çıkabilir?

```text
https://movies.example.com
```

## Örnek 44 — Render Health Check'i `/health` Üzerinden Yapabilir

```text
/health
```

## Örnek 45 — Render Health Check'i `/health` Üzerinden Yapabilir

```http
200 OK
```

## Örnek 46 — Yeni Commit Gönderdiğimizde Ne Olur?

```text
Git push
↓
yeni build
↓
yeni uygulama sürümü başlar
↓
health check geçer
↓
yeni sürüm trafik alır
```

## Örnek 47 — Deployment Mantığı Platformdan Bağımsızdır

```text
uygulama nasıl kurulacak?
↓
hangi komutla başlayacak?
↓
config nereden gelecek?
↓
hangi porta bağlanacak?
↓
veritabanına erişebiliyor mu?
↓
logları nereden okuyacağız?
↓
health check nasıl yapılacak?
↓
public URL nedir?
```

## Örnek 48 — 🧠 Akılda Kalsın

```text
aynı uygulama kodunu
↓
başka bir çalışma ortamında
↓
public URL ile çalıştırmak
```

## Örnek 49 — 🧠 Akılda Kalsın

```text
npm start
config / environment variables
PORT / host
MongoDB erişimi
logs
health check
Postman tests
OpenAPI docs
```

## Örnek 50 — 🧠 Akılda Kalsın

```text
production için kodu elle yeniden yazma
↓
aynı kodu doğru config ile çalıştır
```

## Örnek 51 — Sonraki Adım

```text
temiz kurulum çalışıyor mu?
↓
Local testler geçiyor mu?
↓
Production testler geçiyor mu?
↓
doküman kodla aynı şeyi söylüyor mu?
↓
geçici debug kodları kaldı mı?
```
