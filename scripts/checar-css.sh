#!/bin/sh
# Confere, antes de publicar, se index.html e fotos.html usam a mesma versão
# do style.css (o "?v=" que força os navegadores a baixar o CSS novo).
# Também avisa se o style.css mudou desde o último commit sem a versão mudar.
#
# Uso, na pasta do projeto (Git Bash no Windows, ou terminal no Mac/Linux):
#   sh scripts/checar-css.sh

cd "$(dirname "$0")/.." || exit 1

versao() {
  grep -o 'style\.css?v=[0-9]*' "$1" | head -n 1 | sed 's/.*v=//'
}

v_index=$(versao index.html)
v_fotos=$(versao fotos.html)

if [ -z "$v_index" ] || [ -z "$v_fotos" ]; then
  echo "ERRO: não achei 'style.css?v=' em index.html ou fotos.html."
  exit 1
fi

if [ "$v_index" != "$v_fotos" ]; then
  echo "ERRO: versões diferentes do CSS: index.html usa v=$v_index e fotos.html usa v=$v_fotos."
  exit 1
fi

# Se o CSS mudou em relação ao último commit, a versão também deveria mudar
if command -v git >/dev/null 2>&1 && git rev-parse --verify -q HEAD >/dev/null 2>&1; then
  if ! git diff --quiet HEAD -- assets/css/style.css; then
    v_antiga=$(git show HEAD:index.html | grep -o 'style\.css?v=[0-9]*' | head -n 1 | sed 's/.*v=//')
    if [ "$v_antiga" = "$v_index" ]; then
      echo "AVISO: o style.css mudou desde o último commit, mas a versão continua v=$v_index."
      echo "       Aumente o número nas duas páginas."
      exit 1
    fi
  fi
fi

echo "OK: as duas páginas usam style.css?v=$v_index."
