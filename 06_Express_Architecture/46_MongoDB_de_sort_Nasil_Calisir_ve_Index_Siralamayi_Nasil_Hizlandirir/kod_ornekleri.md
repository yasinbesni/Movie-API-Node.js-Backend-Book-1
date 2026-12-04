# Bölüm 46 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — En Yüksek Puanlı Film Neden En Üstte Değil?

```text
Arrival       → 7.9
Dune          → 8.3
Interstellar  → 8.7
Inception     → 8.4
```

## Örnek 2 — En Yüksek Puanlı Film Neden En Üstte Değil?

```text
en yüksek puanlı filmler
```

## Örnek 3 — En Yüksek Puanlı Film Neden En Üstte Değil?

```text
Interstellar  → 8.7
Inception     → 8.4
Dune          → 8.3
Arrival       → 7.9
```

## Örnek 4 — En Yüksek Puanlı Film Neden En Üstte Değil?

```text
Filmleri getir.
```

## Örnek 5 — En Yüksek Puanlı Film Neden En Üstte Değil?

```text
sort()
```

## Örnek 6 — En Yüksek Puanlı Film Neden En Üstte Değil?

```text
find({})
↓
filmleri getir
```

## Örnek 7 — En Yüksek Puanlı Film Neden En Üstte Değil?

```text
filmleri benim istediğim
belirli sırada getir
```

## Örnek 8 — sort() ile Sıralamayı Belirleyelim

```js
const movies = await Movie.find({});
```

## Örnek 9 — sort() ile Sıralamayı Belirleyelim

```text
src/controllers/movies.js
```

## Örnek 10 — sort() ile Sıralamayı Belirleyelim

```js
const movies = await Movie.find({}).sort({
  voteAverage: -1,
});
```

## Örnek 11 — sort() ile Sıralamayı Belirleyelim

```text
-1
↓
azalan sıra
↓
büyükten küçüğe
```

## Örnek 12 — sort() ile Sıralamayı Belirleyelim

```text
8.7
↓
8.4
↓
8.3
↓
7.9
```

## Örnek 13 — sort() ile Sıralamayı Belirleyelim

```js
const movies = await Movie.find({}).sort({
  voteAverage: 1,
});
```

## Örnek 14 — sort() ile Sıralamayı Belirleyelim

```text
1
↓
artan sıra
↓
küçükten büyüğe
```

## Örnek 15 — sort() ile Sıralamayı Belirleyelim

```text
artan yön
```

## Örnek 16 — sort() ile Sıralamayı Belirleyelim

```text
1  → artan
-1 → azalan
```

## Örnek 17 — "En Yeni Film" Derken Hangisini Kastediyoruz?

```text
yeni yapım
↓
eski yapım
```

## Örnek 18 — "En Yeni Film" Derken Hangisini Kastediyoruz?

```js
Movie.find({}).sort({
  releaseYear: -1,
});
```

## Örnek 19 — "En Yeni Film" Derken Hangisini Kastediyoruz?

```text
API'ye en son eklenen film
```

## Örnek 20 — "En Yeni Film" Derken Hangisini Kastediyoruz?

```text
createdAt
```

## Örnek 21 — "En Yeni Film" Derken Hangisini Kastediyoruz?

```js
Movie.find({}).sort({
  createdAt: -1,
});
```

## Örnek 22 — "En Yeni Film" Derken Hangisini Kastediyoruz?

```text
releaseYear
↓
film hangi yıl yayımlandı?
```

## Örnek 23 — "En Yeni Film" Derken Hangisini Kastediyoruz?

```text
createdAt
↓
bu kayıt sistemimize ne zaman eklendi?
```

## Örnek 24 — Puanlar Eşitse Ne Olacak?

```text
Dune
↓
8.3
↓
2021

Arrival
↓
8.3
↓
2016
```

## Örnek 25 — Puanlar Eşitse Ne Olacak?

