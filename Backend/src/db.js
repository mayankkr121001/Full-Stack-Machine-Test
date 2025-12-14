import mysql from 'mysql2/promise';

let db;

const connectDB = async () => {
  try {
    db = mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    // Test connection
    const connection = await db.getConnection();
    console.log(`✅ MySQL connected! DB HOST: ${connection.config.host}`);
    connection.release();

  } catch (error) {
    console.error('❌ MySQL connection FAILED:', error);
    process.exit(1);
  }
};

export { connectDB, db };
