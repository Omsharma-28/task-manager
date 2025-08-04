export default () => ({
  jwtSecret: process.env.JWT_SECRET || 'super_secret_jwt',
  mailUser: process.env.MAIL_USER,
  mailPass: process.env.MAIL_PASS,
  mongoUri: process.env.DATABASE_URL,
});
