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

## Kullanılan Ortamlar ve Gereksinimler

* **İşletim Sistemi:** Windows 10/11, macOS veya Linux
* **Çalışma Zamanı (Runtime):** Node.js (LTS sürümü önerilir; `node -v` ile kontrol edin)
* **Paket Yöneticisi:** npm (Node.js ile birlikte gelir; `npm -v` ile kontrol edin)
* **Kod Editörü (İsteğe Bağlı):** Visual Studio Code
* **API Test Aracı (İsteğe Bağlı):** Postman, Insomnia veya terminalde `curl`
* **Ağ / Port:** Varsayılan olarak `http://localhost:3000` (3000 portu boş olmalıdır)

## Bilgisayara İndirme, Kurulum ve Çalıştırma (Adım Adım)

### Adım 1: Projeyi Bilgisayara İndirin
İki yöntemden birini kullanabilirsiniz:
* **Git ile:**
    git clone [https://github.com/iremnc17/taskflow-api.git](https://github.com/iremnc17/taskflow-api.git)

* **ZIP ile:** GitHub sayfasında Code -> Download ZIP seçeneğine tıklayın, inen arşivi klasöre çıkarın.

### Adım 2: Proje Klasörüne Girin 
* Terminali (PowerShell, CMD, Terminal veya VS Code Terminali) açın ve proje dizinine geçin:
    Komut: cd taskflow-api
(ZIP ile indirdiyseniz klasörün bulunduğu yola gidin, örneğin cd C:\Users\...\Downloads\taskflow-api-main.)

### Adım 3: Gerekli Paketleri Kurun
* package.json içindeki bağımlılıkları (express, nodemon vb.) yüklemek için çalıştırın:
    Komut:npm install
    (Bu işlem tamamlandığında node_modules klasörü oluşur)

### Adım 4: Sunucuyu Çalıştırın
İki seçenekten birini kullanabilirsiniz:
* Geliştirme modu (değişikliklerde otomatik yeniden başlatır):
    Komut: npm run dev

* Standart / üretim benzeri başlatma:
    Komut : npm start

### Adım 5: Çalıştığını Doğrulayın
* Terminalde TASKFLOW API server running at http://localhost:3000 (veya benzeri dinleme) mesajını gördüğünüzde sunucu ayaktadır:
   -Tarayıcıda http://localhost:3000 veya http://localhost:3000/tasks adresini açın.

   -Ya da Postman üzerinden GET http://localhost:3000/tasks isteği gönderin.

   -Gelen istek kayıtları logs/access.log dosyasına yazılır.

### Olası Kurulum Sorunları
* npm veya node tanınmıyor: Node.js kurulu değildir veya PATH'e eklenmemiştir; resmi siteden LTS kurup terminali yeniden açın.

* Port çakışması (EADDRINUSE / 3000 meşgul): Başka bir uygulama 3000 portunu kullanıyordur; o uygulamayı kapatın veya src/server.js içindeki port ayarını kontrol edin.

* ENOENT / yanlış klasör: package.json dosyasının bulunduğu klasörde olduğunuzdan dir (Windows) veya ls (macOS/Linux) ile emin olun.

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