# 18. Bölüm — Request Body ile JSON Verisi Göndermek

Postman’de **Body → raw → JSON** seçip kitaptaki film bilgilerini gönderin. Aşağıdaki `index.js` dosyasında `express.json()` satırının konumunu ve Route içinde `req.body` ile verilere nasıl erişildiğini kendi kodunuzla karşılaştırın.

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

[← 17. bölüm](../17_Postman_ile_Request_Gondermek/README.md) · [Kitapla birlikte kullanım](../../README.md) · [19. bölüm →](../19_Middleware_ile_Request_Akisini_Yonetmek/README.md)
