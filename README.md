# TASKFLOW REST API

Node.js ve Express.js kullanılarak katmanlı mimari ile geliştirilmiş Görev ve Proje Yönetim Sistemi REST API projesi.

## Özellikler

* **Katmanlı Mimari:** `routes`, `controllers`, `services`, `middlewares` ve `data` katmanlarının ayrıştırılmış yapısı
* **Tam CRUD İşlemleri:** Görev listeleme, detay görüntüleme, oluşturma, güncelleme ve silme uçları
* **Gelişmiş Sorgulama:** Durum (`status`), öncelik (`priority`), sorumlu (`assignee`), proje (`projectName`) filtreleme, anahtar kelime arama (`keyword`), sıralama (`sort`, `order`) ve sayfalama (`page`, `limit`)
* **Girdi Doğrulama (Validation):** Oluşturma ve güncelleme istekleri için alan tipi, uzunluk ve geçerli değer kontrolleri
* **İstek Loglama:** Her HTTP isteğinin zaman damgası, metot, yol, durum kodu ve yanıt süresiyle konsola ve `logs/access.log` dosyasına yazılması
* **Raporlama Servisleri:** Tamamlanan görevler, bekleyen görevler ve genel sistem özet raporları
* **Merkezi Hata Yönetimi:** 404 bulunamadı ve genel sunucu hata yakalayıcıları

## Proje Yapısı

```text
taskflow-api/
├── data/
│   └── tasks.json
├── docs/
├── logs/
├── screenshots/
├── src/
│   ├── controllers/
│   │   ├── reportController.js
│   │   └── taskController.js
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   ├── logger.js
│   │   └── validateTask.js
│   ├── routes/
│   │   ├── reportRoutes.js
│   │   └── taskRoutes.js
│   ├── services/
│   │   ├── reportService.js
│   │   └── taskService.js
│   ├── app.js
│   └── server.js
├── .gitignore
├── package.json
└── README.md