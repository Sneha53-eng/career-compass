const { execSync } = require('child_process');
try {
  console.log('Running prisma migrate deploy...');
  execSync('npx prisma migrate deploy', { stdio: 'inherit' });
  console.log('Running prisma generate...');
  execSync('npx prisma generate', { stdio: 'inherit' });
  console.log('Done!');
} catch (error) {
  console.error('Error:', error.message);
}
