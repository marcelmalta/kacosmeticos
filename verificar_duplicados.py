#!/usr/bin/env python3
"""
Validador anti-duplicidade do catálogo KA Cosméticos (produtos.js).
Detecta produtos repetidos por:
  1. ID idêntico
  2. Link de afiliada Shopee repetido
  3. Mesmo arquivo/hash de imagem da Shopee (susercontent.com)
  4. Similaridade alta de título (Jaccard >= 0.78 sem stopwords)
"""
import re
import sys
import unicodedata
from pathlib import Path

STOPWORDS = {"de", "da", "do", "das", "dos", "para", "com", "sem", "em", "por", "e", "ou", "kit"}


def normalizar_tokens(texto: str) -> set[str]:
    nfkd = unicodedata.normalize("NFD", texto.lower())
    sem_acento = "".join(c for c in nfkd if not unicodedata.combining(c))
    limpo = re.sub(r"[^a-z0-9\s]", " ", sem_acento)
    return {t for t in limpo.split() if len(t) >= 2 and t not in STOPWORDS}


def assinatura_imagem(url: str) -> str:
    limpo = url.strip().lower().split("?")[0].split("@")[0]
    nome_arq = limpo.rsplit("/", 1)[-1]
    nome_arq = re.sub(r"_tn(?=\.|$)", "", nome_arq)
    nome_arq = re.sub(r"\.(webp|jpg|jpeg|png)$", "", nome_arq)
    return nome_arq if len(nome_arq) >= 10 else limpo


def verificar_catalogo(caminho: Path) -> int:
    conteudo = caminho.read_text(encoding="utf-8")
    blocos = re.findall(
        r'\{\s*id:\s*"([^"]+)"[\s\S]*?nome:\s*"([^"]+)"[\s\S]*?imagens:\s*\[\s*"([^"]+)"[\s\S]*?linkShopee:\s*"([^"]+)"',
        conteudo,
    )
    if not blocos:
        print("ERRO: Nenhum produto encontrado em produtos.js")
        return 1

    ids_vistos: dict[str, str] = {}
    links_vistos: dict[str, str] = {}
    imgs_vistas: dict[str, str] = {}
    aceitos: list[tuple[str, str, set[str]]] = []
    duplicados: list[str] = []

    for prod_id, nome, img, link in blocos:
        id_k = prod_id.strip().lower()
        link_k = link.strip().split("?")[0].rstrip("/").lower()
        img_k = assinatura_imagem(img)
        tokens = normalizar_tokens(nome)

        if id_k in ids_vistos:
            duplicados.append(f"ID duplicado '{id_k}': '{nome}' vs '{ids_vistos[id_k]}'")
            continue
        if link_k and link_k != "https://shopee.com.br" and link_k in links_vistos:
            duplicados.append(f"Link duplicado '{link_k}': '{nome}' vs '{links_vistos[link_k]}'")
            continue
        if img_k and img_k in imgs_vistas:
            duplicados.append(f"Imagem duplicada '{img_k}': '{nome}' vs '{imgs_vistas[img_k]}'")
            continue

        similar = None
        for prev_id, prev_nome, prev_tokens in aceitos:
            if len(tokens) >= 3 and len(prev_tokens) >= 3:
                uniao = len(tokens | prev_tokens)
                sim = len(tokens & prev_tokens) / uniao if uniao else 0.0
                if sim >= 0.78:
                    similar = (prev_id, prev_nome, sim)
                    break
        if similar:
            duplicados.append(
                f"Título equivalente ({similar[2]:.0%}): '{nome}' ({prod_id}) ~ '{similar[1]}' ({similar[0]})"
            )
            continue

        ids_vistos[id_k] = nome
        links_vistos[link_k] = nome
        imgs_vistas[img_k] = nome
        aceitos.append((prod_id, nome, tokens))

    print(f"Total analisado: {len(blocos)} produtos | Únicos válidos: {len(aceitos)} | Duplicados: {len(duplicados)}")
    if duplicados:
        for d in duplicados:
            print("  [DUPLICADO]", d)
        return 1
    print("OK: Nenhum produto duplicado encontrado!")
    return 0


if __name__ == "__main__":
    sys.exit(verificar_catalogo(Path(__file__).with_name("produtos.js")))
