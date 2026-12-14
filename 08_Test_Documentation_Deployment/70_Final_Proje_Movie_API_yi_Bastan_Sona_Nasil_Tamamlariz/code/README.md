# Movie API — 1. Kitap Final Projesi

## Kurulum

Node.js 24 kullanın. `node -v` komutuyla sürümü kontrol edin. Komutları bu `README.md` dosyasının bulunduğu, `package.json` ve `src/` klasörünü içeren `code/` klasöründe çalıştırın.

### 1. Paketleri kurun

```bash
npm ci
```

Bu komut, projenin bağımlılıklarını `package-lock.json` içindeki sürümlere göre kurar.

### 2. Ortam ayarlarını hazırlayın

İlk kurulumda [example.env](example.env) dosyasını aynı klasöre `.env` adıyla kopyalayın. Kullandığınız terminale uygun komutu seçin:

| Terminal | Kopyalama komutu |
|---|---|
| Bash / Zsh | `cp example.env .env` |
| PowerShell | `Copy-Item example.env .env` |
| Windows Komut İstemi | `copy example.env .env` |

Daha önce bir `.env` dosyası hazırladıysanız kendi değerlerinizi koruyarak eksik ayarları tamamlayın.

`.env` içindeki `MONGODB_URL` değerini kendi deneme veritabanınızın bağlantı URI'siyle doldurun. Atlas kullanıyorsanız kitapta oluşturduğunuz veritabanı kullanıcısının bilgilerini ve bağlantı URI'sini kullanın. Şablondaki `mongodb://127.0.0.1:27017/movieApp` değeri, kendi bilgisayarınızda çalışan MongoDB sunucusuna bağlanır; bu seçenekte MongoDB sunucunuzun açık olması gerekir.

### 3. Uygulamayı başlatın

```bash
npm start
```

Geliştirme sırasında kod dosyalarını kaydettiğinizde uygulamanın nodemon ile yeniden başlaması için `npm run dev` kullanın. `.env` ayarını değiştirdikten sonra terminalde `Ctrl+C` ile uygulamayı durdurup yeniden başlatın.

### 4. İlk isteği gönderin

`.env` dosyasında `PORT=3000` kullanıyorsanız tarayıcıda [http://localhost:3000/health](http://localhost:3000/health) URL'sini açın. Sunucu çalışıyorsa `{"status":"ok"}` yanıtını görürsünüz. Bu uç nokta HTTP sunucusunun yanıtını kontrol eder; film işlemlerini denemek için `/movies` isteklerini kullanın.

[http://localhost:3000/docs](http://localhost:3000/docs) URL'sinde API dokümantasyonunu açabilir veya [67. bölümün Postman kullanım adımlarını](../../67_Postman_Collection_Environment_ve_Tests_ile_API_Nasil_Kontrol_Edilir/postman/README.md) izleyebilirsiniz. Farklı bir `PORT` belirlediyseniz URL'lerdeki portu da değiştirin.

## Ortam değişkenleri

| Değişken | Kullanımı |
|---|---|
| `MONGODB_URL` | Deneme veritabanınızın bağlantı URI'si. |
| `PORT` | API'nin dinleyeceği port; örnekte `3000`. |
| `CORS_ORIGIN` | API'ye tarayıcıdan istek gönderen sayfanın origin değeri; kitaptaki denemede `http://localhost:5173`. |
| `RATE_LIMIT_WINDOW_MS` | İstek sayım aralığı, milisaniye cinsinden; `60000` değeri bir dakikadır. |
| `RATE_LIMIT_LIMIT` | Sayım aralığında aynı istemci için izin verilen istek sayısı; örnekte `100`. |
| `LOG_LEVEL` | Terminale yazılacak logların seviyesi; örnekte `info`. |
| `NODE_ENV` | Yerel geliştirmede `development`, yayımlamada `production`. |
| `TRUST_PROXY_HOPS` | Uygulamanın önündeki güvenilen proxy sayısı; doğrudan yerel erişimde `0`. |

Yayımlama ayarlarını, özellikle `TRUST_PROXY_HOPS` değerini belirlerken kitabın 69. bölümündeki platform açıklamalarını izleyin. Kendi bağlantı bilgilerinizi içeren `.env` dosyasını GitHub'a eklemeyin.

## API istekleri

| Yöntem ve yol | İşlem |
|---|---|
| `GET /movies` | Filmleri filtreleme, arama ve sayfalama ile listeleme. |
| `GET /movies/:movieId` | `_id` değeri verilen filmi getirme. |
| `POST /movies` | Film oluşturma. |
| `PATCH /movies/:movieId` | Film güncelleme. |
| `DELETE /movies/:movieId` | Film silme. |
| `GET /health` | Sunucunun HTTP yanıtını kontrol etme. |
| `GET /docs` | Swagger UI ile API dokümantasyonunu açma. |

`:movieId` yerine işlem yapacağınız filmin `_id` değerini yazın. Listeleme isteğinde `page`, `limit`, `year`, `minVoteAverage` ve `q` parametrelerini kullanabilirsiniz. Query parametreleri ve Request Body için örnekler `/docs` sayfasında ve kitabın ilgili bölümlerinde yer alır.

## Postman ile kontrol

1. [67. bölümün Postman klasöründeki](../../67_Postman_Collection_Environment_ve_Tests_ile_API_Nasil_Kontrol_Edilir/postman/README.md) Collection ve Environment dosyalarını içe aktarın.
2. `Local — Movie API (Kitap 67)` ortamını seçin. `baseUrl` değerini çalışan uygulamanızın URL'sine göre ayarlayın; varsayılan değer `http://localhost:3000` olur.
3. Collection Runner ile istekleri sırayla çalıştırın. Film oluşturulduktan sonra `_id` değeri `movieId` değişkenine kaydedilir ve sonraki isteklerde kullanılır.
4. Güncelleme sonrası GET isteğinde yeni değeri, silme sonrası GET isteğinde `404` yanıtını kontrol edin.

Bu istekler kayıt oluşturur, günceller ve siler. `.env` dosyasında bu işlemler için ayırdığınız deneme veritabanını kullanın.

Canlı ortamı kontrol ederken Postman'de `Production` ortamını oluşturun ve `baseUrl` değerine kendi yayımladığınız API'nin URL'sini yazın. Kitabın 69–70. bölümlerindeki adımları izleyerek aynı Collection'ı test kayıtlarıyla çalıştırın.

[70. bölümün karşılaştırma adımlarına dön](../README.md) · [Kitapla birlikte kullanım](../../../README.md)
