from django.db import models


class Usuario(models.Model):
    nome = models.CharField(max_length=150)
    email = models.EmailField(unique=True)
    senha = models.CharField(max_length=128)
    data_cadastro = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'usuario'

    def __str__(self):
        return self.nome


class Perfil(models.Model):
    usuario = models.OneToOneField(
        Usuario,
        on_delete=models.CASCADE,
        related_name='perfil'
    )

    avatar = models.TextField(blank=True, null=True)
    banner = models.TextField(blank=True, null=True)
    biografia = models.TextField(blank=True, null=True)
    pais = models.CharField(max_length=100, blank=True, null=True)

    class Meta:
        db_table = 'perfil'

    def __str__(self):
        return f'Perfil de {self.usuario.nome}'


class Jogo(models.Model):
    nome = models.CharField(max_length=100)
    descricao = models.TextField(blank=True, null=True)
    total_servidores_publicos = models.IntegerField(default=0)
    servidores_online = models.IntegerField(default=0)

    class Meta:
        db_table = 'jogo'

    def __str__(self):
        return self.nome


class CategoriaServidor(models.Model):
    nome = models.CharField(max_length=100)
    icone = models.CharField(max_length=255, blank=True, null=True)

    class Meta:
        db_table = 'categoria_servidor'

    def __str__(self):
        return self.nome


class Plano(models.Model):
    nome = models.CharField(max_length=100)

    uso_ram = models.IntegerField()
    uso_armazenamento = models.IntegerField()
    uso_cpu = models.IntegerField()

    limite_jogadores = models.IntegerField()

    preco = models.DecimalField(max_digits=10, decimal_places=2)

    icone = models.CharField(max_length=255, blank=True, null=True)

    class Meta:
        db_table = 'plano'

    def __str__(self):
        return self.nome


class Servidor(models.Model):
    dono = models.ForeignKey(
        Usuario,
        on_delete=models.CASCADE,
        related_name='servidores'
    )

    plano = models.ForeignKey(
        Plano,
        on_delete=models.PROTECT,
        related_name='servidores'
    )

    jogo = models.ForeignKey(
        Jogo,
        on_delete=models.PROTECT,
        related_name='servidores'
    )

    categoria_servidor = models.ForeignKey(
        CategoriaServidor,
        on_delete=models.PROTECT,
        related_name='servidores'
    )

    nome = models.CharField(max_length=150)
    descricao = models.TextField(blank=True, null=True)

    avatar = models.TextField(blank=True, null=True)
    banner = models.TextField(blank=True, null=True)

    ip_servidor = models.CharField(max_length=100, blank=True, null=True)
    porta = models.IntegerField(blank=True, null=True)

    versao_jogo = models.CharField(max_length=50, blank=True, null=True)

    status_servidor = models.CharField(
        max_length=50,
        default='offline'
    )

    ping = models.IntegerField(default=0)

    jogadores_online = models.IntegerField(default=0)
    capacidade_jogadores = models.IntegerField(default=0)

    armazenamento_utilizado = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    armazenamento_maximo = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    link_discord = models.CharField(max_length=255, blank=True, null=True)
    link_reddit = models.CharField(max_length=255, blank=True, null=True)

    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'servidor'

    def __str__(self):
        return self.nome


class ConfiguracaoServidor(models.Model):
    servidor = models.OneToOneField(
        Servidor,
        on_delete=models.CASCADE,
        related_name='configuracao'
    )

    privacidade = models.CharField(
        max_length=50,
        default='publico'
    )

    permitir_divulgacao = models.BooleanField(default=True)
    exibir_na_pagina_inicial = models.BooleanField(default=True)

    atualizado_em = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'configuracao_servidor'

    def __str__(self):
        return f'Configuração de {self.servidor.nome}'


class JogadorServidor(models.Model):
    servidor = models.ForeignKey(
        Servidor,
        on_delete=models.CASCADE,
        related_name='jogadores'
    )

    nome = models.CharField(max_length=100)
    status = models.CharField(max_length=50, blank=True, null=True)
    ultimo_login = models.DateTimeField(blank=True, null=True)

    class Meta:
        db_table = 'jogador_servidor'

    def __str__(self):
        return self.nome


class ArquivoServidor(models.Model):
    servidor = models.ForeignKey(
        Servidor,
        on_delete=models.CASCADE,
        related_name='arquivos'
    )

    nome = models.CharField(max_length=150)
    caminho = models.TextField()
    tamanho_mb = models.DecimalField(max_digits=10, decimal_places=2)
    data_criacao = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'arquivo_servidor'

    def __str__(self):
        return self.nome


class LogServidor(models.Model):
    servidor = models.ForeignKey(
        Servidor,
        on_delete=models.CASCADE,
        related_name='logs'
    )

    usuario = models.ForeignKey(
        Usuario,
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='logs_servidor'
    )

    acao = models.CharField(max_length=100)
    descricao = models.TextField(blank=True, null=True)
    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'log_servidor'

    def __str__(self):
        return self.acao


class Notificacao(models.Model):
    usuario = models.ForeignKey(
        Usuario,
        on_delete=models.CASCADE,
        related_name='notificacoes'
    )

    titulo = models.CharField(max_length=150)
    descricao = models.TextField(blank=True, null=True)
    lida = models.BooleanField(default=False)
    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'notificacao'

    def __str__(self):
        return self.titulo


class Suporte(models.Model):
    usuario = models.ForeignKey(
        Usuario,
        on_delete=models.CASCADE,
        related_name='chamados_suporte'
    )

    assunto = models.CharField(max_length=150)
    mensagem = models.TextField()

    status = models.CharField(
        max_length=50,
        default='aberto'
    )

    criado_em = models.DateTimeField(auto_now_add=True)
    atualizado_em = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'suporte'

    def __str__(self):
        return self.assunto