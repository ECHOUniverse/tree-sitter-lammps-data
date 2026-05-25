// LAMMPS data file grammar for tree-sitter
// https://docs.lammps.org/read_data.html

module.exports = grammar({
  name: 'lammps_data',

  extras: $ => [
    $.comment,
    /[ \t\f\r]/,
  ],

  externals: $ => [$._newline],

  word: $ => $.identifier,

  rules: {
    data_file: $ => repeat(choice(
      seq($.data_line, $._newline),
      $._newline,
    )),

    data_line: $ => seq(
      repeat1(choice($.number, $.string, $.identifier)),
      optional($.comment),
    ),

    number: $ => choice($.float, $.int),

    int: _ => token(seq(optional('-'), /[0-9]+/)),

    float: _ => {
      const digits = /[0-9]+/;
      const exponent = /[eE][+\-]?[0-9]+/;
      return token(seq(
        optional('-'),
        choice(
          seq(digits, '.', optional(digits), optional(exponent)),
          seq(optional(digits), '.', digits, optional(exponent)),
          seq(digits, exponent),
        ),
      ));
    },

    string: $ => seq('"', alias(/[^"\n]*/, $.string_content), '"'),
    identifier: _ => /[a-zA-Z_\/][a-zA-Z0-9_\/]*/,
    comment: _ => token(seq('#', /[^\n]*/)),
  },
});