```js
.sort({
  voteAverage: -1,
})
```

## Örnek 26 — Puanlar Eşitse Ne Olacak?

```text
puanı yüksek olan önce
```

## Örnek 27 — Puanlar Eşitse Ne Olacak?

```js
Movie.find({}).sort({
  voteAverage: -1,
  releaseYear: -1,
});
```

## Örnek 28 — Puanlar Eşitse Ne Olacak?

```text
önce
↓
voteAverage büyükten küçüğe

eşitse
↓
releaseYear büyükten küçüğe
```

## Örnek 29 — Puanlar Eşitse Ne Olacak?

```text
Interstellar  → 8.7 — 2014
Dune          → 8.3 — 2021
Arrival       → 8.3 — 2016
```

## Örnek 30 — Puanlar Eşitse Ne Olacak?

```text
Interstellar
↓
Dune
↓
Arrival
```

## Örnek 31 — Puan ve Yıl da Eşitse?

```text
Film A
↓
8.3 — 2021

Film B
↓
8.3 — 2021
```

## Örnek 32 — Puan ve Yıl da Eşitse?

```js
.sort({
  voteAverage: -1,
  releaseYear: -1,
})
```

## Örnek 33 — Puan ve Yıl da Eşitse?

```text
hangisi önce gelecek?
```

## Örnek 34 — Puan ve Yıl da Eşitse?

```text
_id
```

## Örnek 35 — Puan ve Yıl da Eşitse?

```js
Movie.find({}).sort({
  voteAverage: -1,
  releaseYear: -1,
  _id: 1,
});
```

## Örnek 36 — Puan ve Yıl da Eşitse?

```text
önce puan
↓
eşitse yıl
↓
o da eşitse _id
```

## Örnek 37 — Puan ve Yıl da Eşitse?

```text
film daha iyi
veya
film daha yeni
```

## Örnek 38 — Sıralama Doğru. Peki Verimli mi?

```text
istediğimiz sonucu
```

## Örnek 39 — Sıralama Doğru. Peki Verimli mi?

```text
1.000.000 film
```

## Örnek 40 — Sıralama Doğru. Peki Verimli mi?

```js
Movie.find({}).sort({
  voteAverage: -1,
});
```

## Örnek 41 — Index Varsa Ne Değişebilir?

```js
movieSchema.index({
  voteAverage: 1,
});
```

## Örnek 42 — Index Varsa Ne Değişebilir?

```text
7.9
↓
8.3
↓
8.4
↓
8.7
```

## Örnek 43 — Index Varsa Ne Değişebilir?

```js
.sort({
  voteAverage: -1,
})
```

## Örnek 44 — Index Varsa Ne Değişebilir?

```text
index → 1
sort  → -1
```

## Örnek 45 — Index Varsa Ne Değişebilir?

```text
8.7
↓
8.4
↓
8.3
↓
7.9
```

## Örnek 46 — Index Varsa Ne Değişebilir?

```text
sort()
↓
hangi sırayı istiyorum?
```

## Örnek 47 — Index Varsa Ne Değişebilir?

```text
index
↓
MongoDB bu sıraya
daha verimli ulaşabilir mi?
```

## Örnek 48 — Index Varsa Ne Değişebilir?

```js
Movie.find({}).sort({
  voteAverage: -1,
});
```

## Örnek 49 — Index Varsa Ne Değişebilir?

```text
1.000.000 film
```

## Örnek 50 — Index Varsa Ne Değişebilir?

```text
sıralama işini
daha verimli hâle getirebilir
```

## Örnek 51 — Index Varsa Ne Değişebilir?

```text
kaç Document döneceğini
kendiliğinden azaltmaz
```

## Örnek 52 — Index Varsa Ne Değişebilir?

```text
hangi sırayla?
↓
sort()
```

## Örnek 53 — Index Varsa Ne Değişebilir?

```text
kaç tane?
↓
henüz çözmedik
```

