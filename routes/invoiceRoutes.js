const express = require("express");
const router = express.Router();

const invoiceController = require("../controllers/invoiceController");

router.post("/invoices", invoiceController.createInvoice);

router.get("/invoices", invoiceController.getInvoices);

router.get("/invoices/:id", invoiceController.getInvoiceById);

router.delete("/invoices/:id", invoiceController.deleteInvoice);

router.patch("/invoices/:id", invoiceController.updateInvoice);

module.exports = router;