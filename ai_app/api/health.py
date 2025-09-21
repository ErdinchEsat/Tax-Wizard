from rest_framework.response import Response
from rest_framework.views import APIView
from django.utils import timezone


class HealthCheckView(APIView):
    """
    Lightweight health probe endpoint.
    Returns static metadata plus current server time.
    """

    authentication_classes: list = []
    permission_classes: list = []

    def get(self, request):
        payload = {
            "status": "ok",
            "service": "tax_project",
            "timestamp": timezone.now().isoformat(),
            "version": "1.0.0",
        }
        return Response(payload)
