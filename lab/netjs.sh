#!/bin/sh
# netjs.sh net.bin out.js
{ printf '/* The learned judgement of Adam 2.0: made by lab/train.c from games of Adam against himself and open evaluations. Do not edit. */\n(function (root) { root.ADAM_NET = "'; base64 -w0 "$1"; printf '"; })(typeof self !== "undefined" ? self : this);\n'; } > "$2"
