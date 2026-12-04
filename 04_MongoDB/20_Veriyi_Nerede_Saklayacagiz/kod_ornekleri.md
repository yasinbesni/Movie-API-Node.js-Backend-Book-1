# Bölüm 20 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Request Bittiğinde Veriye Ne Oluyor?

```text
Request
↓
Middleware
↓
Route
↓
Response
```

## Örnek 2 — Request Bittiğinde Veriye Ne Oluyor?

```js
req.body
```

## Örnek 3 — Request Bittiğinde Veriye Ne Oluyor?

```json
{
  "title": "Interstellar",
  "releaseYear": 2014
}
```

## Örnek 4 — Request Bittiğinde Veriye Ne Oluyor?

```text
POST /movies
↓
Film bilgisi geldi.
↓
Backend veriyi aldı.
↓
Response gönderildi.
↓
?
```

## Örnek 5 — Request Bittiğinde Veriye Ne Oluyor?

```text
kullanıcılar,

filmler,

siparişler,

ürünler,

yorumlar
```

## Örnek 6 — Request Bittiğinde Veriye Ne Oluyor?

```text
Veriyi saklamak
```

## Örnek 7 — Veriyi Bir Değişkende Tutsak Olmaz mı?

```js
const movies = [];
```

## Örnek 8 — Veriyi Bir Değişkende Tutsak Olmaz mı?

```js
import express from "express";

const app = express();
const movies = [];

app.use(express.json());

app.post("/movies", (req, res) => {
  movies.push(req.body);
  res.json({
    message: "Film çalışma belleğine eklendi.",
    data: req.body,
  });
});

app.get("/movies", (req, res) => {
  res.json(movies);
});

app.listen(3001, () => {
  console.log("Bellek deneyi 3001 portunda çalışıyor.");
});
```

## Örnek 9 — Veriyi Bir Değişkende Tutsak Olmaz mı?

```bash
node memory-demo.js
```

## Örnek 10 — Veriyi Bir Değişkende Tutsak Olmaz mı?

```json
{
  "title": "Arrival",
  "releaseYear": 2016
}
```

## Örnek 11 — Veriyi Bir Değişkende Tutsak Olmaz mı?

```json
[
  {
    "title": "Arrival",
    "releaseYear": 2016
  }
]
```

## Örnek 12 — Veriyi Bir Değişkende Tutsak Olmaz mı?

```js
const movies = [];
```

## Örnek 13 — Veriyi Bir Değişkende Tutsak Olmaz mı?

```text
Uygulama çalışıyor.
↓
Veriler bellekte tutuluyor.
↓
Uygulama kapanıyor.
↓
Bellekteki geçici durum kayboluyor.
↓
Uygulama yeniden başlıyor.
↓
movies = []
```

## Örnek 14 — Veriyi Bir Değişkende Tutsak Olmaz mı?

```text
Değişken
↓
Program çalışırken veri tutabilir.

Program sona ererse ↓ Yalnızca bellekte tutulan bu veri kaybolur.
```

## Örnek 15 — Veriyi Bir Değişkende Tutsak Olmaz mı?

```text
Uygulama kapanabilir.

Sunucu yeniden başlayabilir.

Kod güncellenebilir.

Ama önemli veriler
var olmaya devam etmelidir.
```

## Örnek 16 — Veriyi Bir Dosyaya Yazsak?

```text
movies.json
```

## Örnek 17 — Veriyi Bir Dosyaya Yazsak?

```json
[
  {
    "title": "Interstellar",
    "releaseYear": 2014
  },
  {
    "title": "Inception",
    "releaseYear": 2010
  }
]
```

## Örnek 18 — Veriyi Bir Dosyaya Yazsak?

```text
Uygulama
↓
Dosyaya veri yazar.
↓
Uygulama kapanır.
↓
Dosya kalır.
```

## Örnek 19 — Veriyi Bir Dosyaya Yazsak?

```text
Veriyi saklamak
↓
Tek sorun bu değil.

Veriyi bulmak
↓
Güncellemek
↓
Silmek
↓
Düzenlemek
↓
Birden fazla işlemi yönetmek
```

