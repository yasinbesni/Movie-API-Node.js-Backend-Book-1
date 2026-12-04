# Node.js ile Backend Geliştirme: Temelden Gerçek Bir API'ye

## 1. Kitap — Movie API kodları

Kitabın Örnek Kodları (GitHub): [https://github.com/yasinbesni/Movie-API-Node.js-Backend-Book-1](https://github.com/yasinbesni/Movie-API-Node.js-Backend-Book-1)

## Kitapla birlikte nasıl kullanılır?

1. Kitapta bulunduğunuz bölümün numarasıyla başlayan klasörü açın. Bölümün `README.md` dosyasındaki çalıştırma ve karşılaştırma adımlarını izleyin.
2. Kitaptaki adımları kendi çalışma projenizde uygulayın. Bir kodu veya komutu kontrol etmek istediğinizde bölümün `kod_ornekleri.md` dosyasında ilgili başlığı bulun. Ara adımları ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin.
3. 9. bölümden itibaren, ilgili bölümün `code/` klasörünü ayrı bir proje olarak açabilirsiniz. Bu klasörde bölüm sonunda ulaşılan uygulamanın dosyaları birlikte bulunur. Kendi kodunuzu aynı konumdaki dosyalarla karşılaştırın; örneğin `src/server.js` için o bölümün `code/src/server.js` dosyasını açın.
4. Tamamlanmış Movie API’yi incelemek için [70. bölümün code/ klasörünü](08_Test_Documentation_Deployment/70_Final_Proje_Movie_API_yi_Bastan_Sona_Nasil_Tamamlariz/code/) açın ve [kurulum adımlarını](08_Test_Documentation_Deployment/70_Final_Proje_Movie_API_yi_Bastan_Sona_Nasil_Tamamlariz/code/README.md) izleyin.

## Bir bölümün kodunu çalıştırma

Node.js 24 kullanın. Çalıştıracağınız bölümün `code/` klasörünü editörde açın ve terminal komutlarını bu klasörde yürütün. Bölüm dosyalarını kendi projenize kopyalamadan da buradan çalıştırabilirsiniz.

9. bölümde `node index.js` komutunu kullanın. 10. bölümden itibaren önce `npm ci` ile bağımlılıkları kurun, ardından bölümün `README.md` dosyasında gösterilen başlatma komutunu çalıştırın. Kitabı izleyerek kendi projenizi geliştirirken paketleri kitaptaki kurulum komutlarıyla ekleyin.

Farklı bir bölümün sunucusuna geçerken açık sunucuyu `Ctrl+C` ile durdurun; sonra yeni bölümün `code/` klasöründen başlatın.

## Veritabanı ve ortam ayarları

29. bölümden itibaren her bölümün `code/` klasöründe `example.env` bulunur. Çalıştıracağınız bölümde bu dosyayı aynı klasöre `.env` adıyla kopyalayın ve `MONGODB_URL` değerini kendi deneme veritabanınızın bağlantı URI’siyle doldurun. O bölümde kullanılan diğer ayarları da aynı şablondan takip edin.

GitHub’da `example.env` dosyasını paylaşın; kendi bağlantı bilgilerinizi `.env` içinde tutun. Kendi çalışma projenizde ilerlerken yeni ayarları mevcut `.env` dosyanıza ekleyerek bağlantı bilgilerinizi koruyun.

## Bölüm klasörleri

| Bölümler | İçerik |
|---|---|
| 01–07 | [İstemci, sunucu ve HTTP temelleri](01_Web_Foundations/) |
| 08–11 | [Node.js, npm ve modüller](02_NodeJS/) |
| 12–19 | [Express ile ilk uygulama](03_Express/) |
| 20–29 | [MongoDB ve veritabanı bağlantısı](04_MongoDB/) |
| 30–36 | [Mongoose ile film kayıtlarını yönetme](05_Mongoose/) |
| 37–58 | [Proje yapısı, hata yönetimi ve Mongoose sorguları](06_Express_Architecture/) |
| 59–66 | [Doğrulama, yapılandırma, güvenlik ve loglama](07_Professional_API/) |
| 67–70 | [Test, dokümantasyon, yayımlama ve final proje](08_Test_Documentation_Deployment/) |

## Tamamlanmış projeyi çalıştırma

[70. bölümün kurulum adımlarını](08_Test_Documentation_Deployment/70_Final_Proje_Movie_API_yi_Bastan_Sona_Nasil_Tamamlariz/code/README.md) izleyerek bağımlılıkları kurun, kendi veritabanınıza bağlanın ve API’yi başlatın. Ardından 67. bölümün Postman Collection dosyasını içe aktararak istekleri sırayla çalıştırın.

Terminalde klasör bulma, klasör değiştirme veya komut kullanma konusunda yardıma ihtiyaç duyarsanız [Terminal Komutları Rehberi](TERMINAL_KOMUTLARI.md)’ne başvurabilirsiniz.
