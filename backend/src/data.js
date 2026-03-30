import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const currentFilePath = fileURLToPath(import.meta.url);
const currentDir = path.dirname(currentFilePath);
const dataDir = path.resolve(currentDir, '../data');
const usersFile = path.join(dataDir, 'users.json');
const jobsFile = path.join(dataDir, 'jobs.json');

const ensureFile = async (filePath, fallback) => {
  await fs.mkdir(dataDir, { recursive: true });

  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2));
  }
};

const readJson = async (filePath, fallback) => {
  await ensureFile(filePath, fallback);
  const raw = await fs.readFile(filePath, 'utf8');
  return JSON.parse(raw || '[]');
};

const writeJson = async (filePath, value) => {
  await fs.writeFile(filePath, JSON.stringify(value, null, 2));
};

export const loadUsers = async () => readJson(usersFile, []);
export const saveUsers = async (users) => writeJson(usersFile, users);

export const loadJobs = async () => readJson(jobsFile, []);
export const saveJobs = async (jobs) => writeJson(jobsFile, jobs);

export const createId = () => crypto.randomUUID();
export const createToken = () => `${crypto.randomUUID()}.${Date.now().toString(36)}`;
