// Yeni proje eklemek için listeye bir nesne eklemek yeterli.
export const categories = ['Tümü', 'İşletme yazılımları', 'Web siteleri', 'Mobil uygulamalar']

export const projects = [
  // İşletme yazılımları
  { name: 'AutoCare', category: 'İşletme yazılımları', platform: 'Mobil + Backend', text: 'Oto servisler için müşteri, araç, iş emri, stok ve cari takibi. PDF ve WhatsApp paylaşımı, ruhsat okuma, bildirimler.', tags: ['Flutter', 'FastAPI', 'PostgreSQL'], to: '/urunler', cta: 'Ürünü incele' },
  { name: 'Jeneratör Servis Uygulaması', category: 'İşletme yazılımları', platform: 'Android + Masaüstü', text: 'Jeneratör stok ve servis takibi. Servis formlarını imzayla doldurup PDF çıktısı alır, plaka etiketini kameradan okur.', tags: ['Flutter', 'Dart API', 'PostgreSQL'], to: '/jenerator-servis', cta: 'Hikayesini izle' },

  // Web siteleri
  { name: 'Tatvan Evi Derneği', category: 'Web siteleri', platform: 'Web + Admin paneli', text: 'Dernek için kurumsal site: duyurular, etkinlikler, galeri, köşe yazıları. Tüm içerik kod bilmeden panelden yönetiliyor.', tags: ['React', 'Express', 'PostgreSQL'], href: 'https://tatvanevi.com', cta: 'tatvanevi.com' },
  { name: 'Oto servis web sitesi', category: 'Web siteleri', platform: 'Web', text: '3D araç modeli, hizmetler, fiyat listesi ve online randevu sayfaları olan tanıtım sitesi.', tags: ['Next.js', 'React', 'Three.js'] },
  { name: 'Altıok Software', category: 'Web siteleri', platform: 'Web', text: 'Şu an gezdiğiniz site: ürün tanıtımı, projeler, destek ve yasal sayfalar.', tags: ['React', 'Vite', 'Tailwind'], to: '/', cta: 'Ana sayfa' },

  // Mobil uygulamalar
  { name: 'Bildirim Işığı', category: 'Mobil uygulamalar', platform: 'Android', text: 'Bildirim gelince kameranın çevresinde, uygulamaya göre renk değiştiren bir ışık gösterir.', tags: ['Android'] },
]
