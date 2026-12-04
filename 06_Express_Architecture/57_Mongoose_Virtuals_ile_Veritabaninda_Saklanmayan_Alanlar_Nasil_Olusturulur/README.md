# 57. Bölüm — Mongoose Virtuals ile Veritabanında Saklanmayan Alanlar Nasıl Oluşturulur?

Virtual alan tanımınızı aşağıdaki Director Model dosyasıyla karşılaştırın. Kitaptaki sorgu ve çıktı örnekleri üzerinden alanın nasıl elde edildiğini takip edin.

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
- [src/db/models/director.js](code/src/db/models/director.js)
- [src/db/models/movie.js](code/src/db/models/movie.js)
- [src/index.js](code/src/index.js)
- [src/middlewares/errorHandler.js](code/src/middlewares/errorHandler.js)
- [src/middlewares/requestLogger.js](code/src/middlewares/requestLogger.js)
- [src/routers/movies.js](code/src/routers/movies.js)
- [src/scripts/createMovie.js](code/src/scripts/createMovie.js)
- [src/scripts/linkMovieDirector.js](code/src/scripts/linkMovieDirector.js)
- [src/server.js](code/src/server.js)
- [src/utils/buildMovieFilter.js](code/src/utils/buildMovieFilter.js)
- [src/utils/calculatePaginationData.js](code/src/utils/calculatePaginationData.js)
- [src/utils/parsePaginationParams.js](code/src/utils/parsePaginationParams.js)
- [src/versionErrorDemo.js](code/src/versionErrorDemo.js)

## Bölüm örnekleri

[Kod, komut ve çıktı örnekleri](kod_ornekleri.md) dosyasında kitapta okuduğunuz başlığı bulun. Ara adımları ve örnek çıktıları ilgili açıklamayla birlikte inceleyin.

---

[← 56. bölüm](../56_Mongoose_populate_ile_Iliskili_Veriler_Nasil_Getirilir/README.md) · [Kitapla birlikte kullanım](../../README.md) · [58. bölüm →](../58_Mongoose_Instance_ve_Static_Methods_ile_Document_ve_Model_Metotlari_Nasil_Tanimlanir/README.md)
