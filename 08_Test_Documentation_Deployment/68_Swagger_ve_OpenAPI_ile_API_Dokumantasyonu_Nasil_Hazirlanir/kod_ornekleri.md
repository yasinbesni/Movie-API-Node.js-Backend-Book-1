# Bölüm 68 — Kitaptaki Kod ve Komut Örnekleri

Kitapta okuduğunuz başlığı aşağıda bularak ilgili örneği kendi kodunuzla karşılaştırabilirsiniz. Kodları, terminal komutlarını ve örnek çıktıları kitaptaki açıklamalarıyla birlikte takip edin. Bölüme ait dosyalara ve kullanım adımlarına [bölüm rehberinden](README.md) ulaşabilirsiniz.

## Örnek 1 — Projeyi Başka Bir Geliştiriciye Versek İlk Ne Sorardı?

```text
Router'a bak
↓
Joi Schema'ya bak
↓
Controller'a bak
↓
Response kodunu ara
```

## Örnek 2 — Önce Tek Bir Endpoint'i Browser'da Görelim

```bash
npm install swagger-ui-express
```

## Örnek 3 — Önce Tek Bir Endpoint'i Browser'da Görelim

```text
src/docs/openapi.js
```

## Örnek 4 — Önce Tek Bir Endpoint'i Browser'da Görelim

```js
export const openApiDocument = {
  openapi: "3.1.0",
  info: {
    title: "Movie API",
    version: "1.0.0",
  },
  servers: [
    {
      url: "/",
    },
  ],
  paths: {
    "/movies": {
      get: {
        summary: "Filmleri listeler",
        responses: {
          200: {
            description:
              "Film listesi başarıyla getirildi.",
          },
        },
      },
    },
  },
};
```

## Örnek 5 — Önce Tek Bir Endpoint'i Browser'da Görelim

```js
import swaggerUi from "swagger-ui-express";

import {
  openApiDocument,
} from "./docs/openapi.js";
```

## Örnek 6 — Önce Tek Bir Endpoint'i Browser'da Görelim

```js
app.use(
  "/docs",
  helmet.contentSecurityPolicy({
    directives: {
      "upgrade-insecure-requests":
        app.get("env") === "development" ? null : [],
    },
  }),
  swaggerUi.serve,
  swaggerUi.setup(openApiDocument),
);
```

## Örnek 7 — Önce Tek Bir Endpoint'i Browser'da Görelim

```text
http://localhost:3000/docs
```

## Örnek 8 — Önce Tek Bir Endpoint'i Browser'da Görelim

```text
JavaScript object
↓
OpenAPI tanımı
↓
Swagger UI
↓
browser'da API dokümantasyonu
```

## Örnek 9 — OpenAPI Sözleşmeyi Tanımlar, Swagger UI Onu Gösterir

```text
OpenAPI
↓
HTTP API'nin nasıl tarif edileceğini belirleyen standart

Swagger UI
↓
OpenAPI tanımını okuyup browser'da gösteren arayüz
```

## Örnek 10 — OpenAPI Sözleşmeyi Tanımlar, Swagger UI Onu Gösterir

```text
OpenAPI = sözleşme / tanım
Swagger UI = tanımı gösteren araç
```

## Örnek 11 — `openapi`

```js
openapi: "3.1.0"
```

## Örnek 12 — `info`

```js
info: {
  title: "Movie API",
  version: "1.0.0",
}
```

## Örnek 13 — `info`

```text
openapi: 3.1.0
```

## Örnek 14 — `info`

```text
info.version: 1.0.0
```

## Örnek 15 — `servers`

```js
servers: [
  {
    url: "/",
  },
]
```

## Örnek 16 — `servers`

```text
/docs local server'da açıldı
↓
local API'yi kullan

/docs canlı domain'de açıldı
↓
aynı canlı domain'deki API'yi kullan
```

## Örnek 17 — `paths`

