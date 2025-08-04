export default {
  secret: process.env.JWT_SECRET || 'super_secret_jwt',
  signOptions: { expiresIn: '1d' },
};
