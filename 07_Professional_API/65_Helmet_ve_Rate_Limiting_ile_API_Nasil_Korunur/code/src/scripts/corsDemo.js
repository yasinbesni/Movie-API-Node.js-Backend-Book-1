import express from "express";

const demo = express();

demo.get("/", (req, res) => {
  res.type("html").send(`
    <!doctype html>
    <html lang="tr">
      <head>
        <meta charset="utf-8">
        <title>CORS denemesi</title>
      </head>
      <body>
        <button id="load">Filmleri getir</button>
        <pre id="result">Henüz istek gönderilmedi.</pre>
        <script>
          const result = document.querySelector("#result");

          document.querySelector("#load").onclick = async () => {
            try {
              const response = await fetch(
                "http://localhost:3000/movies"
              );
              const body = await response.json();
              result.textContent = JSON.stringify(body, null, 2);
            } catch (error) {
              result.textContent = "Yanıt okunamadı: " + error.message;
            }
          };
        </script>
      </body>
    </html>
  `);
});

demo.listen(5173, () => {
  console.log("Deneme sayfası: http://localhost:5173");
});