```js
paths: {
  "/movies": {
    get: {
      ...
    },
  },
}
```

## Örnek 18 — `GET /movies` Gerçekte Ne Kabul Ediyorsa Doküman da Onu Söylesin

```text
page
limit
year
minVoteAverage
q
```

## Örnek 19 — `GET /movies` Gerçekte Ne Kabul Ediyorsa Doküman da Onu Söylesin

```js
parameters: [
  {
    in: "query",
    name: "page",
    schema: {
      type: "integer",
      minimum: 1,
      default: 1,
    },
    description:
      "Sayfa numarası. Eksik veya geçersizse 1 kullanılır.",
  },
  {
    in: "query",
    name: "limit",
    schema: {
      type: "integer",
      minimum: 1,
      maximum: 50,
      default: 10,
    },
    description:
      "Sayfadaki film sayısı. Eksik veya geçersizse 10; 50’den büyükse 50 kullanılır.",
  },
  {
    in: "query",
    name: "year",
    schema: { type: "integer", minimum: 1888 },
    description: "Filmin gösterim yılına göre filtreler.",
  },
  {
    in: "query",
    name: "minVoteAverage",
    schema: { type: "number", minimum: 0, maximum: 10 },
    description: "Puanı bu değere eşit veya daha yüksek filmleri getirir.",
  },
  {
    in: "query",
    name: "q",
    schema: { type: "string", minLength: 1, maxLength: 50 },
    description:
      "Başlıkta metin arar. Baş ve sondaki boşluklar çıkarılır; büyük/küçük harf ayrımı yapılmaz.",
  },
],
```

## Örnek 20 — `GET /movies` Gerçekte Ne Kabul Ediyorsa Doküman da Onu Söylesin

```js
in: "query"
```

## Örnek 21 — `GET /movies` Gerçekte Ne Kabul Ediyorsa Doküman da Onu Söylesin

```text
bu değer URL query string içinde gelir
```

## Örnek 22 — `GET /movies` Gerçekte Ne Kabul Ediyorsa Doküman da Onu Söylesin

```http
GET /movies?page=2&limit=10
```

## Örnek 23 — `GET /movies` Gerçekte Ne Kabul Ediyorsa Doküman da Onu Söylesin

```text
kodda MAX_LIMIT = 50
↓
dokümanda maximum: 50
```

## Örnek 24 — Swagger UI'da İlk Request'i Gönderelim

```text
page = 1
limit = 5
```

## Örnek 25 — Swagger UI'da İlk Request'i Gönderelim

```text
doküman parametreyi gösteriyor mu?
↓
gerçek endpoint bu Request'i kabul ediyor mu?
```

## Örnek 26 — `POST /movies` Body'sini Tarif Edelim

```js
post: {
  summary: "Yeni film oluşturur",
  requestBody: {
    required: true,
    content: {
      "application/json": {
        schema: {
          type: "object",
          required: [
            "title",
          ],
          additionalProperties: false,
          properties: {
            title: {
              type: "string",
              pattern: "\\S",
              example: "Dune",
            },
            releaseYear: {
              type: "integer",
              minimum: 1888,
              example: 2021,
            },
            voteAverage: {
              type: "number",
              minimum: 0,
              maximum: 10,
              example: 8.3,
            },
          },
        },
      },
    },
  },
  responses: {
    201: {
      description:
        "Film başarıyla oluşturuldu.",
    },
    400: {
      description:
        "Request Body geçersiz.",
    },
  },
},
```

## Örnek 27 — `POST /movies` Body'sini Tarif Edelim

```js
requestBody
```

## Örnek 28 — `POST /movies` Body'sini Tarif Edelim

```js
required: ["title"]
```

## Örnek 29 — `POST /movies` Body'sini Tarif Edelim

```js
pattern: "\\S"
```

## Örnek 30 — `POST /movies` Body'sini Tarif Edelim

