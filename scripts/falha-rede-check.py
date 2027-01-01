#!/usr/bin/env python3
"""Injecao de falha de rede repetivel do painel da campanha (A132).

O painel em si nao busca rede (CSP connect-src none), mas a
conferencia das fontes e dos links da vitrine depende de rede. Este
verificador sobe um servidor local descartavel e simula latencia,
corte de conexao e timeout nas rotas que imitam a fonte JFrog e o
ranking, provando o comportamento esperado de quem confere:

* latencia dentro do limite ainda entrega o CSV da campanha;
* corte de conexao e superado com retry limitado;
* fonte lenta estoura no timeout declarado, sem travar;
* esgotadas as tentativas, a falha e visivel e nomeada, nunca
  sucesso silencioso com dado velho fingindo frescor.

Uso: python3 scripts/falha-rede-check.py
Sai com codigo 1 se qualquer comportamento divergir do esperado.
"""

from __future__ import annotations

import http.server
import socket
import sys
import threading
import time
import urllib.error
import urllib.request

TENTATIVAS_MAX = 3
CSV_MINIMO = b"origem,canal,skills,recipientes,fonte,data\n"


class FonteIndisponivel(RuntimeError):
    """Degradacao visivel: a fonte nao respondeu e isso e dito."""


class FonteSimulada(http.server.BaseHTTPRequestHandler):
    cortes_restantes = 2

    def log_message(self, *args):
        pass

    def do_GET(self):
        if self.path == "/campanha.csv":
            time.sleep(0.4)  # toxic de latencia simulado
            corpo = CSV_MINIMO
        elif self.path == "/ranking":
            if FonteSimulada.cortes_restantes > 0:
                FonteSimulada.cortes_restantes -= 1
                self.connection.shutdown(socket.SHUT_RDWR)
                self.connection.close()
                return
            corpo = b"ranking apos corte"
        elif self.path == "/fonte-lenta":
            time.sleep(3)  # alem do timeout declarado de quem confere
            corpo = b"tarde demais"
        else:
            self.send_response(404)
            self.end_headers()
            return
        self.send_response(200)
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)


def buscar_fonte(url: str, timeout: float) -> bytes:
    """Retry com limite; esgotado o limite, falha visivel nomeada."""
    if not url.startswith("http://127.0.0.1:"):
        raise FonteIndisponivel(f"URL fora da allowlist local: {url}")
    ultimo_erro: Exception | None = None
    for tentativa in range(1, TENTATIVAS_MAX + 1):
        # Abridor restrito a HTTP: file:// e impossivel por construcao.
        abridor = urllib.request.OpenerDirector()
        abridor.add_handler(urllib.request.HTTPHandler())
        abridor.add_handler(urllib.request.HTTPDefaultErrorHandler())
        abridor.add_handler(urllib.request.HTTPErrorProcessor())
        try:
            with abridor.open(url, timeout=timeout) as resp:
                return resp.read()
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as erro:
            ultimo_erro = erro
            if tentativa < TENTATIVAS_MAX:
                time.sleep(0.1 * tentativa)
    raise FonteIndisponivel(
        f"fonte sem resposta apos {TENTATIVAS_MAX} tentativas: {ultimo_erro}"
    )


def main() -> int:
    servidor = http.server.ThreadingHTTPServer(("127.0.0.1", 0), FonteSimulada)
    porta = servidor.server_address[1]
    fio = threading.Thread(target=servidor.serve_forever, daemon=True)
    fio.start()
    base = f"http://127.0.0.1:{porta}"
    falhas = []
    try:
        if not buscar_fonte(base + "/campanha.csv", timeout=2).startswith(b"origem,"):
            falhas.append("latencia dentro do limite nao entregou o CSV")
        if b"apos corte" not in buscar_fonte(base + "/ranking", timeout=2):
            falhas.append("corte de conexao nao foi superado pelo retry limitado")
        inicio = time.monotonic()
        try:
            buscar_fonte(base + "/fonte-lenta", timeout=0.5)
            falhas.append("timeout nao estourou: fonte lenta foi aceita")
        except FonteIndisponivel:
            if time.monotonic() - inicio > 5:
                falhas.append("timeout demorou demais para falhar visivel")
    finally:
        servidor.shutdown()
        servidor.server_close()
    if falhas:
        for falha in falhas:
            print("ERRO: " + falha)
        print("REPROVADO: injecao de falha de rede divergiu do esperado.")
        return 1
    print(
        "APROVADO: simula latencia, corte e timeout na fonte; retry "
        "limitado e degradacao visivel provados."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
