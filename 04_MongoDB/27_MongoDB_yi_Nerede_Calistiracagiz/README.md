# 27. Bölüm — MongoDB'yi Nerede Çalıştıracağız?

Yerel MongoDB ve Atlas seçeneklerini kitaptaki bağlantı anlatımıyla takip edin. Seçtiğiniz veritabanı ortamını, uygulamadan bağlantı kuracağımız 29. bölümde kullanacaksınız.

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

Bu aşamadaki sunucuda 19. bölümün Route ve middleware örneklerini çalıştırabilirsiniz. MongoDB bağlantısını 29. bölümde ekleyeceksiniz.

## Proje dosyaları

Kendi projenizle karşılaştırırken dosyaları aynı yollar üzerinden açın:

- [.gitignore](code/.gitignore)
- [createMessage.js](code/createMessage.js)
- [index.js](code/index.js)
- [movieData.js](code/movieData.js)
- [movieUtils.js](code/movieUtils.js)
- [package-lock.json](code/package-lock.json)
- [package.json](code/package.json)

---

[← 26. bölüm](../26_ObjectId_Nedir_ve_Neden_Boyle_Gorunur/README.md) · [Kitapla birlikte kullanım](../../README.md) · [28. bölüm →](../28_MongoDB_Atlas_ta_Ilk_Veritabani_Ortamimizi_Nasil_Olusturacagiz/README.md)
