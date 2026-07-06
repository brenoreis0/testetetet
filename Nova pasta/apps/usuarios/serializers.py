from rest_framework import serializers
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


class UsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuario
        fields = '__all__'
        extra_kwargs = {
            'senha': {'write_only': True}
        }


class PerfilSerializer(serializers.ModelSerializer):
    class Meta:
        model = Perfil
        fields = '__all__'


class JogoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Jogo
        fields = '__all__'


class CategoriaServidorSerializer(serializers.ModelSerializer):
    class Meta:
        model = CategoriaServidor
        fields = '__all__'


class PlanoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Plano
        fields = '__all__'


class ServidorPublicoSerializer(serializers.ModelSerializer):
    jogo_nome = serializers.CharField(source='jogo.nome', read_only=True)
    categoria_nome = serializers.CharField(source='categoria_servidor.nome', read_only=True)

    class Meta:
        model = Servidor
        fields = [
            'id',
            'nome',
            'descricao',
            'avatar',
            'banner',
            'jogo',
            'jogo_nome',
            'categoria_servidor',
            'categoria_nome',
            'versao_jogo',
            'status_servidor',
            'ping',
            'jogadores_online',
            'capacidade_jogadores',
            'link_discord',
            'link_reddit',
            'criado_em',
        ]
        read_only_fields = [
            'criado_em',
        ]


class ServidorPrivadoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Servidor
        fields = [
            'id',
            'dono',
            'plano',
            'jogo',
            'categoria_servidor',
            'nome',
            'descricao',
            'avatar',
            'banner',
            'ip_servidor',
            'porta',
            'versao_jogo',
            'status_servidor',
            'ping',
            'jogadores_online',
            'capacidade_jogadores',
            'armazenamento_utilizado',
            'armazenamento_maximo',
            'link_discord',
            'link_reddit',
            'criado_em',
        ]
        read_only_fields = [
            'criado_em',
        ]


class ConfiguracaoServidorSerializer(serializers.ModelSerializer):
    class Meta:
        model = ConfiguracaoServidor
        fields = '__all__'


class JogadorServidorSerializer(serializers.ModelSerializer):
    class Meta:
        model = JogadorServidor
        fields = '__all__'


class ArquivoServidorSerializer(serializers.ModelSerializer):
    class Meta:
        model = ArquivoServidor
        fields = '__all__'


class LogServidorSerializer(serializers.ModelSerializer):
    class Meta:
        model = LogServidor
        fields = '__all__'


class NotificacaoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notificacao
        fields = '__all__'


class SuporteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Suporte
        fields = '__all__'