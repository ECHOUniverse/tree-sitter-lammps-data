; LAMMPS data file syntax highlighting
; Section keywords (single word, Capitalized)
((identifier) @keyword
  (#match? @keyword "^(Masses|Atoms|Bonds|Angles|Dihedrals|Impropers|Velocities|Ellipsoids|Lines|Triangles|Bodies)$"))

; Multi-word section keywords — first word
((identifier) @keyword
  (#match? @keyword "^(Pair|PairIJ|Bond|Angle|Dihedral|Improper|BondBond|BondAngle|MiddleBondTorsion|EndBondTorsion|AngleTorsion|AngleAngleTorsion|BondBond13|AngleAngle|Atom|Bond|Angle|Dihedral|Improper)$"))

; Multi-word section keywords — following words
((identifier) @keyword
  (#match? @keyword "^(Coeffs|Labels|Types|Torsion|per|atom|Coefs)$"))

; Header count keywords
((identifier) @keyword
  (#match? @keyword "^(atoms|bonds|angles|dihedrals|impropers|ellipsoids|lines|triangles|bodies|types|xlo|xhi|ylo|yhi|zlo|zhi|xy|xz|yz|extra|special|bond|angle|dihedral|improper|atom)$"))

[
  (int)
  (float)
] @number

(string) @string

(comment) @comment
