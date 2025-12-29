# Setup Instructions

## Step 1: Create .env file

Create a `.env` file in the `backend` directory with the following content:

```env
PORT=5000
DB_NAME=mom pharmacy
DB_USER=postgres
DB_PASSWORD=anu829
DB_HOST=localhost
JWT_SECRET=your_secret_key
```

**Important:** 
- Make sure your PostgreSQL database "mom pharmacy" exists before starting the server
- Change `JWT_SECRET` to a strong, random secret key for production (you can use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)

## Step 2: Install Dependencies

```bash
cd backend
npm install
```

## Step 3: Start the Server

```bash
npm start
```

The server will:
- Connect to PostgreSQL database
- Create tables automatically if they don't exist
- Start listening on port 5000

## Step 4: Verify Installation

Visit `http://localhost:5000/api/health` - you should see:
```json
{"message":"Server is running"}
```

## Database Setup

Make sure PostgreSQL is running and create the database:

```sql
CREATE DATABASE "mom pharmacy";
```

Note: The database name has a space, so it must be quoted in SQL commands.

