from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser, SAFE_METHODS

from .models import (
    Usuario,
    Perfil,
    Jogo,
    CategoriaServidor,
    Plano,
    Servidor,
    ConfiguracaoServidor,
    JogadorServidor,
    ArquivoServidor,
    LogServidor,
    Notificacao,
    Suporte,
)

from .serializers import (
    UsuarioSerializer,
    PerfilSerializer,
    JogoSerializer,
    CategoriaServidorSerializer,
    PlanoSerializer,
    ServidorPublicoSerializer,
    ServidorPrivadoSerializer,
    ConfiguracaoServidorSerializer,
    JogadorServidorSerializer,
    ArquivoServidorSerializer,
    LogServidorSerializer,
    NotificacaoSerializer,
    SuporteSerializer,
)


class PublicReadAuthenticatedWriteMixin:
    """
    GET público.
    POST, PUT, PATCH e DELETE exigem login.
    """

    def get_permissions(self):
        if self.request.method in SAFE_METHODS:
            return [AllowAny()]

        return [IsAuthenticated()]


class AdminOnlyMixin:
    """
    Apenas administradores podem acessar.
    Use isso para dados sensíveis.
    """

    permission_classes = [IsAdminUser]


class UsuarioViewSet(viewsets.ModelViewSet):
    queryset = Usuario.objects.all()
    serializer_class = UsuarioSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]

        return [IsAdminUser()]


class PerfilViewSet(AdminOnlyMixin, viewsets.ModelViewSet):
    queryset = Perfil.objects.all()
    serializer_class = PerfilSerializer


class JogoViewSet(PublicReadAuthenticatedWriteMixin, viewsets.ModelViewSet):
    queryset = Jogo.objects.all()
    serializer_class = JogoSerializer


class CategoriaServidorViewSet(PublicReadAuthenticatedWriteMixin, viewsets.ModelViewSet):
    queryset = CategoriaServidor.objects.all()
    serializer_class = CategoriaServidorSerializer


class PlanoViewSet(PublicReadAuthenticatedWriteMixin, viewsets.ModelViewSet):
    queryset = Plano.objects.all()
    serializer_class = PlanoSerializer


class ServidorViewSet(viewsets.ModelViewSet):
    """
    GET:
    - Mostra apenas servidores públicos.
    - Usa serializer público.
    - Não mostra IP, porta, dono, plano nem armazenamento.

    POST, PUT, PATCH, DELETE:
    - Exigem login.
    - Usam serializer privado.
    """

    def get_queryset(self):
        queryset = Servidor.objects.select_related(
            'dono',
            'plano',
            'jogo',
            'categoria_servidor',
        )

        if self.request.method in SAFE_METHODS:
            return queryset.filter(
                configuracao__privacidade='publico',
                configuracao__exibir_na_pagina_inicial=True,
            )

        return queryset

    def get_serializer_class(self):
        if self.request.method in SAFE_METHODS:
            return ServidorPublicoSerializer

        return ServidorPrivadoSerializer

    def get_permissions(self):
        if self.request.method in SAFE_METHODS:
            return [AllowAny()]

        return [IsAuthenticated()]


class ConfiguracaoServidorViewSet(AdminOnlyMixin, viewsets.ModelViewSet):
    queryset = ConfiguracaoServidor.objects.all()
    serializer_class = ConfiguracaoServidorSerializer


class JogadorServidorViewSet(PublicReadAuthenticatedWriteMixin, viewsets.ModelViewSet):
    queryset = JogadorServidor.objects.all()
    serializer_class = JogadorServidorSerializer


class ArquivoServidorViewSet(AdminOnlyMixin, viewsets.ModelViewSet):
    queryset = ArquivoServidor.objects.all()
    serializer_class = ArquivoServidorSerializer


class LogServidorViewSet(AdminOnlyMixin, viewsets.ModelViewSet):
    queryset = LogServidor.objects.all()
    serializer_class = LogServidorSerializer


class NotificacaoViewSet(AdminOnlyMixin, viewsets.ModelViewSet):
    queryset = Notificacao.objects.all()
    serializer_class = NotificacaoSerializer


class SuporteViewSet(AdminOnlyMixin, viewsets.ModelViewSet):
    queryset = Suporte.objects.all()
    serializer_class = SuporteSerializer