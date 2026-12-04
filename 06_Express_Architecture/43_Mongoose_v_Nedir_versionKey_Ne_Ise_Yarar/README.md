# 43. Bölüm — Mongoose __v Nedir? versionKey Ne İşe Yarar?

Kitaptaki `__v` ve sürüm kontrolü denemesini aşağıdaki betikle karşılaştırın. Denemeyi uygularken kayıtların hangi sırayla okunduğunu ve kaydedildiğini takip edin.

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

## Sürüm kontrolü denemesi

Sunucu çalışıyorsa ikinci bir terminali aynı `code/` klasöründe açın. `node src/versionErrorDemo.js` komutunu çalıştırın. Aynı belgenin iki kopyasını güncelleyen denemeyi ve oluşan `VersionError` hatasını kitaptaki açıklamayla birlikte inceleyin.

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
- [src/versionErrorDemo.js](code/src/versionErrorDemo.js)

## Bölüm örnekleri

[Kod, komut ve çıktı örnekleri](kod_ornekleri.md) dosyasında kitapta okuduğunuz başlığı bulun. Ara adımları ve örnek çıktıları ilgili açıklamayla birlikte inceleyin.

---

[← 42. bölüm](../42_Mongoose_timestamps_Nedir_createdAt_ve_updatedAt_Alanlari_Nasil_Otomatik_Eklenir/README.md) · [Kitapla birlikte kullanım](../../README.md) · [44. bölüm →](../44_Mongoose_unique_Nedir_Ayni_Verinin_Tekrar_Kaydedilmesini_Nasil_Engelleriz/README.md)
