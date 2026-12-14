-- Cadangan struktur dan data awal database katalog_buku (Pertemuan 1)
CREATE DATABASE IF NOT EXISTS katalog_buku
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_general_ci;

USE katalog_buku;

CREATE TABLE IF NOT EXISTS kategori (
  id INT NOT NULL AUTO_INCREMENT,
  nama VARCHAR(50) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_kategori_nama (nama)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS buku (
  id INT NOT NULL AUTO_INCREMENT,
  judul VARCHAR(150) NOT NULL,
  penulis VARCHAR(100) NOT NULL,
  tahun INT NOT NULL,
  harga DECIMAL(10,2) NOT NULL,
  stok INT NOT NULL DEFAULT 0,
  kategori_id INT NOT NULL,
  PRIMARY KEY (id),
  KEY idx_buku_kategori (kategori_id),
  CONSTRAINT fk_buku_kategori
    FOREIGN KEY (kategori_id) REFERENCES kategori (id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE=InnoDB;

INSERT INTO kategori (nama) VALUES
  ('Novel'),
  ('Pemrograman'),
  ('Sains'),
  ('Komik');

INSERT INTO buku (judul, penulis, tahun, harga, kategori_id) VALUES
  ('Laskar Pelangi', 'Andrea Hirata', 2005, 85000.00, 1),
  ('Bumi Manusia', 'Pramoedya Ananta Toer', 1980, 120000.00, 1),
  ('Clean Code', 'Robert C. Martin', 2008, 450000.00, 2),
  ('Belajar JavaScript Dasar', 'Tim Java Computer', 2024, 75500.50, 2),
  ('Kosmos', 'Carl Sagan', 1980, 150000.00, 3),
  ('Sapiens', 'Yuval Noah Harari', 2011, 135000.00, 3);
