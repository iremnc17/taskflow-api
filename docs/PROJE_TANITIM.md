---

### 2. `docs/PROJE_TANITIM.md` (Aşama 04 — Proje Tanıtım Dokümanı)

```markdown
# TaskFlow REST API — Proje Tanıtım Dokümanı

## 1. Amaç ve Kapsam
TaskFlow REST API, görev ve proje takibini merkezi bir JSON veri kaynağı (`data/tasks.json`) üzerinden yöneten Node.js ve Express.js tabanlı arka uç servisidir.

## 2. Senaryo
Ekipler veya bireysel kullanıcılar görevleri listeleyebilir, filtreleyebilir, anahtar kelimeyle arayabilir, yeni görev ekleyebilir, mevcut görevi güncelleyebilir, silebilir ve tamamlanma/bekleyen/özet raporları alabilir.

## 3. Sistem Özeti ve Mimari
* **Katmanlı yapı:** `routes`, `controllers`, `services`, `middlewares`, `data`
* **Çalışma adresi:** `http://localhost:3000`
* **Doğrulama ve loglama:** Alan tipi/değer kontrolleri ve `logs/access.log` kaydı
* **Kanıtlar:** `screenshots/` altındaki 9 adet Postman ekran görüntüsü