# 31. Bölüm — Mongoose ile Belge Oluşturmak ve İlk Filmi Kaydetmek

İlk film kaydını oluşturma denemesini kitaptaki adımlarla uygulayın. Yazdığınız betiği aşağıdaki `src/scripts/createMovie.js` dosyasıyla karşılaştırın.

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

## İlk film kaydını oluşturma

Sunucu çalışıyorsa ikinci bir terminali aynı `code/` klasöründe açın. `node src/scripts/createMovie.js` komutunu çalıştırın. Terminale yazılan belgeyi ve veritabanına eklenen kaydı kitaptaki örnekle karşılaştırın.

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

[← 30. bölüm](../30_Mongoose_ta_Schema_ve_Model_Neden_Var/README.md) · [Kitapla birlikte kullanım](../../README.md) · [32. bölüm →](../32_POST_movies_Request_ini_MongoDB_ye_Nasil_Kaydederiz/README.md)
