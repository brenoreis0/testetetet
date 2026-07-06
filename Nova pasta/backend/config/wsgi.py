import os
from django.core.wsgi import get_wsgi_application

# Certifique-se de que o caminho 'config.settings' está correto
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

application = get_wsgi_application()