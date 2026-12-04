# 67. Bölüm — Postman Collection, Environment ve Tests ile API Nasıl Kontrol Edilir?

Bu bölümün `code/` klasöründeki Movie API'yi çalıştırarak kitaptaki Collection ve Environment adımlarını uygulayın. Oluşturduğunuz istekleri ve testleri aşağıdaki Postman dosyalarıyla karşılaştırabilirsiniz.

[Postman dosyaları ve kullanım adımları](postman/README.md)

## Çalıştırma

[code/ klasörünü](code/) editörde açın ve terminali bu klasörde çalıştırın.

Önce paketleri kilit dosyasındaki sürümlerle kurun:

```bash
npm ci
```

İlk kurulumda [example.env](code/example.env) dosyasını aynı `code/` klasörüne `.env` adıyla kopyalayın. `.env` içindeki `MONGODB_URL` değerini kendi deneme veritabanınızın bağlantı URI’siyle doldurun. Diğer ayarlar için şablondaki değerlerle başlayabilirsiniz. Yerel MongoDB kullanıyorsanız MongoDB sunucusunun çalıştığından emin olun. Atlas kullanıyorsanız kitapta anlatılan veritabanı kullanıcısı ve IP erişim izni adımlarını tamamlayın.

Ardından uygulamayı başlatın:

```bash
npm run dev
```

Veritabanı bağlantısı kurulduktan sonra kitaptaki istekleri `http://localhost:3000` üzerinden gönderin. `.env` dosyasında `PORT` değerini değiştirdiyseniz URL’de de aynı portu kullanın.

## Proje dosyaları

Kendi projenizle karşılaştırırken dosyaları aynı yollar üzerinden açın:

- [.gitignore](code/.gitignore)
- [createMessage.js](code/createMessage.js)
- [example.env](code/example.env)
- [movieData.js](code/movieData.js)
- [movieUtils.js](code/movieUtils.js)
- [package-lock.json](code/package-lock.json)
- [package.json](code/package.json)
- [src/config/env.js](code/src/config/env.js)
- [src/constants/movie.js](code/src/constants/movie.js)
- [src/constants/pagination.js](code/src/constants/pagination.js)
- [src/controllers/movies.js](code/src/controllers/movies.js)
- [src/db/initMongoConnection.js](code/src/db/initMongoConnection.js)
- [src/db/models/director.js](code/src/db/models/director.js)
- [src/db/models/movie.js](code/src/db/models/movie.js)
- [src/index.js](code/src/index.js)
- [src/logging/logger.js](code/src/logging/logger.js)
- [src/middlewares/errorHandler.js](code/src/middlewares/errorHandler.js)
- [src/middlewares/rateLimiter.js](code/src/middlewares/rateLimiter.js)
- [src/middlewares/requestLogger.js](code/src/middlewares/requestLogger.js)
- [src/middlewares/validateBody.js](code/src/middlewares/validateBody.js)
- [src/routers/movies.js](code/src/routers/movies.js)
- [src/scripts/corsDemo.js](code/src/scripts/corsDemo.js)
- [src/scripts/createMovie.js](code/src/scripts/createMovie.js)
- [src/scripts/linkMovieDirector.js](code/src/scripts/linkMovieDirector.js)
- [src/server.js](code/src/server.js)
- [src/services/movies.js](code/src/services/movies.js)
- [src/utils/buildMovieFilter.js](code/src/utils/buildMovieFilter.js)
- [src/utils/calculatePaginationData.js](code/src/utils/calculatePaginationData.js)
- [src/utils/parsePaginationParams.js](code/src/utils/parsePaginationParams.js)
- [src/validation/movieSchemas.js](code/src/validation/movieSchemas.js)
- [src/versionErrorDemo.js](code/src/versionErrorDemo.js)

## Bölüm örnekleri

[Kod, komut ve çıktı örnekleri](kod_ornekleri.md) dosyasında kitapta okuduğunuz başlığı bulun. Ara adımları ve örnek çıktıları ilgili açıklamayla birlikte inceleyin.

---

[← 66. bölüm](../../07_Professional_API/66_Logging_ile_Sunucuda_Gerceklesen_Islemler_ve_Hatalar_Nasil_Izlenir/README.md) · [Kitapla birlikte kullanım](../../README.md) · [68. bölüm →](../68_Swagger_ve_OpenAPI_ile_API_Dokumantasyonu_Nasil_Hazirlanir/README.md)
