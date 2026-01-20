const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const authRoutes = require("./src/routes/authRoutes");
const customerRoutes = require("./src/routes/customerRoutes");
const orderRoutes = require("./src/routes/orderRoutes");
const reportRoutes = require("./src/routes/reportRoutes");
const ncfRoutes = require("./src/routes/ncfRoutes");

const corsOptions = {
    origin: [
        'http://localhost:5173',
        'http://localhost:3000',
        'https://esoft-35325.netlify.app' // Add your Netlify URL later
    ],
    credentials: true
};

dotenv.config();

const app = express();

app.use(cors());
app.use(cors(corsOptions));
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Laundry backend API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/ncf", ncfRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});

