import * as categoryService from '../services/categoryService.js';

export async function getAll(req, res) {
  const categories = await categoryService.getAllCategories();
  res.json({ success: true, data: categories });
}

export async function create(req, res) {
  const { name, slug } = req.body;
  if (!name || !slug) {
    return res.status(400).json({ success: false, error: 'Name and slug are required', statusCode: 400 });
  }
  const category = await categoryService.createCategory({ name, slug });
  res.status(201).json({ success: true, data: category });
}

export async function update(req, res) {
  const category = await categoryService.updateCategory(req.params.id, req.body);
  res.json({ success: true, data: category });
}

export async function remove(req, res) {
  await categoryService.deleteCategory(req.params.id);
  res.json({ success: true, data: { message: 'Category deleted' } });
}
