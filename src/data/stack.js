// Katmanlar yukarıdan aşağıya: kullanıcının gördüğü ekrandan sunucunun kendisine.
export const layers = [
  { id: 'ui', title: 'Arayüz', note: 'Mobil, web ve masaüstü ekranları', tech: ['Flutter', 'Dart', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Vite'], link: 'HTTPS' },
  { id: 'api', title: 'API', note: 'Arayüz ile sunucu arasındaki sözleşme', tech: ['REST API', 'JWT', 'Çerez oturumu', 'Rate limit'], link: 'JSON' },
  { id: 'server', title: 'Sunucu', note: 'İş kuralları ve yetkilendirme', tech: ['FastAPI', 'Python', 'Node.js', 'Express', 'Dart Shelf'], link: 'SQL' },
  { id: 'data', title: 'Veri', note: 'Kalıcı kayıt ve ilişkiler', tech: ['PostgreSQL', 'Prisma', 'SQL migration'], link: 'DEPLOY' },
  { id: 'infra', title: 'Altyapı', note: 'Yayın, servis yönetimi ve sürümleme', tech: ['Linux', 'systemd', 'nginx', 'Vercel', 'Git'] },
]

export const integrations = ['Firebase Cloud Messaging', 'APNs', 'OCR', 'PDF üretimi', 'WhatsApp paylaşımı']

export const stackProjects = [
  { name: 'AutoCare', uses: ['Flutter', 'Dart', 'REST API', 'JWT', 'FastAPI', 'Python', 'PostgreSQL', 'Linux', 'systemd', 'Firebase Cloud Messaging', 'APNs', 'OCR', 'PDF üretimi', 'WhatsApp paylaşımı'] },
  { name: 'Jeneratör Servis', uses: ['Flutter', 'Dart', 'REST API', 'Dart Shelf', 'PostgreSQL', 'SQL migration', 'OCR', 'PDF üretimi'] },
  { name: 'Tatvan Evi', uses: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'REST API', 'Çerez oturumu', 'Rate limit', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Linux', 'systemd', 'nginx'] },
  { name: 'Oto servis sitesi', uses: ['Next.js', 'React', 'TypeScript', 'Three.js'] },
  { name: 'Altıok web', uses: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel', 'Git'] },
]
