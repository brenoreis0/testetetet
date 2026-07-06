import os
import sys
from pathlib import Path

def main():
    BASE_DIR = Path(__file__).resolve().parent
    sys.path.append(str(BASE_DIR)) # Adiciona a pasta backend
    sys.path.append(str(BASE_DIR.parent)) # Adiciona a "Nova pasta" (para achar as apps)

    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    # ... resto do código
    
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django..."
        ) from exc
    execute_from_command_line(sys.argv)

if __name__ == '__main__':
    main()