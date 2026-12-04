# 54. Bölüm — Mongoose Query Helpers ve Middleware ile Tekrarlanan Sorgu İşlemleri Nasıl Düzenlenir?

Query helper ve Mongoose middleware örneklerini uygulayın. Model tanımlarınızın ve Controller sorgularınızın birlikte nasıl çalıştığını aşağıdaki dosyalardan kontrol edin.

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

[← 53. bölüm](../53_Dogrudan_Update_Sorgulari_ve_MongoDB_Update_Operatorleri_Nasil_Kullanilir/README.md) · [Kitapla birlikte kullanım](../../README.md) · [55. bölüm →](../55_MongoDB_de_Veriler_Gomulmeli_mi_Referansla_mi_Saklanmali/README.md)
