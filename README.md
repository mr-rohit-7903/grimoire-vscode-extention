# Grimoire VS Code Extension

This extension provides syntax highlighting for `.hex` Grimoire files.

## Features

- **Syntax Highlighting** for Grimoire keywords (`cast`, `look`, `shift`, `sustain`, `chant`, `spell`, `seal`)
- **Comment Support** (`#` line comments)
- **Operator Highlighting** (arithmetic, comparison, logical)
- **Number Recognition**
- **Auto-closing** brackets and parentheses

## Installation

### Option 1: Copy to VS Code Extensions Folder (Recommended)

1. Copy the `mylang-vscode-extension` folder to your VS Code extensions directory:
   - **Windows**: `C:\Users\<YourUsername>\.vscode\extensions\`
   - **macOS/Linux**: `~/.vscode/extensions/`

2. Rename it to `grimoire-1.0.0`

3. Reload VS Code (or press `Ctrl+Shift+P` → "Reload Window")

### Option 2: Install from Folder

1. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
2. Type "Developer: Install Extension from Location"
3. Select the `mylang-vscode-extension` folder

## Usage

Once installed, all `.hex` files will automatically receive syntax highlighting!

## Example

```hex
# This is a comment
mana = 100;
power = 50;

cast mana;
cast mana + power * 2;

chant (i = 1; i <= 10; i = i + 1) {
    cast i;
}
```
