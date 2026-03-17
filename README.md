# removebanana-cli

A command-line tool to remove invisible AI watermarks from Google Gemini-generated images.

Built on top of [RemoveBanana](https://github.com/removebanana/removebanana) — uses reverse alpha blending mathematics to recover original pixels with no quality loss.

## Supported sources

- Google Gemini
- Imagen 2 / Imagen 3

## Usage

```bash
removebanana image.png
```

This outputs `watermarkfree-image.png` in the same directory.

```bash
removebanana --help
removebanana --version
```

## Installation

See [INSTALL.md](INSTALL.md) for detailed instructions.

**Quick start:**

```bash
git clone https://github.com/jdenoy/removebanana-cli.git
cd removebanana-cli
./install.sh
```

Requires [Node.js](https://nodejs.org) (v18+).

## Uninstall

```bash
npm uninstall -g removebanana-cli
```

## License

[MIT](LICENSE)

## Credits

Powered by [RemoveBanana](https://github.com/removebanana/removebanana) — Free AI Watermark Remover.
