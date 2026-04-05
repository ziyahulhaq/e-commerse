import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Product from '../models/Product.js';
import User from '../models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const sqlSeedPath = path.resolve(__dirname, '../../sql/seed.sql');

const parseSqlValue = (value) => {
  if (value === 'NULL') {
    return null;
  }

  if (value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/g, "'");
  }

  return value;
};

const splitSqlFields = (tuple) => {
  const fields = [];
  let current = '';
  let inString = false;

  for (let index = 0; index < tuple.length; index += 1) {
    const char = tuple[index];

    if (char === "'") {
      current += char;

      if (inString && tuple[index + 1] === "'") {
        current += "'";
        index += 1;
        continue;
      }

      inString = !inString;
      continue;
    }

    if (char === ',' && !inString) {
      fields.push(current.trim());
      current = '';
      continue;
    }

    current += char;
  }

  if (current.trim()) {
    fields.push(current.trim());
  }

  return fields;
};

const extractSqlTuples = (valuesBlock) => {
  const tuples = [];
  let depth = 0;
  let start = -1;
  let inString = false;

  for (let index = 0; index < valuesBlock.length; index += 1) {
    const char = valuesBlock[index];

    if (char === "'") {
      if (inString && valuesBlock[index + 1] === "'") {
        index += 1;
        continue;
      }

      inString = !inString;
      continue;
    }

    if (inString) {
      continue;
    }

    if (char === '(') {
      if (depth === 0) {
        start = index + 1;
      }
      depth += 1;
      continue;
    }

    if (char === ')') {
      depth -= 1;
      if (depth === 0 && start !== -1) {
        tuples.push(valuesBlock.slice(start, index));
        start = -1;
      }
    }
  }

  return tuples;
};

const loadSeedProducts = () => {
  try {
    const sql = fs.readFileSync(sqlSeedPath, 'utf8');
    const match = sql.match(/INSERT INTO products\s*\([^)]*\)\s*VALUES\s*([\s\S]*?);/i);

    if (!match) {
      return [];
    }

    return extractSqlTuples(match[1])
      .map((tuple) => splitSqlFields(tuple))
      .filter((fields) => fields.length === 6)
      .map(([name, description, price, category, stock, image_url]) => ({
        name: parseSqlValue(name),
        description: parseSqlValue(description),
        price: Number(price),
        category: parseSqlValue(category),
        stock: Number(stock),
        image_url: parseSqlValue(image_url)
      }));
  } catch (error) {
    console.warn(`Failed to load SQL seed products: ${error.message}`);
    return [];
  }
};

export const seedDatabase = async () => {
  const adminEmail = process.env.DEFAULT_ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.DEFAULT_ADMIN_PASSWORD || 'Admin@123';

  const adminExists = await User.findOne({ email: adminEmail.toLowerCase() });
  if (!adminExists) {
    await User.create({
      name: 'Store Admin',
      email: adminEmail.toLowerCase(),
      password: adminPassword,
      role: 'admin'
    });
  }

  const shouldSeedProducts = process.env.SEED_PRODUCTS_ON_STARTUP !== 'false';
  if (!shouldSeedProducts) {
    return;
  }

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    const products = loadSeedProducts();
    if (products.length > 0) {
      await Product.insertMany(products);
    }
  }
};
