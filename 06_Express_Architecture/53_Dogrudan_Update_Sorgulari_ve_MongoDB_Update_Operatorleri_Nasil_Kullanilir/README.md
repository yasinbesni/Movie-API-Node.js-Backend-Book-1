# 53. Bölüm — Doğrudan Update Sorguları ve MongoDB Update Operatörleri Nasıl Kullanılır?

Güncelleme operatörlerini kitaptaki denemelerle inceleyin. Kendi PATCH Controller'ınızı aşağıdaki `src/controllers/movies.js` dosyasıyla karşılaştırın.

`$ne` ile aynı değerin yeniden güncellenmesini önleyen denemeyi örnek dosyasındaki ilgili başlıktan takip edebilirsiniz. Bu bölümün Controller dosyasında PATCH işlemi `findByIdAndUpdate()` ile yürütülür.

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
- [src/constants/pagination.js](code/src/constants/pagination.js)
- [src/controllers/movies.js](code/src/controllers/movies.js)
- [src/db/initMongoConnection.js](code/src/db/initMongoConnection.js)
- [src/db/models/movie.js](code/src/db/models/movie.js)
- [src/index.js](code/src/index.js)
- [src/middlewares/errorHandler.js](code/src/middlewares/errorHandler.js)
- [src/middlewares/requestLogger.js](code/src/middlewares/requestLogger.js)
- [src/routers/movies.js](code/src/routers/movies.js)
- [src/scripts/createMovie.js](code/src/scripts/createMovie.js)
- [src/server.js](code/src/server.js)
- [src/utils/buildMovieFilter.js](code/src/utils/buildMovieFilter.js)
- [src/utils/calculatePaginationData.js](code/src/utils/calculatePaginationData.js)
- [src/utils/parsePaginationParams.js](code/src/utils/parsePaginationParams.js)
- [src/versionErrorDemo.js](code/src/versionErrorDemo.js)

## Bölüm örnekleri

[Kod, komut ve çıktı örnekleri](kod_ornekleri.md) dosyasında kitapta okuduğunuz başlığı bulun. Ara adımları ve örnek çıktıları ilgili açıklamayla birlikte inceleyin.

---

[← 52. bölüm](../52_Projection_select_ve_lean_ile_Sorgu_Sonuclarini_Nasil_Sadelestiririz/README.md) · [Kitapla birlikte kullanım](../../README.md) · [54. bölüm →](../54_Mongoose_Query_Helpers_ve_Middleware_ile_Tekrarlanan_Sorgu_Islemleri_Nasil_Duzenlenir/README.md)
