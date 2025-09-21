from django.urls import path
from .views import AnalyzeView, GenerateReportView, GenerateTaxPaymentTableView, GenerateGuidanceReportView

urlpatterns = [
    path('analyze/', AnalyzeView.as_view(), name='analyze'),
    path('generate-report/', GenerateReportView.as_view(), name='generate_report'),
    path('generate-tax-payment/', GenerateTaxPaymentTableView.as_view(), name='generate_tax_payment'),
    path('generate-guidance/', GenerateGuidanceReportView.as_view(), name='generate_guidance'),
]
