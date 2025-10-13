module.exports = {
  '*.{js,jsx,ts,tsx}': [
    'eslint --fix',
    'prettier --write',
  ],
  '*.{json,md,css,scss}': [
    'prettier --write',
  ],
  '*.{ts,tsx}': [
    'tsc --noEmit --skipLibCheck',
  ],
}