# 19. Bölüm — Middleware ile Request Akışını Yönetmek

Middleware örneklerini kitaptaki sırayla uygulayın. Kendi `index.js` dosyanızla örneği karşılaştırırken middleware'lerin tanımlanma sırasına ve `next()` çağrılarına dikkat edin.

## Çalıştırma

[code/ klasörünü](code/) editörde açın ve terminali bu klasörde çalıştırın.

Önce paketleri kilit dosyasındaki sürümlerle kurun:

```bash
npm ci
```

Ardından uygulamayı başlatın:

```bash
npm run dev
```

Kitaptaki HTTP isteklerini `http://localhost:3000` üzerinden gönderin.

## Proje dosyaları

Kendi projenizle karşılaştırırken dosyaları aynı yollar üzerinden açın:

- [.gitignore](code/.gitignore)
- [createMessage.js](code/createMessage.js)
- [index.js](code/index.js)
- [movieData.js](code/movieData.js)
- [movieUtils.js](code/movieUtils.js)
- [package-lock.json](code/package-lock.json)
- [package.json](code/package.json)

## Bölüm örnekleri

[Kod, komut ve çıktı örnekleri](kod_ornekleri.md) dosyasında kitapta okuduğunuz başlığı bulun. Ara adımları ve örnek çıktıları ilgili açıklamayla birlikte inceleyin.

---

[← 18. bölüm](../18_Request_Body_ile_JSON_Verisi_Gondermek/README.md) · [Kitapla birlikte kullanım](../../README.md) · [20. bölüm →](../../04_MongoDB/20_Veriyi_Nerede_Saklayacagiz/README.md)
