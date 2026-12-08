const config = {
    database: {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'node_mysql_api',
        // DB_DIALECT=sqlite runs a self-contained demo database (hosted demo on Render)
        dialect: process.env.DB_DIALECT || 'mysql',
        storage: process.env.DB_STORAGE || ':memory:'
    },
    // Demo mode: mark new accounts as verified so no email step is needed
    autoVerify: process.env.AUTO_VERIFY === 'true',
    secret: process.env.JWT_SECRET || '',
    emailFrom: process.env.EMAIL_FROM || '',
    resendApiKey: process.env.RESEND_API_KEY || '',
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:4200'
};

export default config;