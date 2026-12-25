#!/bin/bash
# Baseline: what do the rules on top of the calculation cost, at about equal time?
S=$1; A=app/engines/adam2
if [ $S -lt 10 ]; then METHOD=engine TSCALE=0.25 SEARCH_MS=2400 SHARD=$S OUT=out/engine-$S.json node $A/tools/match_adam.js $A search:$A 60 3 4 2>/dev/null | tail -1
else METHOD=course TSCALE=0.1 SEARCH_MS=9000 SHARD=$((S-10)) OUT=out/course-$S.json node $A/tools/match_adam.js $A search:$A 60 3 4 2>/dev/null | tail -1; fi
