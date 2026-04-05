import mongoose from 'mongoose';

const DEFAULT_MONGO_DB_NAME = process.env.MONGO_DB_NAME || 'ecommerce';

const resolveMongoUri = (rawMongoUri) => {
  const mongoUri = new URL(rawMongoUri);
  const configuredDbName = mongoUri.pathname.replace(/^\//, '');
  const legacyAppName = mongoUri.searchParams.get('admin');

  if (legacyAppName && !mongoUri.searchParams.has('appName')) {
    mongoUri.searchParams.set('appName', legacyAppName);
    mongoUri.searchParams.delete('admin');
  }

  if (!configuredDbName || configuredDbName === 'admin') {
    mongoUri.pathname = `/${DEFAULT_MONGO_DB_NAME}`;

    if (!mongoUri.searchParams.has('authSource')) {
      mongoUri.searchParams.set('authSource', 'admin');
    }
  }

  return mongoUri.toString();
};

export const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not configured');
  }

  const mongoUri = resolveMongoUri(process.env.MONGO_URI);

  if (mongoUri !== process.env.MONGO_URI) {
    console.warn(
      `MONGO_URI default database was adjusted to "${DEFAULT_MONGO_DB_NAME}". Set MONGO_DB_NAME to override it.`
    );
  }

  await mongoose.connect(mongoUri);
  console.log('MongoDB connected');
};

export { mongoose };
