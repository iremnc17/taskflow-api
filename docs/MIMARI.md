# TASKFLOW REST API — MİMARİ VE KATMAN YAPISI

Bu belge, TaskFlow REST API projesinin katmanlı mimarisini, veri akışını ve sorumluluk ayrımını açıklar.

## Katmanlı Mimari Genel Bakış

Proje tek bir dosyaya yığılmış kod yerine, her katmanın net bir sorumluluğa sahip olduğu modüler yapıda kurgulanmıştır:

* **Routes (`src/routes/`):** Gelen HTTP isteklerini (`GET`, `POST`, `PATCH`, `PUT`, `DELETE`) ilgili controller fonksiyonlarına yönlendirir.
* **Controllers (`src/controllers/`):** HTTP isteğinden parametreleri (`req.params`, `req.query`, `req.body`) alır, servis katmanını çağırır ve uygun HTTP durum koduyla (`200`, `201`, `400`, `404`) JSON yanıt döner.
* **Services (`src/services/`):** İş mantığını (`taskService.js`, `reportService.js`), filtreleme/arama/sayfalama kurallarını, rapor hesaplamalarını ve `data/tasks.json` üzerindeki okuma/yazma işlemlerini yönetir.
* **Middlewares (`src/middlewares/`):** İstek loglama (`logger.js`), veri doğrulama (`validateTask.js`) ve merkezi hata yakalama (`errorHandler.js`) işlemlerini üstlenir.
* **Data (`data/tasks.json`):** Görev kayıtlarının JSON formatında kalıcı olarak tutulduğu veri dosyasıdır.

## İstek Yaşam Döngüsü

1. İstemci (örneğin Postman) `http://localhost:3000` adresine bir istek gönderir.
2. `src/app.js` üzerinden `logger` middleware çalışır; istek bilgisi konsola ve `logs/access.log` dosyasına yazılır.
3. İlgili rota (`taskRoutes.js` veya `reportRoutes.js`) isteği yakalar; gerekirse `validateTask` middleware veriyi doğrular.
4. `Controller` katmanı isteği `Service` katmanına iletir.
5. `Service` katmanı `data/tasks.json` üzerinden veriyi işler ve sonucu `Controller`'a döndürür.
6. `Controller` JSON cevabı üretir; herhangi bir hata oluşursa `errorHandler` merkezi olarak devreye girer.