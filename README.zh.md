# tree-sitter-lammps-data

[English](README.md) | [中文](README.zh.md)

[LAMMPS](https://www.lammps.org/) 分子动力学数据文件的 [Tree-sitter](https://tree-sitter.github.io/) 语法解析器。

LAMMPS 数据文件用于描述分子动力学模拟系统——包括原子、键、键角、二面角、力场系数等。本解析器为支持 tree-sitter 的编辑器和工具提供 `.data` 和 `.lmp` 文件的语法高亮与结构化解析能力。

## 特性

- 完整的 LAMMPS 数据文件格式语法
- 语法高亮：段落关键词、头部字段、数字、字符串、注释
- 支持整数和浮点数格式（含科学计数法）
- 引号字符独立节点便于括号匹配
- 通过 `tree-sitter-language` 提供 Rust 绑定

## 文件类型

| 扩展名 | 作用域 |
|--------|--------|
| `.data` | `source.lammps-data` |
| `.lmp`  | `source.lammps-data` |

## 安装

### Neovim

```lua
-- 使用 nvim-treesitter（手动注册解析器）
local parser_config = require("nvim-treesitter.parsers").get_parser_configs()
parser_config.lammps_data = {
  install_info = {
    url = "https://github.com/ECHOUniverse/tree-sitter-lammps-data",
    files = { "src/parser.c", "src/scanner.c" },
    branch = "main",
  },
  filetype = "lammps-data",
}

-- 关联 .data 和 .lmp 文件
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

## 用法示例

对于如下 LAMMPS 数据文件：

```
Masses

1 12.01
2 1.008

Atoms # full

1 1 1 -0.5 2.0 2.0 2.0
```

解析器生成的 CST（具体语法树）中包含 `data_file`、`data_line`、`number`、`identifier`、`string` 和 `comment` 等节点。

## 开发

```bash
# 安装 tree-sitter CLI
npm install

# 从语法定义生成解析器
npx tree-sitter generate

# 运行测试
npx tree-sitter test
```

## 许可证

MIT
