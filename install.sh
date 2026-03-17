#!/usr/bin/env bash
set -e

echo "==> Installing removebanana CLI"

# Check for node
if ! command -v node &>/dev/null; then
  echo "Error: Node.js is required but not installed."
  echo "Install it from https://nodejs.org or via your package manager."
  exit 1
fi

# Check for npm
if ! command -v npm &>/dev/null; then
  echo "Error: npm is required but not installed."
  exit 1
fi

# Install globally using npm (standard Node.js CLI installation)
npm install -g .

echo ""
echo "==> Installed successfully!"
echo "    Command: removebanana <image.png>"
