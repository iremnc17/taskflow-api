# TASKFLOW REST API — KULLANIM VE TEST REHBERİ

Sunucu `npm run dev` komutuyla başlatıldığında varsayılan olarak `http://localhost:3000` adresinde yayın yapar.

## Temel CRUD Uçları

### 1. Tüm Görevleri Listeleme
* **Metot & Yol:** `GET /tasks`
* **Açıklama:** Sistemdeki görevleri listeler; sorgu parametreleriyle filtreleme, arama, sıralama ve sayfalama destekler.
* **Örnek Sorgular:**
  * `GET /tasks?status=completed&sort=id&page=1&limit=10`
  * `GET /tasks/search?keyword=API`
  * `GET /tasks/assignee/musa`

### 2. Tek Görev Detayı Getirme
* **Metot & Yol:** `GET /tasks/:id`
* **Açıklama:** Verilen sayısal ID değerine karşılık gelen görevi getirir. Bulunamazsa `404` döner.

### 3. Yeni Görev Oluşturma
* **Metot & Yol:** `POST /tasks`
* **Body (JSON):**
  ```json
  {
    "title": "Yeni Gorev Basligi",
    "description": "Gorev aciklamasi",
    "status": "pending",
    "priority": "high",
    "assignee": "irem",
    "projectName": "TaskFlow"
  }