## Örnek 20 — Veritabanı Nedir?

```text
Uygulamanın verileri
↓
Düzenli bir yerde saklanır.
↓
Gerektiğinde bulunur.
↓
Okunur.
↓
Güncellenir.
↓
Silinebilir.
```

## Örnek 21 — Veritabanı Nedir?

```text
Filmler

Kullanıcılar

Favoriler

Yorumlar

İzleme listeleri
```

## Örnek 22 — Veritabanı Nedir?

```text
İstemci
↓
Request
↓
Express uygulaması
↓
Veritabanı
↓
Express uygulaması
↓
Response
↓
İstemci
```

## Örnek 23 — Veritabanı Nedir?

```text
Request
↓
Backend
↓
Response
```

## Örnek 24 — Veritabanı Nedir?

```text
Request
↓
Backend
↓
Veritabanı
↓
Backend
↓
Response
```

## Örnek 25 — Veritabanı Neden Gerekli?

```text
Yeni film ekle.

Bütün filmleri getir.

Belirli bir filmi bul.

Filmin puanını değiştir.

Filmi sil.
```

## Örnek 26 — Veritabanı Neden Gerekli?

```text
GET /movies
```

## Örnek 27 — Veritabanı Neden Gerekli?

```text
GET /movies
↓
Express Route
↓
Veritabanına sor
↓
Filmleri getir
↓
Response
```

## Örnek 28 — Veritabanı Neden Gerekli?

```text
POST /movies
```

## Örnek 29 — Veritabanı Neden Gerekli?

```text
POST /movies
↓
req.body
↓
Film bilgileri
↓
Veritabanına kaydet
↓
Daha sonra tekrar kullanılabilir.
```

## Örnek 30 — Kalıcı Veri Ne Demek?

```text
kalıcı veri
```

## Örnek 31 — Kalıcı Veri Ne Demek?

```text
Sunucu çalışıyor.
↓
Film kaydedildi.
↓
Sunucu kapandı.
↓
Sunucu yeniden açıldı.
↓
Film hâlâ bulunabiliyor.
```

## Örnek 32 — Kalıcı Veri Ne Demek?

```text
Geçici durum
↓
Uygulamanın çalışma süresine bağlı olabilir.

Kalıcı veri
↓
Uygulama yeniden başlasa da
saklanması beklenen veridir.
```

## Örnek 33 — Backend ve Veritabanının Görevleri

```text
Backend
↓
Request'i karşılar
iş kurallarını çalıştırır
veritabanıyla konuşur
Response üretir

Veritabanı
↓
veriyi saklar
sorgular
günceller
siler
```

## Örnek 34 — Veritabanında Her Şeyi Saklar mıyız?

```text
geçici olabilir,

hesaplanarak üretilebilir,

önbellekte tutulabilir,

dosya sisteminde saklanabilir,

veya başka bir servisten alınabilir.
```

## Örnek 35 — Veritabanında Her Şeyi Saklar mıyız?

```text
"Server 3000 portunda çalışıyor."
```

## Örnek 36 — Veritabanları Veriyi Aynı Şekilde mi Saklar?

```text
Veritabanı
```

## Örnek 37 — Veritabanları Veriyi Aynı Şekilde mi Saklar?

```text
Request bittiğinde de
veriye ulaşabilmeliyiz.
↓
Bunun için kalıcı bir veri kaynağına
ihtiyacımız var.
↓
Veritabanı
```

## Örnek 38 — Bölüm Özeti

```js
req.body
```

## Örnek 39 — Bölüm Özeti

```text
arama,

güncelleme,

silme,

düzenleme,

çok sayıda veriyle çalışma
```

## Örnek 40 — Bölüm Özeti

```text
Veritabanı
```

## Örnek 41 — Bölüm Özeti

```text
İstemci
↓
Request
↓
Express
↓
Veritabanı
↓
Express
↓
Response
↓
İstemci
```

## Örnek 42 — Bölüm Özeti

```text
Express
↓
Request ve Response akışını yönetir.

Veritabanı
↓
Uygulamanın verilerini yönetir.
```
