let invoices = [];

exports.createInvoice = (req, res) => {

    const { clientName, amount } = req.body;

    if (!clientName || !amount) {
        return res.status(400).json({
            error: "clientName and amount are required"
        });
    }

    const invoice = {
        id: invoices.length + 1,
        clientName: clientName,
        amount: amount,
        status: "pending",
        createdAt: new Date().toISOString()
    };

    invoices.push(invoice);

    res.status(201).json(invoice);
};

exports.getInvoices = (req, res) => {
    res.json(invoices);
};

exports.getInvoiceById = (req, res) => {

    const id = Number(req.params.id);

    const invoice = invoices.find(inv => inv.id === id);

    if (!invoice) {
        return res.status(404).json({
            error: "Invoice not found"
        });
    }

    res.json(invoice);
};

exports.deleteInvoice = (req, res) => {

    const id = Number(req.params.id);

    const index = invoices.findIndex(inv => inv.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Invoice not found"
        });
    }

    const deletedInvoice = invoices.splice(index, 1);

    res.json({
        message: "Invoice deleted",
        invoice: deletedInvoice[0]
    });
};

exports.updateInvoice = (req, res) => {

    const id = Number(req.params.id);

    const index = invoices.findIndex(inv => inv.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Invoice not found"
        });
    }

    const { clientName, amount, status } = req.body;

    if (clientName !== undefined) {
        invoices[index].clientName = clientName;
    }

    if (amount !== undefined) {
        invoices[index].amount = amount;
    }

    if (status !== undefined) {
        invoices[index].status = status;
    }

    res.json(invoices[index]);
};