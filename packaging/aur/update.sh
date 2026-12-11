#!/bin/sh
# Sets the three AUR packages to a release: pkgver, pkgrel=1, the SHA-256 of each zip, and .SRCINFO.
#
#   packaging/aur/update.sh 1.001
#
# .SRCINFO comes from `makepkg --printsrcinfo`. Without makepkg (for example on macOS), the script runs it in
# Docker, in archlinux:latest.
set -eu

version="${1:?Usage: $0 <version>, for example 1.001}"
version="${version#v}"
here=$(cd "$(dirname "$0")" && pwd)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

sha256() {
  if command -v sha256sum >/dev/null; then sha256sum "$1"; else shasum -a 256 "$1"; fi | cut -d ' ' -f 1
}

for pkg in ttf-openmono ttf-openmono-kinky ttf-openmono-nerd; do
  build="$here/$pkg/PKGBUILD"
  family=$(sed -n 's/^_family=//p' "$build")
  file="$work/$family-$version.zip"
  curl -fsSL -o "$file" "https://github.com/anomalyco/openmono/releases/download/v$version/$family-$version.zip"
  sha=$(sha256 "$file")
  sed -i.bak \
    -e "s/^pkgver=.*/pkgver=$version/" \
    -e "s/^pkgrel=.*/pkgrel=1/" \
    -e "s/^sha256sums=.*/sha256sums=('$sha')/" \
    "$build"
  rm -f "$build.bak"
  echo "$pkg: $version, sha256 $sha"
done

if command -v makepkg >/dev/null; then
  for pkg in ttf-openmono ttf-openmono-kinky ttf-openmono-nerd; do
    (cd "$here/$pkg" && makepkg --printsrcinfo > .SRCINFO)
  done
else
  docker run --rm --platform linux/amd64 -v "$here:/aur" archlinux:latest sh -c '
    useradd -m builder
    for pkg in ttf-openmono ttf-openmono-kinky ttf-openmono-nerd; do
      cp -r /aur/$pkg /tmp/$pkg && chown -R builder /tmp/$pkg
      su builder -c "cd /tmp/$pkg && makepkg --printsrcinfo" > /aur/$pkg/.SRCINFO
    done'
fi
echo "Wrote .SRCINFO for each package."
