# 28. Bölüm — MongoDB Atlas'ta İlk Veritabanı Ortamımızı Nasıl Oluşturacağız?

Atlas ortamınızı kitaptaki adımlarla oluşturun. Veritabanı kullanıcısını ve bağlantıya izin verilen IP ayarını tamamladıktan sonra 29. bölümde kendi bağlantı URI'nizi uygulamaya ekleyin.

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

[← 27. bölüm](../27_MongoDB_yi_Nerede_Calistiracagiz/README.md) · [Kitapla birlikte kullanım](../../README.md) · [29. bölüm →](../29_Backend_imizi_MongoDB_Atlas_a_Nasil_Baglayacagiz/README.md)
