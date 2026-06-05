import * as authService from '../services/authService.js';

export async function register(req, res) {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, error: 'Name, email, and password are required', statusCode: 400 });
  }
  const result = await authService.registerUser({ name, email, password, role });
  res.status(201).json({ success: true, data: result });
}

export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required', statusCode: 400 });
  }
  const result = await authService.loginUser({ email, password });
  res.json({ success: true, data: result });
}

export async function getMe(req, res) {
  const user = await authService.getMe(req.user.id);
  res.json({ success: true, data: user });
}
