import { Warranty } from '../models/Warranty.js';

export async function getMyWarranties(req, res) {
  const warranties = await Warranty.find({
    customer: req.user._id,
  }).sort({ createdAt: -1 });

  res.json(warranties);
}

export async function createWarranty(req, res) {
  try {
    const {
      productName,
      brand,
      purchaseDate,
      expiryDate,
      invoiceNumber,
      notes,
    } = req.body;

    const warranty = await Warranty.create({
      customer: req.user._id,
      productName,
      brand,
      purchaseDate,
      expiryDate,
      invoiceNumber,
      notes,
    });

    res.status(201).json(warranty);
  } catch (error) {
    console.error('Create warranty error:', error);

    res.status(500).json({
      message: 'Failed to create warranty',
      error: error.message,
    });
  }
}

export async function deleteWarranty(req, res) {
  const warranty = await Warranty.findOneAndDelete({
    _id: req.params.id,
    customer: req.user._id,
  });

  if (!warranty) {
    return res.status(404).json({
      message: 'Warranty not found',
    });
  }

  res.json({
    message: 'Warranty deleted successfully',
  });
}