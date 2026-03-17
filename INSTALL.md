# Installation

## Prerequisites

- [Node.js](https://nodejs.org) v18 or later
- npm (included with Node.js)

## Install from source

```bash
git clone https://github.com/jdenoy/removebanana-cli.git
cd removebanana-cli
./install.sh
```

The install script runs `npm install -g .`, which:
1. Downloads all dependencies from the npm registry
2. Installs the `removebanana` command globally

## Manual install

If you prefer not to use the script:

```bash
git clone https://github.com/jdenoy/removebanana-cli.git
cd removebanana-cli
npm install -g .
```

## Verify installation

```bash
removebanana --version
```

## Uninstall

```bash
npm uninstall -g removebanana-cli
```

## Troubleshooting

### Permission denied on `npm install -g`

On macOS/Linux, if npm's global directory requires root access:

```bash
sudo npm install -g .
```

Or configure npm to use a user-writable directory:

```bash
npm config set prefix ~/.npm-global
export PATH="$HOME/.npm-global/bin:$PATH"
```

Add the `export` line to your `~/.zshrc` or `~/.bashrc` to make it permanent.

### `canvas` build errors

The `canvas` package requires native build tools. If installation fails:

**macOS:**
```bash
xcode-select --install
brew install pkg-config cairo pango libpng jpeg giflib librsvg
```

**Ubuntu/Debian:**
```bash
sudo apt install build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev
```

See the [canvas installation guide](https://github.com/Automattic/node-canvas#compiling) for other platforms.
