# Bölüm 11 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Bütün Kod Tek Dosyada mı Kalacak?

```text
index.js
```

## Örnek 2 — Bütün Kod Tek Dosyada mı Kalacak?

```text
Request'leri karşılayan kodlar,

veri işlemleri,

yardımcı fonksiyonlar,

veritabanı işlemleri,

uygulama ayarları
```

## Örnek 3 — Bütün Kod Tek Dosyada mı Kalacak?

```text
Tek büyük dosya
↓
Görevleri ayır.
↓
Daha küçük ve anlamlı dosyalar
```

## Örnek 4 — Modül Nedir?

```text
movieData.js
↓
Film verilerini tutar.

movieUtils.js
↓
Film verileri üzerinde çalışan fonksiyonları tutar.

index.js
↓
Programın başlangıç noktasıdır.
```

## Örnek 5 — Modül Nedir?

```text
export
↓
Bir değeri başka modüllerin kullanımına aç.

import
↓
Başka bir modülün dışa açtığı değeri kullan.
```

## Örnek 6 — ES Modules İçin Projemizi Hazırlayalım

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

## Örnek 7 — İlk Değeri Başka Bir Dosyaya Taşıyalım

```text
movie-api/
├── index.js
├── movieData.js
└── package.json
```

## Örnek 8 — İlk Değeri Başka Bir Dosyaya Taşıyalım

```js
export const movies = [
  "Interstellar",
  "Inception",
  "The Matrix",
];
```

## Örnek 9 — İlk Değeri Başka Bir Dosyaya Taşıyalım

```js
export
```

## Örnek 10 — İlk Değeri Başka Bir Dosyaya Taşıyalım

```text
movieData.js
↓
movies oluşturulur.
↓
export edilir.
```

## Örnek 11 — Başka Dosyadaki Değeri import Edelim

```js
import { movies } from "./movieData.js";

console.log(movies);
```

## Örnek 12 — Başka Dosyadaki Değeri import Edelim

```bash
npm start
```

## Örnek 13 — Başka Dosyadaki Değeri import Edelim

```bash
node index.js
```

## Örnek 14 — Başka Dosyadaki Değeri import Edelim

```text
movieData.js
↓
movies değerini export eder.
↓
index.js
↓
movies değerini import eder.
↓
Kod değeri kullanır.
```

## Örnek 15 — import Satırını Parçalara Ayıralım

```js
import { movies } from "./movieData.js";
```

## Örnek 16 — import Satırını Parçalara Ayıralım

```js
import
```

## Örnek 17 — import Satırını Parçalara Ayıralım

```js
{ movies }
```

## Örnek 18 — import Satırını Parçalara Ayıralım

```js
from
```

## Örnek 19 — import Satırını Parçalara Ayıralım

```js
"./movieData.js"
```

## Örnek 20 — Neden ./ Kullanıyoruz?

```js
"./movieData.js"
```

## Örnek 21 — Neden ./ Kullanıyoruz?

```text
movie-api/
├── index.js
└── movieData.js
```

## Örnek 22 — Neden ./ Kullanıyoruz?

```js
"./movieData.js"
```

## Örnek 23 — Neden ./ Kullanıyoruz?

```text
"./movieData.js"
↓
Projede bizim oluşturduğumuz yerel bir dosya
```

## Örnek 24 — Named Export Nedir?

```js
export const movies = [];
```

## Örnek 25 — Named Export Nedir?

```text
movies
```

## Örnek 26 — Named Export Nedir?

```js
import { movies } from "./movieData.js";
```

## Örnek 27 — Named Export Nedir?

```js
export const getMovieCount = (movies) => {
  return movies.length;
};

export const getFirstMovie = (movies) => {
  return movies[0];
};
```

## Örnek 28 — Named Export Nedir?

```js
import {
  getMovieCount,
  getFirstMovie,
} from "./movieUtils.js";
```

## Örnek 29 — Named Export Nedir?

```text
getMovieCount

ve

getFirstMovie
```

## Örnek 30 — Default Export Nedir?

```js
const createMessage = () => {
  return "Node.js modülleri çalışıyor.";
};

export default createMessage;
```

## Örnek 31 — Default Export Nedir?

```js
import createMessage from "./createMessage.js";
```

## Örnek 32 — Default Export Nedir?

```js
export default
```

## Örnek 33 — Default Export Nedir?

```text
Named export
↓
export const movies = ...
↓
import { movies } from ...

Default export
↓
export default createMessage
↓
import createMessage from ...
```

## Örnek 34 — Yerel Dosya ile npm Paketi Aynı Şekilde mi Gösterilir?

```js
import { movies } from "./movieData.js";
```

## Örnek 35 — Yerel Dosya ile npm Paketi Aynı Şekilde mi Gösterilir?

```text
./movieData.js
```

## Örnek 36 — Yerel Dosya ile npm Paketi Aynı Şekilde mi Gösterilir?

```js
import packageName from "paket-adi";
```

## Örnek 37 — Yerel Dosya ile npm Paketi Aynı Şekilde mi Gösterilir?

```text
"./movieData.js"
↓
Yerel dosya yolu

"paket-adi"
↓
Kurulu npm paketinin adı
```

## Örnek 38 — Yerel Dosya ile npm Paketi Aynı Şekilde mi Gösterilir?

```text
./
```

## Örnek 39 — Kodları Dosyalara Ayırmak Neden Önemli?

```text
movie-api/
├── index.js
├── movieData.js
├── movieUtils.js
├── createMessage.js
└── package.json
```

## Örnek 40 — Kodları Dosyalara Ayırmak Neden Önemli?

```text
movieData.js
↓
Verileri tutar.

movieUtils.js
↓
Veri üzerinde çalışan fonksiyonları tutar.

createMessage.js
↓
Belirli bir görev için fonksiyon sağlar.

index.js
↓
Modülleri bir araya getirir ve programı başlatır.
```

## Örnek 41 — Kodları Dosyalara Ayırmak Neden Önemli?

```text
export
↓
Bir değeri başka modüllerin kullanımına açar.

import
↓
Başka modülün dışa açtığı değeri kullanır.

"./dosya.js"
↓
Yerel bir dosyayı gösterir.

"paket-adi"
↓
Kurulu bir npm paketini gösterebilir.
```

## Örnek 42 — Bölüm Özeti

```json
"type": "module"
```

## Örnek 43 — Bölüm Özeti

```js
export
```

## Örnek 44 — Bölüm Özeti

```js
import
```

## Örnek 45 — Bölüm Özeti

```text
"./movieData.js"
↓
Yerel dosya

"paket-adi"
↓
npm paketi
```

## Örnek 46 — Sonraki Adım

```text
JavaScript
↓
Node.js

node index.js

npm

package.json

import / export
```

## Örnek 47 — Sonraki Adım

```text
Express
```
