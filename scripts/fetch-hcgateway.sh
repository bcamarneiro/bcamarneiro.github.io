#!/bin/sh
# camarneiro.com/HCGateway/ is the docs folder of another repository. GitHub Pages serves it by itself;
# on Vercel it is copied in at build time. If this fails the build fails and the live version stays.
set -e
tmp=$(mktemp -d)
git clone -q --depth 1 --filter=blob:none --sparse https://github.com/bcamarneiro/HCGateway.git "$tmp"
git -C "$tmp" sparse-checkout set docs
test -s "$tmp/docs/index.html"
mkdir -p dist/HCGateway
cp -R "$tmp/docs/." dist/HCGateway/
