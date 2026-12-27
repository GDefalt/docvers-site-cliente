// Endereço do back-end (Spring). Lido no servidor do Next, nunca no navegador.
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8081';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // as telas executam o script original de cada protótipo; em dev o modo estrito rodaria o efeito duas vezes
  reactStrictMode: false,
  // o padrão do Next corta uploads em 10 MB; mesmo limite do proxy do back-end
  experimental: { middlewareClientMaxBodySize: '26mb' },
  // O navegador chama /api/* na própria origem e o Next repassa ao back-end (cookie de sessão sem CORS).
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${BACKEND_URL}/api/:path*` }];
  },
};

export default nextConfig;