## Örnek 54 — Birden Fazla Alanla Sıralamada Index Ne Olur?

```js
.sort({
  voteAverage: -1,
  releaseYear: -1,
})
```

## Örnek 55 — Birden Fazla Alanla Sıralamada Index Ne Olur?

```text
voteAverage
+
releaseYear
```

## Örnek 56 — Birden Fazla Alanla Sıralamada Index Ne Olur?

```js
{
  voteAverage: 1,
  releaseYear: 1,
}
```

## Örnek 57 — Birden Fazla Alanla Sıralamada Index Ne Olur?

```js
{
  voteAverage: -1,
  releaseYear: -1,
}
```

## Örnek 58 — Birden Fazla Alanla Sıralamada Index Ne Olur?

```text
compound index
↓
alan sırası önemlidir
```

## Örnek 59 — Birden Fazla Alanla Sıralamada Index Ne Olur?

```text
sort hangi alanları istiyor?
↓
hangi index'ler var?
↓
MongoDB gerçekten hangisini kullandı?
```

## Örnek 60 — Bunu Nasıl Kontrol Ederiz?

```text
explain()
```

## Örnek 61 — Bunu Nasıl Kontrol Ederiz?

```js
const stats = await Movie.find({})
  .sort({
    voteAverage: -1,
  })
  .explain("executionStats");
```

## Örnek 62 — Bunu Nasıl Kontrol Ederiz?

```text
SORT
```

## Örnek 63 — Her sort() İçin Index Eklemeli miyiz?

```js
movieSchema.index({
  voteAverage: 1,
});
```

## Örnek 64 — Her sort() İçin Index Eklemeli miyiz?

```text
Bu sıralama sık kullanılıyor mu?
```

## Örnek 65 — Her sort() İçin Index Eklemeli miyiz?

```text
Collection büyük mü?
```

## Örnek 66 — Her sort() İçin Index Eklemeli miyiz?

```text
Sorgu gerçekten yavaşlıyor veya gereğinden fazla kaynak kullanıyor mu?
```

## Örnek 67 — Her sort() İçin Index Eklemeli miyiz?

```text
Mevcut index'lerden biri zaten yardımcı oluyor mu?
```

## Örnek 68 — Her sort() İçin Index Eklemeli miyiz?

```text
sort() kullandım
↓
index ekle
```

## Örnek 69 — Her sort() İçin Index Eklemeli miyiz?

```text
tahmin
```

## Örnek 70 — Her sort() İçin Index Eklemeli miyiz?

```text
ölçüm
```

## Örnek 71 — 🧠 Akılda Kalsın

```text
sonuçların hangi sırada
döneceğini belirler
```

## Örnek 72 — 🧠 Akılda Kalsın

```text
1
↓
artan
```

## Örnek 73 — 🧠 Akılda Kalsın

```text
-1
↓
azalan
```

## Örnek 74 — 🧠 Akılda Kalsın

```js
.sort({
  voteAverage: -1,
  releaseYear: -1,
})
```

## Örnek 75 — 🧠 Akılda Kalsın

```text
önce puan
↓
eşitse yıl
```

## Örnek 76 — 🧠 Akılda Kalsın

```text
_id
↓
son karar verici
```

## Örnek 77 — 🧠 Akılda Kalsın

```text
uygun index yok
↓
SORT aşaması gerekebilir
```

## Örnek 78 — 🧠 Akılda Kalsın

```text
uygun index var
↓
MongoDB index sırasından
yararlanabilir
```

## Örnek 79 — 🧠 Akılda Kalsın

```text
releaseYear
↓
filmin yayın yılı
```

## Örnek 80 — 🧠 Akılda Kalsın

```text
createdAt
↓
Document'ın sisteme eklenme zamanı
```

## Örnek 81 — Sonraki Adım

```text
10.000 film
```

## Örnek 82 — Sonraki Adım

```text
10 film
```
