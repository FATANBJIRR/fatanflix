# Website Top Up Game Online

Ini adalah proyek website top up game online modern, cepat, dan aman yang dibuat untuk pasar Indonesia.

## Fitur Utama

- **Frontend (User):** Halaman utama dengan daftar game, halaman detail game, dan alur checkout terintegrasi.
- **Backend (Admin Panel):** Dashboard admin, manajemen transaksi, dan manajemen game.
- **Integrasi Payment Gateway:** Simulasi integrasi dengan payment gateway populer di Indonesia.
- **Teknologi Modern:** Dibangun dengan Next.js, Node.js (Express), Prisma, dan PostgreSQL.
- **Siap Deploy:** Konfigurasi Docker-ready untuk kemudahan deployment.

## Teknologi

- **Frontend:** Next.js (React), Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma

---

## Persiapan Awal

Pastikan Anda telah menginstal perangkat lunak berikut:

- [Node.js](https://nodejs.org/) (v18 atau lebih baru)
- [Docker](https://www.docker.com/get-started) dan Docker Compose
- [Git](https://git-scm.com/)

---

## 🚀 Cara Menjalankan Proyek (Rekomendasi: Docker)

Metode ini adalah yang paling mudah karena semua layanan (database, backend, frontend) akan berjalan dalam container yang terisolasi.

1.  **Clone Repositori**
    ```bash
    git clone <URL_REPOSITORI_ANDA>
    cd <NAMA_FOLDER_PROYEK>
    ```

2.  **Buat File `.env` untuk Backend**
    Salin file `.env.example` (akan dibuat nanti) di dalam folder `server` menjadi `.env`.
    ```bash
    cp server/.env.example server/.env
    ```
    *Catatan: Konfigurasi default di `docker-compose.yml` sudah sesuai dengan `.env.example`, jadi Anda tidak perlu mengubah apa pun untuk menjalankan di Docker.*

3.  **Jalankan dengan Docker Compose**
    ```bash
    docker-compose up --build
    ```

4.  **Akses Aplikasi**
    - **Frontend:** [http://localhost:3000](http://localhost:3000)
    - **Backend API:** [http://localhost:5000](http://localhost:5000)

---

## 🔧 Cara Menjalankan Proyek (Manual)

### 1. Setup Backend (`server`)

1.  **Masuk ke direktori server**
    ```bash
    cd server
    ```

2.  **Install dependensi**
    ```bash
    npm install
    ```

3.  **Setup Database PostgreSQL**
    - Pastikan Anda memiliki server PostgreSQL yang berjalan.
    - Buat database baru, misalnya `topupgamedb`.

4.  **Konfigurasi Environment Variable**
    - Buat file `.env` di dalam folder `server`.
    - Tambahkan URL koneksi database dan secret JWT:
      ```env
      DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/topupgamedb?schema=public"
      JWT_SECRET="your-super-secret-key"
      ```

5.  **Jalankan Migrasi Database**
    Perintah ini akan membuat tabel-tabel yang diperlukan di database Anda.
    ```bash
    npx prisma migrate dev --name init
    ```

6.  **Jalankan Seed Script (Opsional)**
    Perintah ini akan mengisi database dengan data game awal.
    ```bash
    npm run seed
    ```

7.  **Jalankan Server Backend**
    ```bash
    npm run dev  # Atau `npm start`
    ```
    Server akan berjalan di `http://localhost:5000`.

### 2. Setup Frontend (`client`)

1.  **Masuk ke direktori client**
    ```bash
    cd client
    ```

2.  **Install dependensi**
    ```bash
    npm install
    ```

3.  **Jalankan Server Frontend**
    ```bash
    npm run dev
    ```
    Aplikasi akan berjalan di `http://localhost:3000`.

---

## Admin Panel

- **URL Login:** `/admin/login`
- Untuk membuat akun admin pertama kali, Anda bisa menggunakan endpoint API `POST /api/auth/register` menggunakan tools seperti Postman atau cURL.
