# 32. Bölüm — POST /movies Request'ini MongoDB'ye Nasıl Kaydederiz?

Film oluşturma Route'unu kendi uygulamanıza ekleyin. Postman ile gönderdiğiniz JSON verisinin kaydedilmesini ve dönen yanıtı kitaptaki örnekle kontrol edin.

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

[← 31. bölüm](../31_Mongoose_Document_Nedir_ve_Ilk_Filmimizi_Nasil_Kaydederiz/README.md) · [Kitapla birlikte kullanım](../../README.md) · [33. bölüm →](../33_GET_movies_ile_MongoDB_deki_Filmleri_Nasil_Getiririz/README.md)
