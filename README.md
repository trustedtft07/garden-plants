# 🌿 Garden Plants Manager

Aplikasi CRUD sederhana untuk mengelola data tanaman kebun. Terdiri dari **Laravel REST API** sebagai backend dan **HTML/CSS/JS** murni sebagai frontend.

---

## 📁 Struktur Project

```
GardenPlants/
├── garden-plants-api/       # Laravel 12 — REST API Backend
└── garden-plants-frontend/  # HTML/CSS/JS — Frontend
```

---

## 🗄️ Database

| Field | Tipe | Keterangan |
|---|---|---|
| `Plant_id` | INT, AUTO_INCREMENT | Primary Key |
| `Flower_Name` | VARCHAR(255) | Nama bunga |
| `Waters_Need_ML` | INT | Kebutuhan air (mL) |

> Tabel tidak menggunakan `created_at` / `updated_at`.

---

## 🚀 Cara Instalasi & Menjalankan

### Prasyarat

Pastikan sudah terinstall:
- [XAMPP](https://www.apachefriends.org/) (PHP 8.2+, MySQL)
- [Composer](https://getcomposer.org/)
- Git

---

### 1. Clone Repository

```bash
git clone https://github.com/trustedtft07/garden-plants.git
cd garden-plants
```

---

### 2. Setup Backend (Laravel API)

```bash
cd garden-plants-api
```

**Install dependencies:**
```bash
composer install
```

**Salin file environment:**
```bash
cp .env.example .env
```

**Generate application key:**
```bash
php artisan key:generate
```

**Konfigurasi database di `.env`:**
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=garden_plants_db
DB_USERNAME=root
DB_PASSWORD=
```

**Buat database dan tabel di MySQL:**

Buka MySQL CLI atau phpMyAdmin, lalu jalankan:
```sql
CREATE DATABASE IF NOT EXISTS garden_plants_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE garden_plants_db;

CREATE TABLE GardenPlants (
    Plant_id       INT          NOT NULL AUTO_INCREMENT,
    Flower_Name    VARCHAR(255) NOT NULL,
    Waters_Need_ML INT          NOT NULL,
    PRIMARY KEY (Plant_id)
);
```

Atau via XAMPP MySQL CLI:
```bash
C:\xampp\mysql\bin\mysql.exe -u root -e "CREATE DATABASE IF NOT EXISTS garden_plants_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; USE garden_plants_db; CREATE TABLE IF NOT EXISTS GardenPlants (Plant_id INT NOT NULL AUTO_INCREMENT, Flower_Name VARCHAR(255) NOT NULL, Waters_Need_ML INT NOT NULL, PRIMARY KEY (Plant_id));"
```

**Jalankan server Laravel:**
```bash
php artisan serve
```

API akan berjalan di: `http://127.0.0.1:8000`

---

### 3. Jalankan Frontend

Tidak perlu instalasi tambahan. Cukup buka file langsung di browser:

```
garden-plants-frontend/index.html
```

Atau klik dua kali file `index.html` dari File Explorer.

> Pastikan server Laravel sudah berjalan sebelum membuka frontend.

---

## 🔌 API Endpoints

Base URL: `http://127.0.0.1:8000/api`

| Method | Endpoint | Fungsi |
|--------|----------|--------|
| `GET` | `/garden-plants` | Ambil semua tanaman |
| `POST` | `/garden-plants` | Tambah tanaman baru |
| `GET` | `/garden-plants/{id}` | Ambil satu tanaman |
| `PUT` | `/garden-plants/{id}` | Update tanaman |
| `DELETE` | `/garden-plants/{id}` | Hapus tanaman |

**Contoh request body (POST / PUT):**
```json
{
    "Flower_Name": "Mawar Merah",
    "Waters_Need_ML": 250
}
```

**Contoh response sukses:**
```json
{
    "success": true,
    "message": "Tanaman berhasil ditambahkan.",
    "data": {
        "Plant_id": 1,
        "Flower_Name": "Mawar Merah",
        "Waters_Need_ML": 250
    }
}
```

---

## ✨ Fitur Frontend

- Tambah tanaman baru dengan validasi form
- Lihat semua tanaman dalam tabel
- Edit data tanaman langsung dari tabel
- Hapus tanaman dengan konfirmasi modal
- Toast notifikasi untuk setiap aksi
- Loading skeleton saat mengambil data
- Tampilan responsif untuk layar kecil

---

## 🛠️ Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Backend | Laravel 12, PHP 8.2 |
| Database | MySQL (via XAMPP) |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| API | RESTful JSON API |
