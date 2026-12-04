# 67. Bölüm — Postman ile Movie API'yi Deneme

## Dosyalar

- [Movie-API.postman_collection.json](Movie-API.postman_collection.json): Listeleme, film oluşturma, tek film getirme, güncelleme ve silme isteklerini; yanıtları kontrol eden testleri içerir.
- [Local.postman_environment.json](Local.postman_environment.json): Yerel uygulamanın temel URL'sini `baseUrl = http://localhost:3000` olarak tanımlar.

## Kitapla birlikte kullanım

1. 67. bölüme kadar geliştirdiğiniz Movie API projesini kendi deneme veritabanınıza bağlayıp başlatın. Tamamlanmış projeyi denemek isterseniz [70. bölümün kurulum rehberini](../../70_Final_Proje_Movie_API_yi_Bastan_Sona_Nasil_Tamamlariz/code/README.md) kullanabilirsiniz.
2. Postman'de **Import** ile bu klasördeki iki JSON dosyasını içe aktarın.
3. `Local — Movie API (Kitap 67)` Environment'ını seçin. API'niz farklı bir portta çalışıyorsa `baseUrl` değerini buna göre değiştirin.
4. İstekleri Collection Runner'da yukarıdan aşağıya çalıştırın. `POST Movie` isteğinin oluşturduğu filmin `_id` değeri `movieId` değişkenine kaydedilir; sonraki istekler aynı film üzerinde çalışır.
5. Güncellemeden sonraki GET isteğinde yeni puanı, silmeden sonraki GET isteğinde ise `404` yanıtını kontrol edin. Sonuçları kendi yazdığınız testlerle ve kitaptaki açıklamalarla karşılaştırın.

Collection, deneme sırasında bir film oluşturur, günceller ve siler. Bu nedenle uygulamanızı bu işlemler için ayırdığınız deneme veritabanıyla çalıştırın. Film oluşturma isteği başarısız olursa Runner durur; bu isteğin yanıtını inceleyip sorunu giderdikten sonra akışı yeniden başlatın.

[67. bölüm dosyalarına dön](../README.md)
