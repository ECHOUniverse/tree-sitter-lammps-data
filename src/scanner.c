#include "tree_sitter/alloc.h"
#include "tree_sitter/parser.h"
#include <stdbool.h>

void *tree_sitter_lammps_data_external_scanner_create(void) { return NULL; }
void tree_sitter_lammps_data_external_scanner_destroy(void *p) { (void)p; }
unsigned tree_sitter_lammps_data_external_scanner_serialize(void *p, char *b) { (void)p; (void)b; return 0; }
void tree_sitter_lammps_data_external_scanner_deserialize(void *p, const char *b, unsigned n) { (void)p; (void)b; (void)n; }

bool tree_sitter_lammps_data_external_scanner_scan(void *payload, TSLexer *lexer, const bool *valid_symbols) {
  (void)payload;
  if (!valid_symbols[0]) return false;
  if (lexer->lookahead == '\n') { lexer->advance(lexer, false); lexer->result_symbol = 0; return true; }
  if (lexer->eof(lexer)) { lexer->result_symbol = 0; return true; }
  return false;
}
