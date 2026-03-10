const express = require("express");
const app = express();
app.use(express.json());

const invoiceRoutes = require("./routes/invoiceRoutes");
app.use("/", invoiceRoutes);

app.listen(5000, () => {
    console.log("Server started on port 5000");
});