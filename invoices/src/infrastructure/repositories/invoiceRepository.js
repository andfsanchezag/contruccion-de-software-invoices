const Invoice = require('../../domain/models/invoice');
const { encrypt, decrypt } = require('../../application/encryptionService');

const createInvoice = async (data) => {
  data.ownerId = encrypt(data.ownerId);
  return await Invoice.create(data);
};

const updateInvoice = async (id, data) => {
  if (data.ownerId) {
    data.ownerId = encrypt(data.ownerId);
  }
  await Invoice.update(data, { where: { invoiceId: id } });
  return await Invoice.findByPk(id);
};

const getAllInvoices = async () => {
  const invoices = await Invoice.findAll();
  return invoices.map(invoice => ({ ...invoice.toJSON(), ownerId: decrypt(invoice.ownerId) }));
};

const getInvoiceByOrderId = async (orderId) => {
  const invoices = await Invoice.findAll({ where: { orderId } });
  return invoices.map(invoice => ({ ...invoice.toJSON(), ownerId: decrypt(invoice.ownerId) }));
};

const getInvoiceByPetId = async (petId) => {
  const invoices = await Invoice.findAll({ where: { petId } });
  return invoices.map(invoice => ({ ...invoice.toJSON(), ownerId: decrypt(invoice.ownerId) }));
};

const getInvoiceByOwnerId = async (ownerId) => {
  const invoices = await Invoice.findAll();
  // Filter by decrypted ownerId
  return invoices
    .filter(invoice => decrypt(invoice.ownerId) === ownerId)
    .map(invoice => ({ ...invoice.toJSON(), ownerId: decrypt(invoice.ownerId) }));
};

module.exports = {
  createInvoice,
  updateInvoice,
  getAllInvoices,
  getInvoiceByOrderId,
  getInvoiceByPetId,
  getInvoiceByOwnerId
};
