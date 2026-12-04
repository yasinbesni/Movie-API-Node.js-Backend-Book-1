# 14. Bölüm — Express Uygulamasının Temeli

Sunucuyu önce kitaptaki normal başlatma adımıyla, ardından nodemon kullanarak çalıştırın. Kendi `index.js` dosyanızı ve `package.json` içindeki başlatma komutlarını aşağıdaki dosyalarla karşılaştırın.

## Çalıştırma

[code/ klasörünü](code/) editörde açın ve terminali bu klasörde çalıştırın.

Önce paketleri kilit dosyasındaki sürümlerle kurun:

```bash
npm ci
```

Ardından uygulamayı başlatın:

```bash
npm start
```

Tarayıcıda `http://localhost:3000` URL’sini açın. Normal başlatmayı denedikten sonra `Ctrl+C` ile uygulamayı durdurup `npm run dev` komutunu çalıştırın. Böylece dosyayı kaydettiğinizde nodemon uygulamayı yeniden başlatır.

## Proje dosyaları

Kendi projenizle karşılaştırırken dosyaları aynı yollar üzerinden açın:

- [.gitignore](code/.gitignore)
- [createMessage.js](code/createMessage.js)
- [index.js](code/index.js)
- [movieData.js](code/movieData.js)
- [movieUtils.js](code/movieUtils.js)
- [package-lock.json](code/package-lock.json)
- [package.json](code/package.json)

## Bölüm örnekleri

[Kod, komut ve çıktı örnekleri](kod_ornekleri.md) dosyasında kitapta okuduğunuz başlığı bulun. Ara adımları ve örnek çıktıları ilgili açıklamayla birlikte inceleyin.

---

[← 13. bölüm](../13_Express_i_Projemize_Eklemek/README.md) · [Kitapla birlikte kullanım](../../README.md) · [15. bölüm →](../15_Route_ile_Yeni_Yollar_Acmak/README.md)
