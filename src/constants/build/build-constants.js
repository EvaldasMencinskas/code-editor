const IsDev = process.env.NODE_ENV === 'development';
const IgnoreCheckTypes = process.env.IGNORE_CHECK_TYPES_BUILD === '1';

module.exports = {
  IsDev,
  IgnoreCheckTypes
};
