# 34. Bölüm — GET /movies/:movieId ile Tek Bir Filmi Nasıl Getiririz?

URL'den alınan `movieId` değerinin kontrolünü ve `_id` ile sorgulamayı kendi uygulamanızda tamamlayın. Geçerli bir kayıt, bulunamayan kayıt ve geçersiz `_id` biçimi için kitaptaki denemeleri uygulayın.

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
- [index.js](code/index.js)
- [movieData.js](code/movieData.js)
- [movieUtils.js](code/movieUtils.js)
- [package-lock.json](code/package-lock.json)
- [package.json](code/package.json)
- [src/db/initMongoConnection.js](code/src/db/initMongoConnection.js)
- [src/db/models/movie.js](code/src/db/models/movie.js)
- [src/scripts/createMovie.js](code/src/scripts/createMovie.js)

## Bölüm örnekleri

[Kod, komut ve çıktı örnekleri](kod_ornekleri.md) dosyasında kitapta okuduğunuz başlığı bulun. Ara adımları ve örnek çıktıları ilgili açıklamayla birlikte inceleyin.

---

[← 33. bölüm](../33_GET_movies_ile_MongoDB_deki_Filmleri_Nasil_Getiririz/README.md) · [Kitapla birlikte kullanım](../../README.md) · [35. bölüm →](../35_PATCH_movies_movieId_ile_Bir_Filmi_Nasil_Guncelleriz/README.md)
