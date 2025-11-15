# Kuby

This project is a monorepo containing a client application and a server application.

## Getting Started

Follow the instructions below to set up and run both the client and server applications.

### Client (`client_app`)

The client is a Next.js application.

1.  **Navigate to the client directory:**
    ```bash
    cd client_app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Copy the example environment file and fill in the required values.
    ```bash
    cp .env.example .env
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at [http://localhost:3000](http://localhost:3000).

### Server (`server`)

The server is an Express.js application written in TypeScript.

1.  **Navigate to the server directory:**
    ```bash
    cd server
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Copy the example environment file and fill in the required values.
    cp .env.example .env

4.  **Database Setup and Migrations (Prisma):**
    -   Ensure you have a PostgreSQL or compatible database created.
    -   Update the `DATABASE_URL` in your `.env` file with your database connection string.
    -   Run Prisma migrations to set up your database schema. You will be prompted to name your first migration:
        ```bash
        npx prisma migrate dev --name init
        ```
        (You can choose another name instead of `init`)
    -   Generate the Prisma client:
        ```bash
        npx prisma generate --no-engine
        ```

5.  **Build the application:**
    This will compile the TypeScript code into JavaScript.
    ```bash
    npm run build
    ```

5.  **Run the server:**
    ```bash
    npm run start
    ```
    The server will be running on [http://localhost:3001](http://localhost:3001).
