# changes the checked-out app on the runner only, to measure a deeper look
set -e
f=app/engines/adam3/adam-method.js
case $1 in
  deep4) sed -i 's/const v = deep(pos, 2, best - 1, worst, 3, end);/const v = deep(pos, 3, best - 1, worst, 3, end);/' $f; grep -q 'deep(pos, 3, best - 1' $f ;;
  full3) sed -i 's/if (n == 1 \&\& !check) {/if (n == 0 \&\& !check) {/' app/engines/adam3/wasm/adam-method.c; grep -q 'n == 0 && !check' app/engines/adam3/wasm/adam-method.c
         command -v wasm-ld >/dev/null || { sudo apt-get update -qq && sudo apt-get install -y -qq lld clang >/dev/null; }
         sh app/engines/adam3/wasm/build.sh ;;
esac
sed -i 's/(S.lookMs || 30000)/(S.lookMs || 60000)/' $f
