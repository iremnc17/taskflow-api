# TaskFlow REST API — Endpoint Dokümantasyonu

Temel adres: `http://localhost:3000`

| Metot | Yol | Açıklama | Başarılı Kod |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Servis durumu ve rota özeti | `200` |
| `GET` | `/tasks` | Filtre, arama, sıralama ve sayfalama ile görev listesi | `200` |
| `GET` | `/tasks/search` | `keyword` parametresine göre arama | `200` |
| `GET` | `/tasks/assignee/:assignee` | Sorumluya göre görevler | `200` |
| `GET` | `/tasks/:id` | ID ile tek görev detayı | `200` / `404` |
| `POST` | `/tasks` | Yeni görev oluşturma | `201` / `400` |
| `PATCH` / `PUT` | `/tasks/:id` | Mevcut görevi güncelleme | `200` / `404` |
| `DELETE` | `/tasks/:id` | Görev silme | `200` / `404` |
| `GET` | `/reports/completed` | Tamamlanan görev raporu | `200` |
| `GET` | `/reports/pending` | Bekleyen görev raporu | `200` |
| `GET` | `/reports/summary` | Genel özet ve iş yükü raporu | `200` |