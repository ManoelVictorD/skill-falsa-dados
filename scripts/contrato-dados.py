#!/usr/bin/env python3
"""Contrato de dados executavel da campanha LeaderboardCoup (A132).

Qualidade de dado provada por ferramenta, nao por mencao: este
contrato de dado le data/campanha.csv e reprova alto se a forma, o
volume ou o dominio mudarem sem revisao. E o mesmo CSV que
analise/reproduzir.py consome e que o painel exibe.

Uso: python3 scripts/contrato-dados.py
Sai com codigo 1 listando cada violacao do contrato.
"""

from __future__ import annotations

import csv
import datetime
import pathlib
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
CSV_CAMPANHA = RAIZ / "data" / "campanha.csv"

COLUNAS_ESPERADAS = ["origem", "canal", "skills", "recipientes", "fonte", "data"]
ORIGENS_ESPERADAS = {"surge.sh": "hospedagem", "repositorios -kit": "repositorio"}
TOTAL_ORIGENS_ESPERADO = 9105  # 3.778 + 5.327, soma das origens JFrog
FONTE_ESPERADA = "JFrog"


def validar(linhas: list[dict[str, str]]) -> list[str]:
    violacoes: list[str] = []
    if len(linhas) != len(ORIGENS_ESPERADAS):
        violacoes.append(
            f"volume: {len(linhas)} linhas, contrato espera {len(ORIGENS_ESPERADAS)} origens"
        )
    total = 0
    for linha in linhas:
        origem = linha.get("origem", "")
        if origem not in ORIGENS_ESPERADAS:
            violacoes.append(f"dominio: origem fora do contrato: {origem!r}")
            continue
        if linha.get("canal") != ORIGENS_ESPERADAS[origem]:
            violacoes.append(
                f"dominio: canal de {origem} e {linha.get('canal')!r}, "
                f"contrato espera {ORIGENS_ESPERADAS[origem]!r}"
            )
        for campo in ("skills", "recipientes"):
            try:
                valor = int(linha[campo])
            except (KeyError, TypeError, ValueError):
                violacoes.append(f"forma: {campo} de {origem} nao e inteiro: {linha.get(campo)!r}")
                continue
            if valor <= 0:
                violacoes.append(f"dominio: {campo} de {origem} deve ser positivo, veio {valor}")
            if campo == "skills":
                total += valor
        if linha.get("fonte") != FONTE_ESPERADA:
            violacoes.append(f"proveniencia: fonte de {origem} e {linha.get('fonte')!r}")
        try:
            datetime.date.fromisoformat(linha.get("data", ""))
        except ValueError:
            violacoes.append(f"forma: data de {origem} fora do ISO: {linha.get('data')!r}")
    if total != TOTAL_ORIGENS_ESPERADO:
        violacoes.append(
            f"volume: soma das origens {total}, contrato espera {TOTAL_ORIGENS_ESPERADO} "
            "(diferenca para o cerca de 9.100 divulgado e declarada, nao escondida)"
        )
    return violacoes


def main() -> int:
    with CSV_CAMPANHA.open(encoding="utf-8", newline="") as fh:
        leitor = csv.DictReader(fh)
        if leitor.fieldnames != COLUNAS_ESPERADAS:
            print(f"REPROVADO: colunas {leitor.fieldnames}, contrato espera {COLUNAS_ESPERADAS}")
            return 1
        linhas = list(leitor)
    violacoes = validar(linhas)
    if violacoes:
        for violacao in violacoes:
            print("VIOLACAO DO CONTRATO DE DADO: " + violacao)
        return 1
    print(
        "APROVADO: contrato de dado da campanha integro "
        f"({len(linhas)} origens, soma {TOTAL_ORIGENS_ESPERADO}, fonte {FONTE_ESPERADA} com data)."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
