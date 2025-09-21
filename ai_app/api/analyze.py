from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser

import os
import tempfile
import pdfplumber


class AnalyzePDFView(APIView):
    """
    POST /api/analyze/
    Accepts multipart/form-data with a "file" field containing a PDF.
    Saves the PDF temporarily, extracts text using pdfplumber, and returns JSON.
    """

    authentication_classes: list = []
    permission_classes: list = []
    parser_classes = (MultiPartParser, FormParser)

    def post(self, request):
        if "file" not in request.FILES:
            return Response({"error": "Missing 'file' in form-data"}, status=status.HTTP_400_BAD_REQUEST)

        uploaded_file = request.FILES["file"]

        # Basic validation
        if not uploaded_file.name.lower().endswith(".pdf") and uploaded_file.content_type != "application/pdf":
            return Response({"error": "Only PDF files are supported"}, status=status.HTTP_400_BAD_REQUEST)

        temp_path: str | None = None
        try:
            # Persist to a temp file to reliably pass a filesystem path to pdfplumber
            with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
                for chunk in uploaded_file.chunks():
                    tmp.write(chunk)
                temp_path = tmp.name

            # Extract text
            extracted_text_parts: list[str] = []
            with pdfplumber.open(temp_path) as pdf:
                for page in pdf.pages:
                    text = page.extract_text() or ""
                    if text:
                        extracted_text_parts.append(text)

            extracted_text: str = "\n\n".join(extracted_text_parts).strip()

            return Response({"text": extracted_text}, status=status.HTTP_200_OK)

        except Exception as exc:  # noqa: BLE001 - return structured error
            return Response({"error": "Failed to extract text from PDF", "detail": str(exc)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        finally:
            if temp_path and os.path.exists(temp_path):
                try:
                    os.remove(temp_path)
                except OSError:
                    pass
