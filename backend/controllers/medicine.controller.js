import { Medicine } from '../models/index.js';

export const getAllMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.findAll({
      order: [['createdAt', 'DESC']],
    });
    res.json(medicines);
  } catch (error) {
    console.error('Get medicines error:', error);
    res.status(500).json({ message: 'Server error fetching medicines' });
  }
};

export const getMedicineById = async (req, res) => {
  try {
    const { id } = req.params;
    const medicine = await Medicine.findByPk(id);

    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    res.json(medicine);
  } catch (error) {
    console.error('Get medicine error:', error);
    res.status(500).json({ message: 'Server error fetching medicine' });
  }
};

export const createMedicine = async (req, res) => {
  try {
    const { name, brand, category, description, price, prescriptionRequired, isPremium } = req.body;

    // Validate required fields
    if (!name || !brand || !category || price === undefined) {
      return res.status(400).json({ message: 'Name, brand, category, and price are required' });
    }

    const medicine = await Medicine.create({
      name,
      brand,
      category,
      description,
      price,
      prescriptionRequired: prescriptionRequired || false,
      isPremium: isPremium || false,
    });

    res.status(201).json({
      message: 'Medicine created successfully',
      medicine,
    });
  } catch (error) {
    console.error('Create medicine error:', error);
    res.status(500).json({ message: 'Server error creating medicine' });
  }
};

export const updateMedicine = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, brand, category, description, price, prescriptionRequired, isPremium } = req.body;

    const medicine = await Medicine.findByPk(id);
    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    // Update fields
    if (name !== undefined) medicine.name = name;
    if (brand !== undefined) medicine.brand = brand;
    if (category !== undefined) medicine.category = category;
    if (description !== undefined) medicine.description = description;
    if (price !== undefined) medicine.price = price;
    if (prescriptionRequired !== undefined) medicine.prescriptionRequired = prescriptionRequired;
    if (isPremium !== undefined) medicine.isPremium = isPremium;

    await medicine.save();

    res.json({
      message: 'Medicine updated successfully',
      medicine,
    });
  } catch (error) {
    console.error('Update medicine error:', error);
    res.status(500).json({ message: 'Server error updating medicine' });
  }
};

export const deleteMedicine = async (req, res) => {
  try {
    const { id } = req.params;
    const medicine = await Medicine.findByPk(id);

    if (!medicine) {
      return res.status(404).json({ message: 'Medicine not found' });
    }

    await medicine.destroy();

    res.json({ message: 'Medicine deleted successfully' });
  } catch (error) {
    console.error('Delete medicine error:', error);
    res.status(500).json({ message: 'Server error deleting medicine' });
  }
};

