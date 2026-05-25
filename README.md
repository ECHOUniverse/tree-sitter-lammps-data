# tree-sitter-lammps-data

[English](README.md) | [中文](README.zh.md)

[Tree-sitter](https://tree-sitter.github.io/) grammar for [LAMMPS](https://www.lammps.org/) molecular dynamics data files.

LAMMPS data files describe simulation systems — atoms, bonds, angles, dihedrals, force field coefficients, and more. This parser provides syntax highlighting and structural parsing for `.data` and `.lmp` files in editors and tools that support tree-sitter.

## Features

- Full grammar for LAMMPS data file format
- Syntax highlighting: section keywords, header fields, numbers, strings, comments
- Supports both integer and floating-point number formats (including scientific notation)
- Quotes exposed as separate nodes for bracket matching
- Rust bindings via `tree-sitter-language`

## File Types

| Extension | Scope |
|-----------|-------|
| `.data`   | `source.lammps-data` |
| `.lmp`    | `source.lammps-data` |

## Installation

### Neovim

```lua
-- With nvim-treesitter (manual parser registration)
local parser_config = require("nvim-treesitter.parsers").get_parser_configs()
parser_config.lammps_data = {
  install_info = {
    url = "https://github.com/ECHOUniverse/tree-sitter-lammps-data",
    files = { "src/parser.c", "src/scanner.c" },
    branch = "main",
  },
  filetype = "lammps-data",
}

-- Associate .data and .lmp files
vim.filetype.add({
  extension = {
    data = "lammps-data",
    lmp = "lammps-data",
  },
})
```

### Rust

```toml
[dependencies]
tree-sitter-lammps-data = "0.1"
```

```rust
use tree_sitter_lammps_data::LANGUAGE;

let mut parser = tree_sitter::Parser::new();
parser.set_language(&LANGUAGE.into())?;
```

## Usage

Given a LAMMPS data file:

```
Masses

1 12.01
2 1.008

Atoms # full

1 1 1 -0.5 2.0 2.0 2.0
```

The parser produces a CST (concrete syntax tree) with nodes for `data_file`, `data_line`, `number`, `identifier`, `string`, and `comment`.

## Development

```bash
# Install tree-sitter CLI
npm install

# Generate parser from grammar
npx tree-sitter generate

# Run tests
npx tree-sitter test
```

## License

MIT