```js
additionalProperties: false
```

## Örnek 31 — `POST /movies` Body'sini Tarif Edelim

```js
"application/json"
```

## Örnek 32 — Aynı Movie Yapısını Her Response'ta Tekrar Yazmayalım

```text
GET by id Response
POST Response
PATCH Response
```

## Örnek 33 — Aynı Movie Yapısını Her Response'ta Tekrar Yazmayalım

```js
components: {
  schemas: {
    Movie: {
      type: "object",
      properties: {
        _id: {
          type: "string",
          pattern: "^[a-fA-F0-9]{24}$",
        },
        title: {
          type: "string",
        },
        releaseYear: {
          type: "integer",
        },
        voteAverage: {
          type: "number",
        },
      },
    },
  },
},
```

## Örnek 34 — Aynı Movie Yapısını Her Response'ta Tekrar Yazmayalım

```js
{
  $ref: "#/components/schemas/Movie",
}
```

## Örnek 35 — Aynı Movie Yapısını Her Response'ta Tekrar Yazmayalım

```text
bu yapıyı tekrar yazma
↓
components.schemas.Movie tanımına git
```

## Örnek 36 — 61'deki Response Sözleşmesini Dokümana Taşıyalım

```text
data
↓
Movie listesi

meta
↓
pagination bilgileri
```

## Örnek 37 — 61'deki Response Sözleşmesini Dokümana Taşıyalım

```js
MovieListResponse: {
  type: "object",
  required: ["message", "data", "meta"],
  properties: {
    message: {
      type: "string",
    },
    data: {
      type: "array",
      items: {
        $ref:
          "#/components/schemas/Movie",
      },
    },
    meta: {
      type: "object",
      required: [
        "page", "limit", "totalItems", "totalPages",
        "hasNext", "hasPrevious",
      ],
      properties: {
        page: {
          type: "integer",
        },
        limit: {
          type: "integer",
        },
        totalItems: {
          type: "integer",
        },
        totalPages: {
          type: "integer",
        },
        hasNext: {
          type: "boolean",
        },
        hasPrevious: {
          type: "boolean",
        },
      },
    },
  },
},
```

## Örnek 38 — 61'deki Response Sözleşmesini Dokümana Taşıyalım

```js
200: {
  description:
    "Film listesi başarıyla getirildi.",
  content: {
    "application/json": {
      schema: {
        $ref:
          "#/components/schemas/MovieListResponse",
      },
    },
  },
},
```

## Örnek 39 — 61'deki Response Sözleşmesini Dokümana Taşıyalım

```text
200 döner
```

## Örnek 40 — Dokümantasyon ile Runtime Validation Farklı Aşamalarda Çalışır

```text
Joi
↓
gerçek Request geldiğinde validation çalıştırır

OpenAPI
↓
API kullanıcısına hangi Request / Response sözleşmesini beklediğimizi tarif eder
```

## Örnek 41 — Dokümantasyon ile Runtime Validation Farklı Aşamalarda Çalışır

```text
voteAverage 0 ile 10 arasında
```

## Örnek 42 — Doküman ile Kod Birbirinden Koparsa Ne Olur?

```text
gerçek kod
↓
limit en fazla 50

OpenAPI
↓
limit en fazla 100
```

## Örnek 43 — Doküman ile Kod Birbirinden Koparsa Ne Olur?

```text
API sözleşmesi değişti
↓
Joi / Controller / Response değişti mi?
↓
OpenAPI tanımını da kontrol et
```

## Örnek 44 — Postman ve Swagger UI’ı Farklı Amaçlarla Kullanıyoruz

```text
Postman Collection
↓
Request gönder
↓
beklenti yaz
↓
testleri tekrar çalıştır
```

## Örnek 45 — Postman ve Swagger UI’ı Farklı Amaçlarla Kullanıyoruz

