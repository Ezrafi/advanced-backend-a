# Edu Course - Backend API

Backend REST API untuk platform edukasi/kursus online. Dibangun dengan Express.js, PostgreSQL, dan Prisma ORM.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js v5
- **Database**: PostgreSQL
- **ORM**: Prisma v7
- **Auth**: JWT (JSON Web Token)
- **File Upload**: Multer
- **Email**: Nodemailer

## Fitur

- **Auth**: Register & Login dengan JWT
- **User**: CRUD user + upload foto profil
- **Kategori Kelas**: CRUD kategori kelas
- **Tutor**: CRUD data tutor
- **Produk Kelas**: CRUD produk kelas dengan filter & sorting
- **Modul Kelas**: CRUD modul per kelas
- **Material**: CRUD materi (rangkuman, video, quiz)
- **Pretest**: CRUD pretest per kelas
- **Kelas Saya**: Enroll & progress kelas
- **Order**: CRUD order
- **Order Detail**: Detail item order
- **Pembayaran**: CRUD pembayaran
- **Review**: Review & rating kelas

## Project Structure

```
advancedbe1a/
├── index.js                  # Entry point, Express app setup
├── prisma/
│   ├── schema.prisma         # Prisma schema (model & relasi)
│   └── migrations/
├── prisma.config.ts          # Prisma CLI config
├── schema.sql                # SQL schema (reference)
├── uploads/                  # Folder penyimpanan upload file
├── src/
│   ├── controllers/          # Request handler
│   ├── services/             # Business logic
│   ├── repositories/         # Database query (Prisma)
│   ├── middlewares/
│   │   ├── auth.js           # JWT auth middleware
│   │   └── upload.js         # Multer upload config
│   ├── router.js             # Semua route API
│   ├── prismaClient.js       # Prisma client singleton
│   └── utils/
│       └── ApiError.js       # Custom error class
├── .env                      # Environment variables
└── package.json
```

## Architecture

Menggunakan pola **Controller → Service → Repository**:

```
Request → Router → Controller → Service → Repository → Prisma → PostgreSQL
```

- **Controller**: Menerima request & response
- **Service**: Validasi data & business logic
- **Repository**: Query database via Prisma

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Konfigurasi `.env`

```env
PORT=3000
JWT_SECRET=your_jwt_secret_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
DATABASE_URL="postgresql://user:password@localhost:5432/dbname?schema=public"
```

### 3. Setup Database

```bash
npx prisma generate
npx prisma db pull
```

### 4. Jalankan Server

```bash
npm run dev
```

Server berjalan di `http://localhost:3000`

## API Endpoints

### Auth (Public)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register user baru |
| POST | `/auth/login` | Login & dapatkan JWT |

### User (Auth Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | Ambil semua user |
| GET | `/users/:id` | Ambil user by ID |
| PUT | `/users/:id` | Update user |
| DELETE | `/users/:id` | Hapus user |
| PATCH | `/api/users/:id/foto` | Upload foto profil |

### Kategori Kelas

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/kategori-kelas` | Ambil semua kategori |
| GET | `/kategori-kelas/:id` | Ambil kategori by ID |
| POST | `/kategori-kelas` | Tambah kategori |
| PUT | `/kategori-kelas/:id` | Update kategori |
| DELETE | `/kategori-kelas/:id` | Hapus kategori |

### Tutor

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tutors` | Ambil semua tutor |
| GET | `/tutors/:id` | Ambil tutor by ID |
| POST | `/tutors` | Tambah tutor |
| PUT | `/tutors/:id` | Update tutor |
| DELETE | `/tutors/:id` | Hapus tutor |

### Produk Kelas

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/produk-kelas` | Ambil semua produk kelas |
| GET | `/produk-kelas/:id` | Ambil produk kelas by ID |
| POST | `/produk-kelas` | Tambah produk kelas |
| PUT | `/produk-kelas/:id` | Update produk kelas |
| DELETE | `/produk-kelas/:id` | Hapus produk kelas |

### Modul Kelas

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/modul-kelas` | Ambil semua modul |
| GET | `/modul-kelas/:id` | Ambil modul by ID |
| POST | `/modul-kelas` | Tambah modul |
| PUT | `/modul-kelas/:id` | Update modul |
| DELETE | `/modul-kelas/:id` | Hapus modul |

### Material

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/material` | Ambil semua material |
| GET | `/material/:id` | Ambil material by ID |
| POST | `/material` | Tambah material |
| PUT | `/material/:id` | Update material |
| DELETE | `/material/:id` | Hapus material |

### Pretest

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/pretest` | Ambil semua pretest |
| GET | `/pretest/:id` | Ambil pretest by ID |
| POST | `/pretest` | Tambah pretest |
| PUT | `/pretest/:id` | Update pretest |
| DELETE | `/pretest/:id` | Hapus pretest |

### Kelas Saya (Auth Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/kelas-saya` | Ambil kelas saya |
| GET | `/kelas-saya/:id` | Ambil detail kelas saya |
| POST | `/kelas-saya` | Enroll kelas |
| PUT | `/kelas-saya/:id` | Update progress |
| DELETE | `/kelas-saya/:id` | Batalkan enroll |

### Order (Auth Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/orders` | Ambil semua order |
| GET | `/orders/:id` | Ambil order by ID |
| POST | `/orders` | Buat order |
| PUT | `/orders/:id` | Update order |
| DELETE | `/orders/:id` | Hapus order |

### Order Detail (Auth Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/order-detail` | Ambil semua order detail |
| GET | `/order-detail/:id` | Ambil order detail by ID |
| POST | `/order-detail` | Tambah order detail |
| PUT | `/order-detail/:id` | Update order detail |
| DELETE | `/order-detail/:id` | Hapus order detail |

### Pembayaran (Auth Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/pembayaran` | Ambil semua pembayaran |
| GET | `/pembayaran/:id` | Ambil pembayaran by ID |
| POST | `/pembayaran` | Tambah pembayaran |
| PUT | `/pembayaran/:id` | Update pembayaran |
| DELETE | `/pembayaran/:id` | Hapus pembayaran |

### Review

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/review` | Ambil semua review |
| GET | `/review/:id` | Ambil review by ID |
| POST | `/review` | Tambah review (Auth) |
| PUT | `/review/:id` | Update review (Auth) |
| DELETE | `/review/:id` | Hapus review (Auth) |

## Upload Foto Profil

- **Method**: PATCH
- **Endpoint**: `/api/users/:id/foto`
- **Header**: `Authorization: Bearer <token>`
- **Body**: Multipart Form → key `foto` (type File)
- **Format**: JPEG, PNG, WebP
- **Ukuran maksimal**: 2MB

## Database

Menggunakan PostgreSQL dengan Prisma ORM. Schema meliputi 12 tabel:

`user`, `tutor`, `kategori_kelas`, `produk_kelas`, `modul_kelas`, `material`, `pretest`, `kelas_saya`, `order`, `order_detail`, `pembayaran`, `review`
