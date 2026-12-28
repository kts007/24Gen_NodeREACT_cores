// Import Express framework and CORS middleware
// Note: "type": "module" is enabled in package.json for ES module imports
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3200;

// Enable CORS so the React frontend can fetch data from this backend
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// GET route returning sample user data
app.get("/", (req, resp) => {
  resp.send({
    name: "Shyam",
    age: 29,
    email: "shyam@test.com",
    city:"Ahmedabad",
    state:"Gujarati",
    country:"India"
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
