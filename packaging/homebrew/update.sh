#!/bin/sh
# Writes the three Homebrew casks in Casks/ for a release, from its zip files.
#
#   packaging/homebrew/update.sh 1.001
#
# It downloads each zip, takes its SHA-256 and lists its TTF files.
set -eu

version="${1:?Usage: $0 <version>, for example 1.001}"
version="${version#v}"
here=$(cd "$(dirname "$0")" && pwd)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir -p "$here/Casks"

# token, zip name, family name, description
write() {
  token=$1 zip=$2 name=$3 desc=$4
  file="$work/$zip-$version.zip"
  curl -fsSL -o "$file" "https://github.com/anomalyco/openmono/releases/download/v$version/$zip-$version.zip"
  sha=$(shasum -a 256 "$file" | cut -d ' ' -f 1)
  fonts=$(unzip -Z1 "$file" | grep "^$zip-$version/ttf/.*\.ttf\$" | sed "s|^$zip-$version/|$zip-#{version}/|" | LC_ALL=C sort)
  if [ -z "$fonts" ]; then
    echo "$zip-$version.zip has no TTF files." >&2
    exit 1
  fi
  {
    echo "cask \"$token\" do"
    echo "  version \"$version\""
    echo "  sha256 \"$sha\""
    echo
    echo "  url \"https://github.com/anomalyco/openmono/releases/download/v#{version}/$zip-#{version}.zip\""
    echo "  name \"$name\""
    echo "  desc \"$desc\""
    echo "  homepage \"https://openmono.com/\""
    echo
    echo "  livecheck do"
    echo "    url :url"
    echo "    strategy :github_latest"
    echo "  end"
    echo
    echo "$fonts" | sed 's/^/  font "/; s/$/"/'
    echo
    echo "  zap :not_required"
    echo "end"
  } > "$here/Casks/$token.rb"
  echo "Casks/$token.rb: $(echo "$fonts" | wc -l | tr -d ' ') fonts, sha256 $sha"
}

write font-openmono OpenMono "OpenMono" "Monospace family for code and terminals"
write font-openmono-kinky OpenMonoKinky "OpenMono Kinky" "OpenMono with eleven alternate letters as the defaults"
write font-openmono-nerd OpenMonoNerd "OpenMono Nerd" "OpenMono with Nerd Fonts icons, one cell wide, for terminals"
