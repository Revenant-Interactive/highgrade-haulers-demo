import type { NextConfig } from 'next';

const isGithubPages = process.env.GITHUB_ACTIONS === 'true';
const nextConfig: NextConfig = {
  output: 'export',
  distDir: isGithubPages ? '.next-pages' : '.next',
  basePath: isGithubPages ? '/highgrade-haulers-demo' : '',
  assetPrefix: isGithubPages ? '/highgrade-haulers-demo/' : '',
};

export default nextConfig;
