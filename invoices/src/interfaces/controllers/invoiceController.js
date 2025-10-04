const invoiceRepo = require('../../infrastructure/repositories/invoiceRepository');

exports.create = async (req, res) => {
  try {
    const invoice = await invoiceRepo.createInvoice(req.body);
    res.status(201).json(invoice);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const invoice = await invoiceRepo.updateInvoice(req.params.id, req.body);
    res.json(invoice);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const invoices = await invoiceRepo.getAllInvoices();
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByOrderId = async (req, res) => {
  try {
    const invoices = await invoiceRepo.getInvoiceByOrderId(req.params.orderId);
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByPetId = async (req, res) => {
  try {
    const invoices = await invoiceRepo.getInvoiceByPetId(req.params.petId);
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByOwnerId = async (req, res) => {
  try {
    const invoices = await invoiceRepo.getInvoiceByOwnerId(req.params.ownerId);
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
