import { Router } from 'express';
import crypto from 'node:crypto';
import { createId, createToken, loadUsers, saveUsers } from '../data.js';

const router = Router();

const publicUser = (user) => {
  const { passwordHash, salt, ...safeUser } = user;
  return safeUser;
};

const hashPassword = (password, salt = crypto.randomBytes(16).toString('hex')) => {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
};

const verifyPassword = (password, salt, expectedHash) => {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(expectedHash, 'hex'));
};

const registerHandler = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body ?? {};

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    if (String(password).length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters long.' });
    }

    const users = await loadUsers();
    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = users.find((user) => user.email === normalizedEmail);

    if (existingUser) {
      return res.status(409).json({ message: 'An account with that email already exists.' });
    }

    const { salt, hash } = hashPassword(String(password));
    const now = new Date().toISOString();

    const newUser = {
      id: createId(),
      firstName: String(firstName).trim(),
      lastName: String(lastName).trim(),
      email: normalizedEmail,
      salt,
      passwordHash: hash,
      createdAt: now,
      updatedAt: now,
    };

    users.push(newUser);
    await saveUsers(users);

    const token = createToken();
    return res.status(201).json({
      token,
      user: publicUser(newUser),
      message: 'Account created successfully.',
    });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to create account.', error: error.message });
  }
};

router.post('/register', registerHandler);
router.post('/signup', registerHandler);

const loginHandler = async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const users = await loadUsers();
    const normalizedEmail = String(email).trim().toLowerCase();
    const user = users.find((item) => item.email === normalizedEmail);

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const matches = verifyPassword(String(password), user.salt, user.passwordHash);
    if (!matches) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = createToken();
    return res.json({
      token,
      user: publicUser(user),
      message: 'Logged in successfully.',
    });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to log in.', error: error.message });
  }
};

router.post('/login', loginHandler);
router.post('/signin', loginHandler);

export default router;
