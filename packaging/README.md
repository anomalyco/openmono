# Packaging

This folder has the package files for OpenMono, OpenMono Kinky and OpenMono
Nerd. Each package installs the TTF files from the zip files of a GitHub
release. Make the release first, then update the packages.

| Folder | What it is |
|-|-|
| [`homebrew/`](homebrew/) | The Homebrew casks: `font-openmono`, `font-openmono-kinky` and `font-openmono-nerd` |
| [`aur/`](aur/) | The Arch Linux packages: `ttf-openmono`, `ttf-openmono-kinky` and `ttf-openmono-nerd` |

## Homebrew

The casks are in `homebrew/Casks/`. The source of truth is the copy in
[Homebrew/homebrew-cask](https://github.com/Homebrew/homebrew-cask), in
`Casks/font/font-o/`. Keep the copies here the same.

### Publish the casks

Homebrew accepts a new cask only if the project is notable. The GitHub
repository must be at least 30 days old, and it must have enough stars,
forks or watchers. To check, run the audit in a local tap:

```sh
brew tap-new --no-git local/openmono-test
cp packaging/homebrew/Casks/*.rb "$(brew --repository local/openmono-test)/Casks/"
brew style local/openmono-test
brew audit --cask --new --online local/openmono-test/font-openmono
brew install --cask local/openmono-test/font-openmono-nerd
brew uninstall --cask local/openmono-test/font-openmono-nerd
brew untap local/openmono-test
```

Then open a pull request to Homebrew/homebrew-cask for each cask. For
example:

```sh
brew tap --force homebrew/cask
cd "$(brew --repository homebrew/cask)"
git switch -c font-openmono
cp <this repository>/packaging/homebrew/Casks/font-openmono.rb Casks/font/font-o/
git add Casks/font/font-o/font-openmono.rb
git commit -m "font-openmono 1.001 (new cask)"
gh pr create --repo Homebrew/homebrew-cask --fill
```

Use the pull request template of homebrew-cask, and send one cask in each
pull request.

### Update the casks

After the casks are in homebrew-cask, its autobump workflow updates them
when a new release is out. You can also update them yourself:

1. Run `packaging/homebrew/update.sh <version>`, for example
   `packaging/homebrew/update.sh 1.002`. The script downloads the three zip
   files and writes the casks again with the new version, the new SHA-256
   and the TTF files that each zip has.
2. Commit the changes here.
3. If autobump did not update a cask, run
   `brew bump-cask-pr --version <version> font-openmono`.
   If the list of files changed, open a pull request with the new cask
   file instead.

## Arch Linux (AUR)

The AUR packages are in `aur/`: `ttf-openmono`, `ttf-openmono-kinky` and
`ttf-openmono-nerd`. Each folder has a `PKGBUILD` and a `.SRCINFO`. The
packages install the TTF files to `/usr/share/fonts/<package>/` and the
license files to `/usr/share/licenses/<package>/`. OpenMono Nerd also
installs `NERD-FONTS.md` and the licenses of the icon sets.

### Test the packages

Build, check and install each package in a clean Arch Linux container. On
Apple silicon, keep `--platform linux/amd64`. Pacman's sandbox does not work
in an emulated container, so the first command turns it off.

```sh
docker run --rm -it --platform linux/amd64 -v "$PWD/packaging/aur:/aur:ro" archlinux:latest bash
sed -i '/^\[options\]/a DisableSandbox' /etc/pacman.conf
pacman -Syu --noconfirm --needed base-devel namcap fontconfig
useradd -m builder
cp -r /aur/ttf-openmono /home/builder/ && chown -R builder: /home/builder/ttf-openmono
cd /home/builder/ttf-openmono
su builder -c 'makepkg -s --noconfirm'
namcap PKGBUILD ./*.pkg.tar.zst
pacman -U --noconfirm ./*.pkg.tar.zst
fc-list | grep -i openmono
```

### Publish the packages

You need an [AUR account](https://aur.archlinux.org/register) with your SSH
public key. For each package, clone its AUR repository, copy the two files
and push. The first push makes the package.

```sh
git clone ssh://aur@aur.archlinux.org/ttf-openmono.git
cp packaging/aur/ttf-openmono/PKGBUILD packaging/aur/ttf-openmono/.SRCINFO ttf-openmono/
cd ttf-openmono
git add PKGBUILD .SRCINFO
git commit -m "ttf-openmono 1.001-1"
git push
```

Before the first push, set the `# Maintainer:` line in each `PKGBUILD` to
the AUR maintainer's name and email address.

### Update the packages

1. Run `packaging/aur/update.sh <version>`, for example
   `packaging/aur/update.sh 1.002`. The script sets `pkgver`, sets `pkgrel`
   to 1, puts the SHA-256 of each zip in `sha256sums` and writes `.SRCINFO`
   again. It uses `makepkg` if you have it, and Docker if you don't.
2. Test the packages.
3. Commit the changes here, then push each package to the AUR.

To change a package without a new release, increase `pkgrel` and run
`makepkg --printsrcinfo > .SRCINFO`.