```text
OpenAPI + Swagger UI
↓
API sözleşmesini tarif et
↓
endpoint'leri keşfet
↓
kullanım biçimini gör
```

## Örnek 46 — Tek Film Yanıtını ve Hata Yanıtını Tanımlayalım

```js
MovieResponse: {
  type: "object",
  required: ["message", "data"],
  properties: {
    message: { type: "string" },
    data: { $ref: "#/components/schemas/Movie" },
  },
},
ErrorResponse: {
  type: "object",
  required: ["message"],
  properties: {
    message: { type: "string" },
    errors: {
      type: "array",
      items: { type: "string" },
    },
  },
},
```

## Örnek 47 — Aynı Film Yolunda GET, PATCH ve DELETE

```js
"/movies/{movieId}": {
  parameters: [
    {
      in: "path",
      name: "movieId",
      required: true,
      schema: {
        type: "string",
        pattern: "^[a-fA-F0-9]{24}$",
      },
      description: "Filmin 24 onaltılık karakterden oluşan _id değeri",
    },
  ],
  get: {
    summary: "Tek filmi getirir",
    responses: {
      200: {
        description: "Film getirildi.",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/MovieResponse" },
          },
        },
      },
      400: { description: "Film _id değeri geçersiz." },
      404: { description: "Film bulunamadı." },
    },
  },
  patch: {
    summary: "Filmin gönderilen alanlarını günceller",
    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            minProperties: 1,
            additionalProperties: false,
            properties: {
              title: { type: "string", pattern: "\\S" },
              releaseYear: { type: "integer", minimum: 1888 },
              voteAverage: { type: "number", minimum: 0, maximum: 10 },
            },
          },
        },
      },
    },
    responses: {
      200: {
        description: "Film güncellendi.",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/MovieResponse" },
          },
        },
      },
      400: { description: "Film _id değeri veya istek gövdesi geçersiz." },
      404: { description: "Film bulunamadı." },
    },
  },
  delete: {
    summary: "Filmi siler ve silinen filmi döndürür",
    responses: {
      200: {
        description: "Film silindi.",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/MovieResponse" },
          },
        },
      },
      400: { description: "Film _id değeri geçersiz." },
      404: { description: "Film bulunamadı." },
    },
  },
},
```

## Örnek 48 — Ortak Yanıtları Dokümana Bağlayalım

```js
201: {
  description: "Film oluşturuldu.",
  content: {
    "application/json": {
      schema: { $ref: "#/components/schemas/MovieResponse" },
    },
  },
},
```

## Örnek 49 — Ortak Yanıtları Dokümana Bağlayalım

```js
404: {
  description: "Film bulunamadı.",
  content: {
    "application/json": {
      schema: { $ref: "#/components/schemas/ErrorResponse" },
    },
  },
},
```

## Örnek 50 — Güncel Proje Yapısı

```text
src
├── config
├── constants
├── controllers
├── db
├── docs
│   └── openapi.js
├── logging
├── middlewares
├── routers
├── services
├── utils
├── validation
├── index.js
└── server.js
```

## Örnek 51 — 🧠 Akılda Kalsın

```text
API'nin kullanım sözleşmesini
standart biçimde tarif eder
```

## Örnek 52 — 🧠 Akılda Kalsın

```text
bu tanımı
browser'da okunabilir ve denenebilir hâle getirir
```

## Örnek 53 — 🧠 Akılda Kalsın

```text
runtime validation
```

## Örnek 54 — 🧠 Akılda Kalsın

```text
dokümantasyon / sözleşme tarifi
```

## Örnek 55 — 🧠 Akılda Kalsın

```text
kod değişti
↓
API sözleşmesi değişti mi?
↓
evetse dokümantasyonu da güncelle
```

## Örnek 56 — Sonraki Adım

```text
çalışıyor
↓
test ediliyor
↓
dokümante ediliyor
```

## Örnek 57 — Sonraki Adım

```text
http://localhost:3000
```
