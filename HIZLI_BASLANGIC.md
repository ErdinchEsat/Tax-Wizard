# 🚀 Hızlı Başlangıç Rehberi

## Projeyi 2 Dakikada Çalıştır!

### Seçenek 1: Otomatik Kurulum (Kolay)
```bash
python setup_and_run.py
```
Bu script her şeyi otomatik yapacak!

### Seçenek 2: Manuel Kurulum
```bash
# 1. Sanal ortam oluştur
python -m venv venv

# 2. Sanal ortamı aktifleştir
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# 3. Paketleri yükle
pip install -r requirements.txt

# 4. Veritabanını hazırla
python manage.py migrate

# 5. Sunucuyu başlat
python manage.py runserver
```

## 🌐 Tarayıcıda Aç
- **Ana sayfa:** http://127.0.0.1:8000/
- **Wizard:** http://127.0.0.1:8000/wizard/

## 🔑 AI Özellikleri İçin (Opsiyonel)
1. https://console.cloud.google.com/ adresine git
2. Gemini API key al
3. `tax_project/settings.py` dosyasında `GEMINI_API_KEY` değerini değiştir

## ❗ Sorun mu Var?
- Python 3.8+ yüklü olduğundan emin ol
- Terminal/komut satırını yönetici olarak çalıştır
- README.md dosyasındaki detaylı talimatları oku

## 🎯 Ne Yapabilirsin?
- PDF yükle ve analiz et
- Mali veri çıkar
- Vergi hesapla
- Rapor üret

**Başarılar! 🎉**
