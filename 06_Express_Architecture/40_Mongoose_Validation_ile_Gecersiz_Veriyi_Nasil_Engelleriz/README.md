# 40. Bölüm — Mongoose Validation ile Geçersiz Veriyi Nasıl Engelleriz?

Schema doğrulamalarını ve doğrulama hatasına verilen yanıtı kendi projenizde uygulayın. Kitaptaki geçersiz veri örnekleriyle sonucu kontrol edin.

## Çalıştırma

[code/ klasörünü](code/) editörde açın ve terminali bu klasörde çalıştırın.

Önce paketleri kilit dosyasındaki sürümlerle kurun:

```bash
npm ci
```

İlk kurulumda [example.env](code/example.env) dosyasını aynı `code/` klasörüne `.env` adıyla kopyalayın. `.env` içindeki `MONGODB_URL` değerini kendi deneme veritabanınızın bağlantı URI’siyle doldurun. Yerel MongoDB kullanıyorsanız MongoDB sunucusunun çalıştığından emin olun. Atlas kullanıyorsanız kitapta anlatılan veritabanı kullanıcısı ve IP erişim izni adımlarını tamamlayın.

Ardından uygulamayı başlatın:

```bash
npm run dev
```

Veritabanı bağlantısı kurulduktan sonra kitaptaki istekleri `http://localhost:3000` üzerinden gönderin.

## Proje dosyaları

Kendi projenizle karşılaştırırken dosyaları aynı yollar üzerinden açın:

- [.gitignore](code/.gitignore)
- [createMessage.js](code/createMessage.js)
- [example.env](code/example.env)
- [movieData.js](code/movieData.js)
- [movieUtils.js](code/movieUtils.js)
- [package-lock.json](code/package-lock.json)
- [package.json](code/package.json)
- [src/controllers/movies.js](code/src/controllers/movies.js)
- [src/db/initMongoConnection.js](code/src/db/initMongoConnection.js)
- [src/db/models/movie.js](code/src/db/models/movie.js)
- [src/index.js](code/src/index.js)
- [src/middlewares/errorHandler.js](code/src/middlewares/errorHandler.js)
- [src/middlewares/requestLogger.js](code/src/middlewares/requestLogger.js)
- [src/routers/movies.js](code/src/routers/movies.js)
- [src/scripts/createMovie.js](code/src/scripts/createMovie.js)
- [src/server.js](code/src/server.js)

## Bölüm örnekleri

[Kod, komut ve çıktı örnekleri](kod_ornekleri.md) dosyasında kitapta okuduğunuz başlığı bulun. Ara adımları ve örnek çıktıları ilgili açıklamayla birlikte inceleyin.

---

[← 39. bölüm](../39_Express_te_Merkezi_Hata_Yonetimi_Nasil_Kurulur/README.md) · [Kitapla birlikte kullanım](../../README.md) · [41. bölüm →](../41_Mongoose_strict_Nedir_Schema_da_Olmayan_Alanlara_Ne_Olur/README.md)
