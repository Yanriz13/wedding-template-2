// Default wedding data presets for our templates
export const DEFAULT_WEDDING_DATA = {
  1: {
    themeId: 1,
    groom: {
      fullName: 'Yanuar Rizki',
      nickname: 'Yanuar',
      parentNames: 'Bp. Hermawan & Ibu Sri Utami',
      avatar: '/groom_avatar.png',
      instagram: 'yanuarrizki'
    },
    bride: {
      fullName: 'Elsa Novitasari',
      nickname: 'Elsa',
      parentNames: 'Bp. Hidayat & Ibu Retno Lestari',
      avatar: '/bride_avatar.png',
      instagram: 'elsanovitasari'
    },
    date: '2026-10-10T09:00:00',
    dateText: 'Sabtu, 10 Oktober 2026',
    akad: {
      time: '08:00 - 10:00 WIB',
      locationTitle: 'Masjid Raya Al-Barkah',
      address: 'Jl. Veteran No. 12, Bekasi Selatan, Kota Bekasi',
      mapUrl: 'https://maps.google.com'
    },
    resepsi: {
      time: '11:00 - 14:00 WIB',
      locationTitle: 'Gedung Sasana Kriya',
      address: 'Taman Mini Indonesia Indah (TMII), Jakarta Timur',
      mapUrl: 'https://maps.google.com'
    },
    quote: {
      text: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.',
      source: 'Ar-Rum: 21'
    },
    musicUrl: 'https://archive.org/download/westlifebeautifulinwhite_201911/Westlife%20-%20Beautiful%20in%20White.mp3',
    gift: {
      bankName: 'Bank BCA',
      accountNumber: '1234567890',
      accountHolder: 'Yanuar Rizki'
    }
  },
  2: {
    themeId: 2,
    groom: {
      fullName: 'Nicholas Alexander',
      nickname: 'Nicholas',
      parentNames: 'Bp. Albertus & Ibu Veronica',
      avatar: '/groom_avatar.png',
      instagram: 'nicholas.alex',
      details: 'Putra Pertama dari Bp. Albertus & Ibu Veronica'
    },
    bride: {
      fullName: 'Gabriella Christian',
      nickname: 'Gabriella',
      parentNames: 'Bp. Christian & Ibu Mariana',
      avatar: '/bride_avatar.png',
      instagram: 'gabriella.ch',
      details: 'Putri Kedua dari Bp. Christian & Ibu Mariana'
    },
    date: '2026-12-12T10:00:00',
    dateText: 'Sabtu, 12 Desember 2026',
    akad: {
      time: '10:00 - 11:30 WIB',
      locationTitle: 'Gereja Katedral Jakarta',
      address: 'Jl. Katedral No.7, Pasar Baru, Sawah Besar, Jakarta Pusat',
      mapUrl: 'https://maps.google.com'
    },
    resepsi: {
      time: '13:00 - 16:00 WIB',
      locationTitle: 'Hotel Mulia Senayan Ballrooms',
      address: 'Jl. Asia Afrika, Gelora, Tanah Abang, Jakarta Pusat',
      mapUrl: 'https://maps.google.com'
    },
    quote: {
      text: 'Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.',
      source: 'Matius 19:6'
    },
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    gift: {
      bankName: 'Bank Mandiri',
      accountNumber: '9876543210',
      accountHolder: 'Gabriella Christian'
    }
  },
  3: {
    themeId: 3,
    groom: {
      fullName: 'Aria Dirgantara',
      nickname: 'Aria',
      parentNames: 'Bp. Sudirjo & Ibu Wulandari',
      avatar: '/groom_avatar.png',
      instagram: 'aria.dirga'
    },
    bride: {
      fullName: 'Larasati Nindya',
      nickname: 'Laras',
      parentNames: 'Bp. Purnomo & Ibu Sekar Arum',
      avatar: '/bride_avatar.png',
      instagram: 'larasati.nindya'
    },
    date: '2026-11-20T08:00:00',
    dateText: 'Jumat, 20 November 2026',
    akad: {
      time: '08:00 - 10:00 WIB',
      locationTitle: 'Kawasan Hutan Pinus Mangunan',
      address: 'Dlingo, Bantul, Daerah Istimewa Yogyakarta',
      mapUrl: 'https://maps.google.com'
    },
    resepsi: {
      time: '11:00 - 14:00 WIB',
      locationTitle: 'Omah Kayu Joglo Heritage',
      address: 'Jl. Imogiri Barat Km 9, Sewon, Bantul, Yogyakarta',
      mapUrl: 'https://maps.google.com'
    },
    quote: {
      text: 'Dalam kesederhanaan cinta, kita belajar tentang arti kesetiaan yang sesungguhnya. Menapaki lembaran baru bersama rimbunnya pinus dan semilir angin saksi bisu janji kita.',
      source: 'Kisah Kita'
    },
    musicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    gift: {
      bankName: 'Bank BNI',
      accountNumber: '4567890123',
      accountHolder: 'Aria Dirgantara'
    }
  }
}

// Convert object to base64 string
export function encodeWeddingData(data) {
  try {
    const jsonStr = JSON.stringify(data)
    const encoded = btoa(unescape(encodeURIComponent(jsonStr)))
    return encoded
  } catch (e) {
    console.error('Error encoding wedding data:', e)
    return ''
  }
}

// Decode base64 string to object
export function decodeWeddingData(encodedStr) {
  try {
    const decoded = decodeURIComponent(escape(atob(encodedStr)))
    return JSON.parse(decoded)
  } catch (e) {
    console.error('Error decoding wedding data:', e)
    return null
  }
}
