#!/usr/bin/env python3
"""Analise reproduzivel da campanha LeaderboardCoup, so biblioteca padrao.
Uso: python3 analise/reproduzir.py
Le data/campanha.csv e imprime participacao e media por recipiente.
Instalacoes reais nao publicadas ficam null, nunca zero inventado."""
import csv, json, pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
linhas = list(csv.DictReader(open(raiz / "data" / "campanha.csv", encoding="utf-8")))
total = sum(int(l["skills"]) for l in linhas)
saida = {"total_origens": total, "total_divulgado": "cerca de 9100", "instalacoes_reais": None,
         "origens": [{"origem": l["origem"], "skills": int(l["skills"]),
                      "participacao_pct": round(int(l["skills"]) / total * 100, 1),
                      "media_por_recipiente": round(int(l["skills"]) / int(l["recipientes"]), 1),
                      "fonte": l["fonte"], "data": l["data"]} for l in linhas]}
print(json.dumps(saida, ensure_ascii=False, indent=2))
