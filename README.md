# VICAM SPORT

Full-stack e-commerce website for the VICAM SPORT clothing brand.

## Stack
- Frontend: React + Vite + React Router + Axios
- Backend: Node.js + Express
- Database: PostgreSQL
- ORM: Prisma
- Authentication: JWT
- Styling: Plain CSS with responsive design
- Development: Docker Compose for PostgreSQL

## Project structure

```text
vicam-sport/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── ...
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── server.js
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   └── ...
└── docker-compose.yml
```

## Run locally

### 1. Start PostgreSQL

```bash
docker compose up -d postgres
```

### 2. Backend

```bash
cd backend
npm install
copy .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Frontend

Open another terminal:

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Demo account

After seeding:

- Email: `admin@vicamsport.com`
- Password: `Admin@123`

The account is seeded as an admin so you can test the admin API. For production, change the password immediately.

## Main features

- Home page
- Product listing
- Category filtering
- Product detail
- Search
- Shopping cart
- Checkout
- User registration/login
- Order creation
- Order history
- Admin product CRUD API
- PostgreSQL persistence
- Responsive mobile layout
- REST API architecture
