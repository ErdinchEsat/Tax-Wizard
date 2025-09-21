#!/usr/bin/env python3
"""
Tax Wizard AI - Kolay Kurulum ve Çalıştırma Scripti
Bu script projeyi otomatik olarak kurup çalıştırır.
"""

import os
import sys
import subprocess
import platform

def run_command(command, description):
    """Komutu çalıştır ve sonucu göster"""
    print(f"\n🔄 {description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ {description} başarılı!")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ {description} başarısız: {e}")
        if e.stdout:
            print(f"Output: {e.stdout}")
        if e.stderr:
            print(f"Error: {e.stderr}")
        return False

def check_python_version():
    """Python sürümünü kontrol et"""
    version = sys.version_info
    if version.major == 3 and version.minor >= 8:
        print(f"✅ Python {version.major}.{version.minor} uygun!")
        return True
    else:
        print(f"❌ Python 3.8+ gerekli. Mevcut sürüm: {version.major}.{version.minor}")
        return False

def main():
    print("🚀 Tax Wizard AI Kurulum Scripti")
    print("=" * 40)
    
    # Python sürümü kontrolü
    if not check_python_version():
        return
    
    # Mevcut dizini kontrol et
    if not os.path.exists('manage.py'):
        print("❌ manage.py bulunamadı. Script'i proje klasöründe çalıştırın!")
        return
    
    print("📁 Proje klasörü bulundu!")
    
    # Sanal ortam oluştur (sadece yoksa)
    venv_path = "venv"
    if not os.path.exists(venv_path):
        print("🔧 Sanal ortam oluşturuluyor...")
        if not run_command("python -m venv venv", "Sanal ortam oluşturma"):
            return
    else:
        print("✅ Sanal ortam mevcut!")
    
    # İşletim sistemine göre aktivasyon komutu
    if platform.system() == "Windows":
        activate_cmd = "venv\\Scripts\\activate"
        pip_cmd = "venv\\Scripts\\pip"
        python_cmd = "venv\\Scripts\\python"
    else:
        activate_cmd = "source venv/bin/activate"
        pip_cmd = "venv/bin/pip"
        python_cmd = "venv/bin/python"
    
    # Gereksinimleri yükle
    if not run_command(f"{pip_cmd} install -r requirements.txt", "Paket yükleme"):
        return
    
    # Veritabanı migrations
    if not run_command(f"{python_cmd} manage.py makemigrations", "Migration dosyaları oluşturma"):
        return
        
    if not run_command(f"{python_cmd} manage.py migrate", "Veritabanı kurulumu"):
        return
    
    print("\n" + "=" * 50)
    print("🎉 KURULUM TAMAMLANDI!")
    print("=" * 50)
    print("\n📋 Sonraki adımlar:")
    print("1. Sunucuyu başlatmak için:")
    
    if platform.system() == "Windows":
        print("   venv\\Scripts\\activate && python manage.py runserver")
    else:
        print("   source venv/bin/activate && python manage.py runserver")
    
    print("\n2. Tarayıcıda açın: http://127.0.0.1:8000/")
    print("3. Wizard sayfası: http://127.0.0.1:8000/wizard/")
    
    print("\n🔑 AI özelliklerini kullanmak için:")
    print("   - Google Cloud Console'dan Gemini API key alın")
    print("   - tax_project/settings.py dosyasındaki GEMINI_API_KEY değerini güncelleyin")
    
    # Doğrudan sunucuyu başlatmayı sor
    response = input("\n❓ Şimdi sunucuyu başlatmak ister misiniz? (y/N): ").lower()
    if response in ['y', 'yes', 'evet', 'e']:
        print("\n🚀 Sunucu başlatılıyor...")
        try:
            subprocess.run(f"{python_cmd} manage.py runserver", shell=True)
        except KeyboardInterrupt:
            print("\n👋 Sunucu kapatıldı!")

if __name__ == "__main__":
    main()
