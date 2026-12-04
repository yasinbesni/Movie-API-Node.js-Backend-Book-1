# Bölüm 13 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Yeni Bir Proje mi Oluşturacağız?

```text
movie-api
```

## Örnek 2 — Yeni Bir Proje mi Oluşturacağız?

```bash
npm init -y
```

## Örnek 3 — Yeni Bir Proje mi Oluşturacağız?

```json
"start": "node index.js"
```

## Örnek 4 — Yeni Bir Proje mi Oluşturacağız?

```json
"type": "module"
```

## Örnek 5 — Yeni Bir Proje mi Oluşturacağız?

```text
Node.js projemiz
↓
Express eklenir.
↓
API'nin istek ve yanıt akışını geliştirmeye başlarız.
```

## Örnek 6 — Şu Anda Projemizde Neler Var?

```text
movie-api/
├── index.js
├── movieData.js
├── movieUtils.js
├── createMessage.js
└── package.json
```

## Örnek 7 — Şu Anda Projemizde Neler Var?

```text
movie-api
↓
Express paketini ekle
```

## Örnek 8 — Şu Anda Projemizde Neler Var?

```json
{
  "name": "movie-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js"
  }
}
```

## Örnek 9 — Şu Anda Projemizde Neler Var?

```bash
npm init -y
```

## Örnek 10 — Şu Anda Projemizde Neler Var?

```text
npm init -y
↓
Daha önce yaptık.

package.json
↓
Zaten var.

"type": "module"
↓
Zaten ekledik.

"start": "node index.js"
↓
Zaten hazır.
```

## Örnek 11 — Şu Anda Projemizde Neler Var?

```text
Express
```

## Örnek 12 — Express'i Kuralım

```bash
npm install express
```

## Örnek 13 — Express'i Kuralım

```bash
npm install paket-adi
```

## Örnek 14 — Express'i Kuralım

```text
paket-adi
↓
express
```

## Örnek 15 — Express'i Kuralım

```bash
npm install express
```

## Örnek 16 — Kurulumdan Sonra Ne Değişti?

```text
node_modules/
```

## Örnek 17 — Kurulumdan Sonra Ne Değişti?

```text
package-lock.json
```

## Örnek 18 — Kurulumdan Sonra Ne Değişti?

```text
dependencies
```

## Örnek 19 — Kurulumdan Sonra Ne Değişti?

```json
{
  "name": "movie-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js"
  },
  "dependencies": {
    "express": "..."
  }
}
```

## Örnek 20 — Kurulumdan Sonra Ne Değişti?

```text
...
```

## Örnek 21 — Kurulumdan Sonra Ne Değişti?

```text
dependencies
↓
express
```

## Örnek 22 — Daha Önce Öğrendiklerimiz Şimdi Gerçekleşti

```text
package.json

node_modules/

package-lock.json
```

## Örnek 23 — Daha Önce Öğrendiklerimiz Şimdi Gerçekleşti

```bash
npm install express
```

## Örnek 24 — Daha Önce Öğrendiklerimiz Şimdi Gerçekleşti

```text
npm install express
↓
Express indirilir.
↓
node_modules oluşur.
↓
package.json güncellenir.
↓
package-lock.json oluşturulur veya güncellenir.
```

## Örnek 25 — Projemizin Güncel Yapısı

```text
movie-api/
├── node_modules/
├── index.js
├── movieData.js
├── movieUtils.js
├── createMessage.js
├── package.json
└── package-lock.json
```

## Örnek 26 — Projemizin Güncel Yapısı

```text
movie-api
```

## Örnek 27 — Projemizin Güncel Yapısı

```text
Express kuruldu.
↓
Paket projede hazır.
↓
Henüz Express uygulaması oluşturulmadı.
```

## Örnek 28 — Bölüm Özeti

```text
movie-api
```

## Örnek 29 — Bölüm Özeti

```json
"type": "module"
```

## Örnek 30 — Bölüm Özeti

```bash
npm install express
```

## Örnek 31 — Bölüm Özeti

```text
dependencies
node_modules/
package-lock.json
```

## Örnek 32 — Sonraki Adım

```js
import express from "express";
```

## Örnek 33 — Sonraki Adım

```js
const app = express();
```
