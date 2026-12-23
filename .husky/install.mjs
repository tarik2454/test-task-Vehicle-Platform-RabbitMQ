import { execFileSync } from 'node:child_process';

if (
  process.env.HUSKY !== '0' &&
  process.env.CI !== 'true' &&
  !process.env.VERCEL
) {
  execFileSync('git', ['config', 'core.hooksPath', '.husky'], {
    stdio: 'inherit',
  });
}
