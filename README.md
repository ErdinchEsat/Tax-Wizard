# Tax Wizard AI - Mali Müşavir Yardım Sistemi

Bu proje, PDF dökümanlarını analiz ederek vergi hesaplaması yapabilen bir AI destekli web uygulamasıdır.

## 🚀 Özellikler

- PDF döküman yükleme ve analiz etme
- AI destekli finansal veri çıkarma (Gemini AI)
- Ülke ve işletme türüne göre vergi hesaplama
- Modern ve kullanıcı dostu arayüz
- Türkiye vergi sistemi desteği

## 🛠️ Teknolojiler

- **Backend:** Django 5.2.6, Django REST Framework
- **AI:** Google Gemini API
- **PDF İşleme:** pdfplumber
- **Database:** SQLite
- **Frontend:** HTML, CSS, JavaScript

## 📋 Kurulum Adımları

### 1. Projeyi İndir
```bash
# Projeyi bilgisayarına kopyala
cd your-project-directory
```

### 2. Python Sanal Ortamı Oluştur
```bash
# Python 3.8+ gereklidir
python -m venv venv

# Sanal ortamı aktifleştir
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
```

### 3. Gereksinimleri Yükle
```bash
pip install -r requirements.txt
```

### 4. Veritabanını Hazırla
```bash
python manage.py migrate
```

### 5. API Key Ayarla (Opsiyonel - AI özellikleri için)
Eğer AI analiz özelliğini kullanmak istersen:
1. Google Cloud Console'a git: https://console.cloud.google.com/
2. Gemini API key'i al
3. `tax_project/settings.py` dosyasındaki `GEMINI_API_KEY` değerini kendi API key'inle değiştir

### 6. Sunucuyu Başlat
```bash
python manage.py runserver
```

Uygulama şu adreste çalışacak: **http://127.0.0.1:8000/**

## 🎯 Kullanım

1. **Ana Sayfa:** http://127.0.0.1:8000/
2. **Wizard:** http://127.0.0.1:8000/wizard/
3. **API Endpoints:**
   - PDF Analiz: `POST /api/analyze/`
   - Rapor Üretme: `POST /api/generate-report/`
   - Health Check: `GET /api/health/`

## 📁 Proje Yapısı

```
tax_project/
├── ai_app/                 # Ana uygulama
│   ├── api/               # API endpoints
│   ├── templates/         # HTML şablonları
│   └── static/           # CSS dosyaları
├── analysis/              # Analiz modülü
├── tax_project/           # Django ayarları
├── db.sqlite3            # Veritabanı
├── requirements.txt      # Python paketleri
└── manage.py            # Django yönetim dosyası
```

## 🔧 API Kullanımı

### PDF Analiz Etme
```bash
curl -X POST http://127.0.0.1:8000/api/analyze/ \
  -F "file=@your_document.pdf" \
  -F "country=TR" \
  -F "businessType=Limited Şirket"
```

### Rapor Üretme
```bash
curl -X POST http://127.0.0.1:8000/api/generate-report/ \
  -H "Content-Type: application/json" \
  -d '{"company": "Şirket Adı", "businessType": "Limited Şirket", "country": "TR", "analysis": {...}}'
```

## 🛡️ Güvenlik Notları

- Bu uygulama **geliştirme ortamı** için hazırlanmıştır
- Production'da kullanmadan önce:
  - `DEBUG = False` yap
  - `SECRET_KEY`'i değiştir
  - `ALLOWED_HOSTS`'u ayarla
  - Güvenli veritabanı kullan

## 🤝 Destek

Herhangi bir sorun yaşarsan:
1. Terminal'de hata mesajlarını kontrol et
2. `python manage.py runserver` komutunun çıktısına bak
3. Gerekli Python paketlerinin yüklü olduğundan emin ol

## 📝 Test Dosyası

Projede `test_document.txt` dosyası test amaçlı kullanılabilir.

---

**Not:** Bu proje eğitim/demo amaçlıdır. Gerçek ticari kullanım için ek güvenlik önlemleri alınmalıdır.
