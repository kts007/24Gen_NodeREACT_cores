

> 1. Run the Backend (Terminal 1)

cd backend
npm install
npm start

The Node/Express server will run on `http://localhost:3200`.

> 2. Run the Frontend (Terminal 2)

cd frontend
npm install
npm run dev

Open the URL  in the terminal ( `http://localhost:5173`) and click "Get User Data".


1. BACKEND (Terminal 1)
cd express-react-cors-complete/backend
npm install
npm start
> (Or run: node index.js to start on http://localhost:3200)

2. FRONTEND (Terminal 2)
cd express-react-cors-complete/frontend
npm install
npm run dev
> (Open the URL  in the terminal,  http://localhost:5173)

3. OPTIONAL FRONTEND COMMANDS
npm run build
npm run preview

4. STARTING FROM SCRATCH
> Backend 
mkdir backend && cd backend
npm init -y
npm install express cors

> Frontend (Vite + React)
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm run dev