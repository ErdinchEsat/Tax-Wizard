from django.urls import path
from . import views
from .api.health import HealthCheckView

app_name = 'ai_app'

urlpatterns = [
    path('', views.login_view, name='login'),
    path('login/', views.login_view, name='login'),
    path('dashboard/', views.dashboard_view, name='dashboard'),
    path('wizard/', views.wizard_view, name='wizard'),
    path('generate-report/', views.generate_report_view, name='generate_report'),

    # API
    path('api/health', HealthCheckView.as_view(), name='api_health'),
    # Removed api/analyze/ - now handled by analysis app
]
