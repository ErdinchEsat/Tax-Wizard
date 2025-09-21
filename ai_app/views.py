from django.shortcuts import render, redirect
from django.contrib import messages
from django.views.decorators.http import require_http_methods
from django.http import JsonResponse
import logging

logger = logging.getLogger(__name__)


@require_http_methods(["GET", "POST"])
def login_view(request):
    """
    İşletme giriş sayfası view'i
    GET: Login formunu gösterir
    POST: Form verilerini işler
    """
    if request.method == 'POST':
        business_type = request.POST.get('business_type')
        company_name = request.POST.get('company_name')
        
        # Form validation
        if not business_type or not company_name:
            messages.error(request, 'Lütfen tüm alanları doldurun.')
            return render(request, 'ai_app/login.html')
        
        # Şirket adı uzunluk kontrolü
        if len(company_name.strip()) < 2:
            messages.error(request, 'Şirket adı en az 2 karakter olmalıdır.')
            return render(request, 'ai_app/login.html')
        
        # İş mantığı burada olacak (database kayıt, session vb.)
        # Şu an için sadece başarı mesajı gösteriyoruz
        
        try:
            # Log the login attempt
            logger.info(f"Login attempt: {company_name} - {business_type}")
            
            # Session'a bilgileri kaydet
            request.session['company_name'] = company_name.strip()
            request.session['business_type'] = business_type
            request.session['is_logged_in'] = True
            
            messages.success(request, f'Hoş geldiniz, {company_name}!')
            
            # Başarılı giriş sonrası yönlendirme (dashboard vb.)
            # return redirect('dashboard')  # Şu an için aynı sayfada kalıyor
            
        except Exception as e:
            logger.error(f"Login error: {str(e)}")
            messages.error(request, 'Giriş sırasında bir hata oluştu. Lütfen tekrar deneyin.')
    
    return render(request, 'ai_app/login.html')


def dashboard_view(request):
    """
    Dashboard sayfası (gelecekte kullanılacak)
    """
    if not request.session.get('is_logged_in'):
        messages.warning(request, 'Lütfen önce giriş yapın.')
        return redirect('login')
    
    context = {
        'company_name': request.session.get('company_name'),
        'business_type': request.session.get('business_type'),
    }
    
    return render(request, 'ai_app/dashboard.html', context)


def wizard_view(request):
    """
    Tax Wizard sayfası
    """
    return render(request, 'ai_app/wizard.html')


def generate_report_view(request):
    """
    PDF rapor oluşturma endpoint'i
    """
    if request.method == 'POST':
        try:
            import json
            data = json.loads(request.body)
            
            # Burada PDF oluşturma işlemi yapılacak
            # Şimdilik mock response dönüyoruz
            
            logger.info(f"Report generation request: {data}")
            
            # Mock PDF content
            from django.http import HttpResponse
            response = HttpResponse(content_type='application/pdf')
            response['Content-Disposition'] = f'attachment; filename="{data.get("company", "company")}_vergi_raporu.pdf"'
            
            # Gerçek uygulamada burada PDF oluşturulacak
            response.write(b'%PDF-1.4 Mock PDF Content')
            
            return response
            
        except Exception as e:
            logger.error(f"Report generation error: {str(e)}")
            return JsonResponse({'error': 'Rapor oluşturulamadı'}, status=500)
    
    return JsonResponse({'error': 'Sadece POST istekleri kabul edilir'}, status=405)
