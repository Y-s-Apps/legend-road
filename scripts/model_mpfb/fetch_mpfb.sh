#!/bin/sh
# MPFB2 の素材（CC0）を取ってくる。コード（GPL）は使わない。出力：$MPFB_DIR（既定 ~/.cache/legend-road/mpfb2）
set -e
D="${MPFB_DIR:-$HOME/.cache/legend-road/mpfb2}"
if [ ! -d "$D/.git" ]; then mkdir -p "$(dirname "$D")"; git clone -q --depth 1 --filter=blob:none --sparse https://github.com/makehumancommunity/mpfb2.git "$D"; fi
cd "$D" && git sparse-checkout set src/mpfb/data/3dobjs src/mpfb/data/targets/macrodetails src/mpfb/data/rigs/standard src/mpfb/data/mesh_metadata src/mpfb/data/textures
echo "$D/src/mpfb/data"
