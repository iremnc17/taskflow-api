# TaskFlow REST API — Test Senaryoları

1. **Listeleme:** `GET /tasks` -> `01-get-all-tasks.png.png`
2. **Oluşturma:** `POST /tasks` -> `02-post-create-task.png.png`
3. **Detay:** `GET /tasks/:id` -> `03-get-task-by-id.png`
4. **Güncelleme:** `PATCH /tasks/:id` -> `04-patch-update-task.png`
5. **Silme:** `DELETE /tasks/:id` -> `05-delete-task.png`
6. **Filtre & Sayfalama:** `GET /tasks?...` -> `06-filter-pagination-tasks.png`
7. **Arama:** `GET /tasks/search?keyword=...` -> `07-search-tasks.png`
8. **Doğrulama Hatası:** Eksik/geçersiz `POST /tasks` -> `08-validation-error-400.png`
9. **Özet Rapor:** `GET /reports/summary` -> `09-report-summary.png`