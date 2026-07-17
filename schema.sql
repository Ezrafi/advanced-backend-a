-- =====================================================
-- DATABASE SCHEMA: Edu Course
-- DBMS: PostgreSQL (Docker - container: enrollment_db, db: enrollmentdb)
-- Primary Key: SERIAL (auto increment)
-- Status/Tipe: VARCHAR + CHECK constraint (bukan native ENUM)
-- =====================================================

-- =====================================================
-- TRIGGER FUNCTION: auto-update kolom updated_at
-- Dipakai di tabel yang punya kolom updated_at
-- =====================================================
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 1. USER
-- =====================================================
CREATE TABLE "user" (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    foto_profil VARCHAR(255),
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER trg_user_updated_at
BEFORE UPDATE ON "user"
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

-- =====================================================
-- 2. TUTOR
-- =====================================================
CREATE TABLE tutor (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    bio TEXT,
    foto VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER trg_tutor_updated_at
BEFORE UPDATE ON tutor
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

-- =====================================================
-- 3. KATEGORI_KELAS
-- =====================================================
CREATE TABLE kategori_kelas (
    id SERIAL PRIMARY KEY,
    nama_kategori VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 4. PRODUK_KELAS
-- =====================================================
CREATE TABLE produk_kelas (
    id SERIAL PRIMARY KEY,
    tutor_id INT NOT NULL REFERENCES tutor(id) ON DELETE CASCADE,
    kategori_id INT NOT NULL REFERENCES kategori_kelas(id) ON DELETE CASCADE,
    judul VARCHAR(150) NOT NULL,
    deskripsi TEXT,
    harga DECIMAL(10,2) NOT NULL DEFAULT 0,
    gambar VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER trg_produk_kelas_updated_at
BEFORE UPDATE ON produk_kelas
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

-- =====================================================
-- 5. MODUL_KELAS
-- =====================================================
CREATE TABLE modul_kelas (
    id SERIAL PRIMARY KEY,
    kelas_id INT NOT NULL REFERENCES produk_kelas(id) ON DELETE CASCADE,
    judul_modul VARCHAR(150) NOT NULL,
    urutan INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 6. MATERIAL
-- tipe dibatasi via CHECK, bukan native ENUM (lebih fleksibel)
-- =====================================================
CREATE TABLE material (
    id SERIAL PRIMARY KEY,
    modul_id INT NOT NULL REFERENCES modul_kelas(id) ON DELETE CASCADE,
    tipe VARCHAR(20) NOT NULL CHECK (tipe IN ('rangkuman', 'video', 'quiz')),
    judul VARCHAR(150) NOT NULL,
    konten_url VARCHAR(255),
    urutan INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 7. PRETEST
-- =====================================================
CREATE TABLE pretest (
    id SERIAL PRIMARY KEY,
    kelas_id INT NOT NULL REFERENCES produk_kelas(id) ON DELETE CASCADE,
    pertanyaan TEXT NOT NULL,
    pilihan_jawaban TEXT NOT NULL,
    kunci_jawaban VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 8. KELAS_SAYA (Enrollment)
-- =====================================================
CREATE TABLE kelas_saya (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    kelas_id INT NOT NULL REFERENCES produk_kelas(id) ON DELETE CASCADE,
    status_progress VARCHAR(20) NOT NULL DEFAULT 'belum_mulai'
        CHECK (status_progress IN ('belum_mulai', 'berjalan', 'selesai')),
    tanggal_mulai TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, kelas_id)
);

-- =====================================================
-- 9. ORDER
-- "order" pakai double quote karena reserved keyword di PostgreSQL
-- =====================================================
CREATE TABLE "order" (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    tanggal_order TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_harga DECIMAL(10,2) NOT NULL DEFAULT 0,
    status_order VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status_order IN ('pending', 'berhasil', 'gagal', 'dibatalkan'))
);

-- =====================================================
-- 10. ORDER_DETAIL
-- =====================================================
CREATE TABLE order_detail (
    id SERIAL PRIMARY KEY,
    order_id INT NOT NULL REFERENCES "order"(id) ON DELETE CASCADE,
    kelas_id INT NOT NULL REFERENCES produk_kelas(id) ON DELETE CASCADE,
    harga_satuan DECIMAL(10,2) NOT NULL
);

-- =====================================================
-- 11. PEMBAYARAN
-- =====================================================
CREATE TABLE pembayaran (
    id SERIAL PRIMARY KEY,
    order_id INT NOT NULL UNIQUE REFERENCES "order"(id) ON DELETE CASCADE,
    metode_bayar VARCHAR(50) NOT NULL,
    status_bayar VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status_bayar IN ('pending', 'lunas', 'gagal')),
    tanggal_bayar TIMESTAMP
);

-- =====================================================
-- 12. REVIEW
-- =====================================================
CREATE TABLE review (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    kelas_id INT NOT NULL REFERENCES produk_kelas(id) ON DELETE CASCADE,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    komentar TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, kelas_id)
);
