# Bölüm 10 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Her Şeyi Kendimiz mi Yazacağız?

```bash
node index.js
```

## Örnek 2 — Her Şeyi Kendimiz mi Yazacağız?

```text
web sunucusu oluşturmak,

verileri doğrulamak,

veritabanıyla çalışmak,

hataları yönetmek
```

## Örnek 3 — npm Nedir?

```text
Bir pakete ihtiyaç duyarız.
↓
npm ile projeye ekleriz.
↓
Paket projenin bir parçası olur.
↓
Kodumuzda kullanabiliriz.
```

## Örnek 4 — npm Bilgisayarımıza Nasıl Kurulur?

```bash
node -v
npm -v
```

## Örnek 5 — Bir Projeyi npm ile Nasıl Hazırlarız?

```text
movie-api
```

## Örnek 6 — Bir Projeyi npm ile Nasıl Hazırlarız?

```bash
npm init -y
```

## Örnek 7 — Bir Projeyi npm ile Nasıl Hazırlarız?

```text
package.json
```

## Örnek 8 — Bir Projeyi npm ile Nasıl Hazırlarız?

```text
movie-api/
└── package.json
```

## Örnek 9 — Bir Projeyi npm ile Nasıl Hazırlarız?

```text
movie-api/
├── index.js
└── package.json
```

## Örnek 10 — Bir Projeyi npm ile Nasıl Hazırlarız?

```js
console.log("Movie API projesi çalışıyor.");
```

## Örnek 11 — npm init -y Komutu Ne Yaptı?

```json
{
  "name": "movie-api",
  "version": "1.0.0",
  "main": "index.js",
  "type": "commonjs"
}
```

## Örnek 12 — scripts Alanı Ne İşe Yarar?

```json
{
  "scripts": {
    "start": "node index.js"
  }
}
```

## Örnek 13 — Bir Paket Nasıl Kurulur?

```bash
npm install paket-adi
```

## Örnek 14 — Bir Paket Nasıl Kurulur?

```text
ornek-paket
```

## Örnek 15 — Bir Paket Nasıl Kurulur?

```bash
npm install ornek-paket
```

## Örnek 16 — Bir Paket Nasıl Kurulur?

```text
package.json

node_modules/

package-lock.json
```

## Örnek 17 — dependencies Nedir?

```json
{
  "dependencies": {
    "ornek-paket": "..."
  }
}
```

## Örnek 18 — dependencies Nedir?

```text
dependencies
↓
Projenin çalışmak için kullandığı paketleri belirtir.
```

## Örnek 19 — node_modules Nedir?

```text
node_modules/
```

## Örnek 20 — node_modules Nedir?

```text
package.json
↓
Hangi paketlere ihtiyacımız olduğunu söyler.

node_modules
↓
Kurulan paketlerin gerçek dosyalarını içerir.
```

## Örnek 21 — package-lock.json Nedir?

```text
package-lock.json
```

## Örnek 22 — package-lock.json Nedir?

```text
package.json
↓
Projenin hangi paketlere ihtiyaç duyduğunu belirtir.

package-lock.json
↓
Kurulumda kullanılan paket sürümlerini ayrıntılı biçimde kaydeder.
```

## Örnek 23 — node_modules Klasörünü Neden Git Deposuna Göndermiyoruz?

```gitignore
node_modules/
```

## Örnek 24 — npm ci ile Temiz Kurulum Yapalım

```bash
npm ci
```

## Örnek 25 — npm ci ile Temiz Kurulum Yapalım

```text
package-lock.json → Kurulacak sürümleri gösterir.
npm ci            → Paketleri bu sürümlere göre temizden kurar.
node_modules/     → Kurulan paketlerin dosyalarını içerir.
```

## Örnek 26 — Bölüm Özeti

```bash
npm init -y
```

## Örnek 27 — Bölüm Özeti

```text
package.json
```

## Örnek 28 — Bölüm Özeti

```json
{
  "scripts": {
    "start": "node index.js"
  }
}
```

## Örnek 29 — Bölüm Özeti

```bash
npm install paket-adi
```

## Örnek 30 — Bölüm Özeti

```text
package.json
node_modules/
package-lock.json
```

## Örnek 31 — Sonraki Adım

```text
modül
export
import
```
