# Bölüm 70 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Movie API’yi Teslime Hazırlamak

```text
"bende çalışıyor"
```

## Örnek 2 — Movie API’yi Teslime Hazırlamak

```text
"teslim edilmeye hazır"
```

## Örnek 3 — Movie API’yi Teslime Hazırlamak

```text
yeni özellik ekleme
↓
mevcut sistemi kontrol et
↓
hata bulursan düzelt
↓
tekrar test et
```

## Örnek 4 — 1. Temiz Kurulum Gerçekten Çalışıyor mu?

```bash
npm ci
```

## Örnek 5 — 1. Temiz Kurulum Gerçekten Çalışıyor mu?

```bash
npm start
```

## Örnek 6 — 1. Temiz Kurulum Gerçekten Çalışıyor mu?

```text
package'lar eksiksiz kuruluyor mu?
↓
config eksikse anlaşılır hata veriyor mu?
↓
MongoDB bağlantısı kuruluyor mu?
↓
server başlıyor mu?
```

## Örnek 7 — 2. Önce En Basit Sağlık Kontrolünü Yapalım

```http
GET /health
```

## Örnek 8 — 2. Önce En Basit Sağlık Kontrolünü Yapalım

```http
200 OK
```

## Örnek 9 — 2. Önce En Basit Sağlık Kontrolünü Yapalım

```text
/docs
```

## Örnek 10 — 2. Önce En Basit Sağlık Kontrolünü Yapalım

```text
uygulama ayakta
+
dokümantasyon Route'u erişilebilir
```

## Örnek 11 — 3. Postman Collection'ı Local Ortamda Baştan Sona Çalıştıralım

```text
Local
↓
baseUrl = http://localhost:3000
```

## Örnek 12 — 3. Postman Collection'ı Local Ortamda Baştan Sona Çalıştıralım

```text
GET Movies
↓
POST Movie
↓
GET Movie By Id
↓
PATCH Movie
↓
GET Movie By Id - After Update
↓
POST Movie - Invalid Body
↓
DELETE Movie
↓
GET Movie By Id - After Delete
```

## Örnek 13 — 3. Postman Collection'ı Local Ortamda Baştan Sona Çalıştıralım

```text
Failed
```

## Örnek 14 — 3. Postman Collection'ı Local Ortamda Baştan Sona Çalıştıralım

```text
status mu farklı?
Body mi farklı?
validation mı değişti?
Response sözleşmesi mi değişti?
```

## Örnek 15 — 4. OpenAPI Dokümanı Gerçek Kodla Uyumlu mu?

```text
GET /movies query parameter'ları
POST required alanları
PATCH gönderilebilen alanlar
status code'lar
Response data / meta / errors yapısı
```

## Örnek 16 — 4. OpenAPI Dokümanı Gerçek Kodla Uyumlu mu?

```text
pagination constant
↓
MAX_LIMIT = 50
```

## Örnek 17 — 4. OpenAPI Dokümanı Gerçek Kodla Uyumlu mu?

```text
maximum: 50
```

## Örnek 18 — 4. OpenAPI Dokümanı Gerçek Kodla Uyumlu mu?

```text
voteAverage 0–10
```

## Örnek 19 — 5. Final Kod Temizliği Yapalım

```text
console.log(
console.error(
TODO
TEMP
```

## Örnek 20 — 5. Final Kod Temizliği Yapalım

```text
kalıcı uygulama log'u mu?
↓
logger kullan

eski deney kodu mu?
↓
sil
```

## Örnek 21 — 5. Final Kod Temizliği Yapalım

```text
3000
10
50
8
60000
100
localhost
```

## Örnek 22 — 5. Final Kod Temizliği Yapalım

```text
ortak uygulama kararı mı?
↓
constant olabilir

ortama göre değişen ayar mı?
↓
config olabilir

yalnızca o kodun doğal literal değeri mi?
↓
yerinde kalabilir
```

## Örnek 23 — 6. Secret ve Repository Kontrolü

```text
.env
MongoDB gerçek connection string
şifre / token benzeri secret değerler
```

## Örnek 24 — 6. Secret ve Repository Kontrolü

```text
example.env
```

## Örnek 25 — 7. Production Environment'ta Aynı Testleri Çalıştıralım

```text
Production
↓
baseUrl = https://movie-api-example.onrender.com
```

## Örnek 26 — 7. Production Environment'ta Aynı Testleri Çalıştıralım

```text
Local Passed
↓
Production Passed
```

## Örnek 27 — 7. Production Environment'ta Aynı Testleri Çalıştıralım

```text
yayımlanan kod ve Node.js sürümü
production config
MongoDB ağ erişimi ve kullanılan veritabanı
rate limit ve proxy ayarı
başlangıç komutu / port
```

## Örnek 28 — 8. Production Loglarını Gerçek Bir Request ile Kontrol Edelim

```http
GET /movies
```

## Örnek 29 — 8. Production Loglarını Gerçek Bir Request ile Kontrol Edelim

```text
Request path
status code
response time
```

## Örnek 30 — 8. Production Loglarını Gerçek Bir Request ile Kontrol Edelim

```http
GET /movies/000000000000000000000001
```

## Örnek 31 — 9. README Bir Yabancının Projeye Giriş Noktasıdır

```text
Bu proje ne?
↓
Nasıl kurulur?
↓
Hangi environment variable'lar gerekli?
↓
Nasıl başlatılır?
↓
API dokümantasyonu nerede?
↓
Testler nasıl çalıştırılır?
↓
Canlı URL ne?
```

## Örnek 32 — 9. README Bir Yabancının Projeye Giriş Noktasıdır

```markdown
# Movie API

## Kullanılan Teknolojiler

## Kurulum

## Environment Variables

## Çalıştırma

## API Documentation

## Postman Tests

## Live URL
```

## Örnek 33 — 11. Endpoint Listemizi Son Kez Kontrol Edelim

```text
GET /health
GET /docs
```

## Örnek 34 — 11. Endpoint Listemizi Son Kez Kontrol Edelim

```text
hangi input'u kabul ediyor?
hangi status code'ları döndürüyor?
Response yapısı nasıl?
hangi Postman testi bunu doğruluyor?
```

## Örnek 35 — Final Teslim Kontrol Listesi

```text
"sonra bakarım"
```

## Örnek 36 — 🧠 Akılda Kalsın

```text
problem gör
↓
çalışan en basit çözümü kur
↓
problemin büyüdüğü noktayı gözlemle
↓
sorumlulukları ayır
↓
validation ekle
↓
logla
↓
test et
↓
dokümante et
↓
canlı ortamda doğrula
```

## Örnek 37 — 🧠 Akılda Kalsın

```text
yeni özellik eklemeyi bırak
↓
mevcut sistemi baştan sona kanıtla
```
