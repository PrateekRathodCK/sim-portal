import dotenv from 'dotenv';
import { connectDB, disconnectDB } from '../config/database.js';
import Company from '../models/Company.js';

dotenv.config();

/**
 * Real-time only mode:
 * - Removed all hardcoded/dummy company seed data.
 * - This script will ONLY seed from an external JSON file you provide.
 *
 * Usage:
 *   node seedCompanies.js ./companies.json
 */

const parseCompanyInput = (input) => {
  // Accept either:
  // - { companies: [...] }
  // - [...] (array)
  if (Array.isArray(input)) return input;
  if (input && Array.isArray(input.companies)) return input.companies;
  return null;
};

const seedCompaniesFromFile = async (jsonPath) => {
  if (!jsonPath) {
    console.log(
      'ℹ️ seedCompanies.js: No input file provided. Skipping seeding (real-time only).'
    );
    return { seeded: 0, skipped: true };
  }

  // Dynamic require to support plain JSON without extra dependencies
  // eslint-disable-next-line import/no-dynamic-require, global-require
  const imported = require(jsonPath);
  const companiesData = parseCompanyInput(imported);

  if (!companiesData || companiesData.length === 0) {
    throw new Error(
      'Invalid input. Provide JSON containing an array of companies (or { "companies": [...] }).'
    );
  }

  await connectDB();

  // NOTE: Do NOT drop the collection automatically in real-time mode.
  // If you want to refresh, run a separate cleanup/migration step.
  const result = await Company.insertMany(companiesData, { ordered: true });

  await disconnectDB();

  console.log(`✅ Seeded ${result.length} companies from ${jsonPath}`);
  return { seeded: result.length, skipped: false };
};

const [, , jsonPath] = process.argv;

seedCompaniesFromFile(jsonPath).catch((error) => {
  console.error('❌ Error seeding companies:', error);
  process.exit(1);
});

