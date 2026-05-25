fn main() {
    let src_dir = std::path::Path::new("src");
    let mut c = cc::Build::new();
    c.include(src_dir);
    c.flag_if_supported("-Wno-unused-parameter");
    let sp = src_dir.join("scanner.c");
    if sp.exists() { c.file(&sp); println!("cargo:rerun-if-changed={}", sp.to_str().unwrap()); }
    let pp = src_dir.join("parser.c");
    c.file(&pp);
    println!("cargo:rerun-if-changed={}", pp.to_str().unwrap());
    c.compile("tree-sitter-lammps-data");
}
