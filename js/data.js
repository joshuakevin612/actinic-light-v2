/* Content model.
   Photographs: Chandra Prakash S, from behance.net/actiniclight.
   `img` names a file in img/ (1800px long edge) and img/sm/ (720px).
   `pos` is the object-position used when a frame crops the photo.
   `frames` is the number of images in the Behance project. */
window.WORK = [
  { title: 'Mari Selvaraj',   cat: 'PORTRAIT',     client: 'FILM DIRECTOR',  role: 'PORTRAIT SERIES',   img: 'mari-02',       pos: '50% 35%', frames: 7, group: 'FACES' },
  { title: 'Campa × Ajith',   cat: 'CAMPAIGN',     client: 'CAMPA ENERGY',   role: 'SEPANG, MALAYSIA',  img: 'campa-01',      pos: '50% 30%', frames: 3, group: 'CAMPAIGNS' },
  { title: 'Vairamuthu',      cat: 'PORTRAIT',     client: 'KAVI PERARASU',  role: 'POET · LYRICIST',   img: 'vairamuthu-02', pos: '58% 40%', frames: 3, group: 'FACES' },
  { title: 'Splash',          cat: 'STUDIO STUDY', client: 'PERSONAL',       role: 'BLACK & WHITE',     img: 'splash-02',     pos: '50% 45%', frames: 3, group: 'PERSONAL' },
  { title: 'Morning Ascent',  cat: 'DOCUMENTARY',  client: 'PERSONAL',       role: 'FISHERMEN & BOATS', img: 'fishermen-01',  pos: '46% 50%', frames: 2, group: 'PERSONAL' },
  { title: 'VK Fasteners',    cat: 'PRODUCT',      client: 'VK FASTENERS',   role: 'PRODUCT',           img: 'vk-03',         pos: '50% 50%', frames: 7, group: 'PRODUCT' },
  { title: 'Create the Code', cat: 'FASHION',      client: 'WIV',            role: 'ADVERTISING',       img: 'wiv-01',        pos: '50% 40%', frames: 3, group: 'CAMPAIGNS' },
  { title: 'Insaplex',        cat: 'INDUSTRIAL',   client: 'INSAPLEX',       role: 'INDUSTRIAL',        img: 'insaplex-07',   pos: '50% 50%', frames: 9, group: 'PRODUCT' },
];

window.ARCHIVE_EXTRA = [
  { title: 'Mari Selvaraj',     group: 'FACES',     img: 'mari-01' },
  { title: 'Mari Selvaraj',     group: 'FACES',     img: 'mari-03' },
  { title: 'Mari Selvaraj',     group: 'FACES',     img: 'mari-05' },
  { title: 'Provoke — cover',   group: 'FACES',     img: 'mari-cover' },
  { title: 'Vairamuthu',        group: 'FACES',     img: 'vairamuthu-01' },
  { title: 'Vairamuthu',        group: 'FACES',     img: 'vairamuthu-03' },
  { title: 'Nirav Shah',        group: 'FACES',     img: 'nirav-01' },
  { title: 'Nirav Shah',        group: 'FACES',     img: 'nirav-02' },
  { title: 'Vikram Cotah',      group: 'FACES',     img: 'vikram-01' },
  { title: 'Vikram Cotah',      group: 'FACES',     img: 'vikram-02' },
  { title: 'Vikram Cotah',      group: 'FACES',     img: 'vikram-03' },
  { title: 'Arav',              group: 'FACES',     img: 'arav-01' },
  { title: 'Arav',              group: 'FACES',     img: 'arav-02' },
  { title: 'Arav',              group: 'FACES',     img: 'arav-03' },
  { title: 'Campa × Ajith',     group: 'CAMPAIGNS', img: 'campa-02' },
  { title: 'Campa × Ajith',     group: 'CAMPAIGNS', img: 'campa-03' },
  { title: 'WIV',               group: 'CAMPAIGNS', img: 'wiv-02' },
  { title: 'WIV — It’s On',     group: 'CAMPAIGNS', img: 'wiv-03' },
  { title: 'VK Fasteners',      group: 'PRODUCT',   img: 'vk-01' },
  { title: 'VK Fasteners',      group: 'PRODUCT',   img: 'vk-02' },
  { title: 'VK Fasteners',      group: 'PRODUCT',   img: 'vk-05' },
  { title: 'VK Fasteners',      group: 'PRODUCT',   img: 'vk-06' },
  { title: 'VKF Fasteners',     group: 'PRODUCT',   img: 'vkf-01' },
  { title: 'VKF Fasteners',     group: 'PRODUCT',   img: 'vkf-02' },
  { title: 'VKF Fasteners',     group: 'PRODUCT',   img: 'vkf-05' },
  { title: 'VKF Fasteners',     group: 'PRODUCT',   img: 'vkf-07' },
  { title: 'Insaplex',          group: 'PRODUCT',   img: 'insaplex-02' },
  { title: 'Insaplex',          group: 'PRODUCT',   img: 'insaplex-03' },
  { title: 'Insaplex',          group: 'PRODUCT',   img: 'insaplex-06' },
  { title: 'Insaplex',          group: 'PRODUCT',   img: 'insaplex-09' },
  { title: 'Splash',            group: 'PERSONAL',  img: 'splash-01' },
  { title: 'Splash',            group: 'PERSONAL',  img: 'splash-03' },
  { title: 'Morning Ascent',    group: 'PERSONAL',  img: 'fishermen-02' },
];

/* As listed on the Behance profile, in the photographer's order. */
window.CLIENTS = [
  'Panasonic', 'Toyota Connect', 'Sansone', 'Cigno Nero', 'Aachi Masala', 'Apollo Hospitals',
  'MGM Healthcare', 'Global Hospital', 'Vaya', 'Poorvika', 'Radisson Blu', 'Mangaldeep',
  'CavinKare', 'Butterfly', 'Everest', 'GRT Hotels & Resorts', 'GRT Cloud Kitchen', 'Chettinad Health City',
  'Club Mahindra', 'Naturals', 'Florsheim', 'Cavin’s', 'Salsalito', 'Vijay Shanthi',
  'RMKV', 'Pothys', 'Mahaveers', 'The Chennai Silks', 'PSR Silk Sarees', 'VNH',
  'Faso', 'Aravinth', 'Yasko', 'Ramraj', 'Alaya Cotton', 'Ramachandran Silks',
  'Parthas', 'WIV', 'SKC Silks', 'Sree Kumaran Thangamaligai', 'Pathanjili Silks', 'Pachaiyappa’s Silks',
  'Sri Kumaran Stores', 'Mr. Gold', 'Coir-On', 'Red Box', 'The Chinese Story', 'Nyle Naturals',
  'Fleur Colonie',
];
