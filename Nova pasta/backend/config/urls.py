from django.urls import path, include
from django.contrib import admin
from rest_framework.routers import DefaultRouter

from apps.usuarios.views import (  # <--- Mude para este caminho
    UsuarioViewSet,
    PerfilViewSet,
    JogoViewSet,
    CategoriaServidorViewSet,
    PlanoViewSet,
    ServidorViewSet,
    ConfiguracaoServidorViewSet,
    JogadorServidorViewSet,
    ArquivoServidorViewSet,
    LogServidorViewSet,
    NotificacaoViewSet,
    SuporteViewSet,
)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api-auth/", include("rest_framework.urls")),
]

router = DefaultRouter()

router.register(r'usuarios', UsuarioViewSet, basename='usuarios')
router.register(r'perfis', PerfilViewSet, basename='perfis')
router.register(r'jogos', JogoViewSet, basename='jogos')
router.register(r'categorias-servidor', CategoriaServidorViewSet, basename='categorias-servidor')
router.register(r'planos', PlanoViewSet, basename='planos')
router.register(r'servidores', ServidorViewSet, basename='servidores')
router.register(r'configuracoes-servidor', ConfiguracaoServidorViewSet, basename='configuracoes-servidor')
router.register(r'jogadores-servidor', JogadorServidorViewSet, basename='jogadores-servidor')
router.register(r'arquivos-servidor', ArquivoServidorViewSet, basename='arquivos-servidor')
router.register(r'logs-servidor', LogServidorViewSet, basename='logs-servidor')
router.register(r'notificacoes', NotificacaoViewSet, basename='notificacoes')
router.register(r'suportes', SuporteViewSet, basename='suportes')


urlpatterns = [
    path('', include(router.urls)),
]