import ApplianceCategory from '../models/ApplianceCategory.js';

export async function getAllCategories() {
  return ApplianceCategory.find().sort({ name: 1 });
}

export async function createCategory({ name, slug }) {
  return ApplianceCategory.create({ name, slug });
}

export async function updateCategory(id, { name, slug }) {
  const updated = await ApplianceCategory.findByIdAndUpdate(id, { name, slug }, { new: true, runValidators: true });
  if (!updated) {
    const err = new Error('Category not found');
    err.statusCode = 404;
    throw err;
  }
  return updated;
}

export async function deleteCategory(id) {
  const deleted = await ApplianceCategory.findByIdAndDelete(id);
  if (!deleted) {
    const err = new Error('Category not found');
    err.statusCode = 404;
    throw err;
  }
  return deleted;
}

export async function seedCategories() {
  const count = await ApplianceCategory.countDocuments();
  if (count > 0) return;
  const defaults = [
    { name: 'Refrigerator', slug: 'refrigerator' },
    { name: 'Air Conditioner', slug: 'air-conditioner' },
    { name: 'Washing Machine', slug: 'washing-machine' },
    { name: 'Dishwasher', slug: 'dishwasher' },
    { name: 'Oven', slug: 'oven' },
  ];
  await ApplianceCategory.insertMany(defaults);
}
