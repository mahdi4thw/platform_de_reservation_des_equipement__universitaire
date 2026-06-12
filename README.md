<<<<<<< HEAD
# Application de reservation d'equipements universitaires

Stack prevue :

- Backend : Laravel 11, API REST, Sanctum, MySQL
- Frontend : React 18, Vite, Tailwind CSS, Axios, Chart.js

## Structure

```text
laravel-api/
  app/
  database/
  routes/
  config/
react-app/
  src/
  package.json
```

## Demarrage prevu

Backend Laravel :

```bash
cd laravel-api
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

Frontend React :

```bash
cd react-app
npm install
npm run dev
```

=======
# platform_de_reservation_des_equipement__universitaire
>>>>>>> b3a9e22a0714638160f41ae6eea664c5b316226e
