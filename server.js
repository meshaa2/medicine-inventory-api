const express = require('express');
const app = express();
const PORT = 5001;

app.use(express.json());

const medicines = [
    { id: 1, name: "Paracetamol", category: "Pain Reliever", quantity: 150, expiry_date: "2026-05-10" },
    { id: 2, name: "Amoxicillin", category: "Antibiotic", quantity: 25, expiry_date: "2026-03-01" },
    { id: 3, name: "Vitamin C", category: "Supplement", quantity: 40, expiry_date: "2026-02-28" },
    { id: 4, name: "Cough Syrup", category: "Cold Medicine", quantity: 10, expiry_date: "2025-12-01" }
];

// Get all medicines
app.get('/medicines', (req, res) => {
    res.json(medicines);
});

// Get low stock medicines
app.get('/medicines/low-stock', (req, res) => {
    const lowStock = medicines.filter(m => m.quantity < 30);
    res.json(lowStock);
});

// Get expiring soon medicines
app.get('/medicines/expiring-soon', (req, res) => {
    const today = new Date();
    const soon = new Date();
    soon.setDate(today.getDate() + 30);

    const expiringSoon = medicines.filter(m => {
        const expiry = new Date(m.expiry_date);
        return expiry <= soon && expiry >= today;
    });

    res.json(expiringSoon);
});

// Get expired medicines
app.get('/medicines/expired', (req, res) => {
    const today = new Date();
    const expired = medicines.filter(m => new Date(m.expiry_date) < today);
    res.json(expired);
});

// Inventory summary
app.get('/medicines/inventory/summary', (req, res) => {
    const today = new Date();
    const soon = new Date();
    soon.setDate(today.getDate() + 30);

    const lowStock = medicines.filter(m => m.quantity < 30).length;
    const expired = medicines.filter(m => new Date(m.expiry_date) < today).length;
    const expiringSoon = medicines.filter(m => {
        const expiry = new Date(m.expiry_date);
        return expiry <= soon && expiry >= today;
    }).length;

    res.json({
        total_medicines: medicines.length,
        low_stock_count: lowStock,
        expiring_soon_count: expiringSoon,
        expired_count: expired
    });
});

// Get medicine by ID (dynamic route) - keep this last
app.get('/medicines/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const medicine = medicines.find(m => m.id === id);

    if (!medicine) {
        return res.status(404).json({ message: "Medicine not found" });
    }

    res.json(medicine);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
