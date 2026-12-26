set -e
command -v wasm-ld >/dev/null || { sudo apt-get update -qq && sudo apt-get install -y -qq lld clang >/dev/null; }
python3 -I lab/pz/variant.py $1
sh app/engines/adam3/wasm/build.sh
sed -i 's/(S.lookMs || 90000)/(S.lookMs || 180000)/' app/engines/adam3/adam-method.js
