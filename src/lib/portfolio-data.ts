export interface PortfolioItem {
  id: string;
  title: string;
  category:  'Web' | 'Photography' | 'Hoodies' | 'T-Shirts' | 'Mugs' | 'Resin Art' | 'Accessories';
  hint: string;
  aspect: string;
  desc: string;
  link?: string;
  src: string;
}

 export const portfolioItems: PortfolioItem[] = [
  // Web
  { id: '1',  title: 'Burger Delight',       category: 'Web',         src: '/websites/Burger_Delight.png',                               desc: 'Premium burger restaurant website with immersive visuals & interactive menu',  aspect: 'aspect-video',  link: 'https://burger-site-taupe.vercel.app' },
  { id: '2',  title: 'Lens View',            category: 'Web',         src: '/websites/Lens_View.png',                                    desc: 'Elegant minimalist photography portfolio for visual storytellers',             aspect: 'aspect-video',  link: 'https://lens-view-4l8e.vercel.app' },
  { id: '3',  title: 'CyberLounge',          category: 'Web',         src: '/websites/Cyber_Lounge.png',                                 desc: 'Futuristic neon-inspired gaming lounge & community platform',                 aspect: 'aspect-video',  link: 'https://cyberlounge-five.vercel.app' },
  { id: '4',  title: 'Luminea Cosmetics',    category: 'Web',         src: '/websites/Luminea_Cosmetics.png',                            desc: 'Luxury skincare & cosmetics e-commerce with elegant pastel aesthetics',       aspect: 'aspect-video',  link: 'https://luminea.vercel.app' },

  // Photography — Casual Shots
  { id: '5',  title: 'Casual Portrait I',    category: 'Photography', src: '/work/photoshoots/casual-shots/DSC_00235.jpg',               desc: 'Natural light casual portrait session', aspect: 'aspect-[2/3]' },
  { id: '6',  title: 'Casual Portrait II',   category: 'Photography', src: '/work/photoshoots/casual-shots/DSC_00345.jpg',               desc: 'Urban outdoor portrait session',        aspect: 'aspect-[2/3]' },
  { id: '7',  title: 'Lifestyle Session',    category: 'Photography', src: '/work/photoshoots/casual-shots/DSC_00711.jpg',               desc: 'Authentic lifestyle photography',        aspect: 'aspect-[2/3]' },
  { id: '8',  title: 'Fashion Editorial',    category: 'Photography', src: '/work/photoshoots/casual-shots/DSC_1071-1.jpg',              desc: 'Fashion-forward editorial shoot',        aspect: 'aspect-[2/3]' },
  { id: '9',  title: 'Street Style',         category: 'Photography', src: '/work/photoshoots/casual-shots/DSC_1081-1.jpg',              desc: 'Candid street-style portrait',           aspect: 'aspect-[2/3]' },
  { id: '10', title: 'Studio Portrait',      category: 'Photography', src: '/work/photoshoots/casual-shots/DSC_1095.jpg',                desc: 'Clean studio portrait session',          aspect: 'aspect-[2/3]' },

  // Photography — Graduations
  { id: '11', title: 'Graduate — Douglas',   category: 'Photography', src: '/work/photoshoots/graduations/Douglas.jpg',                  desc: 'Milestone graduation portrait',           aspect: 'aspect-[2/3]' },
  { id: '12', title: 'Graduate — Noella',    category: 'Photography', src: '/work/photoshoots/graduations/Noella.jpg',                   desc: 'Elegant graduate portrait session',       aspect: 'aspect-[2/3]' },
  { id: '13', title: 'Graduate — Eli',       category: 'Photography', src: '/work/photoshoots/graduations/Eli 2.jpg',                    desc: 'Celebratory graduation photography',      aspect: 'aspect-[2/3]' },
  { id: '14', title: 'Graduate — Izzy',      category: 'Photography', src: '/work/photoshoots/graduations/Izzy (1).jpg',                 desc: 'Joyful graduation commemoration',         aspect: 'aspect-[2/3]' },
  { id: '15', title: 'Graduate — Marylin',   category: 'Photography', src: '/work/photoshoots/graduations/Marylin (2)2.jpg',             desc: 'Stunning graduation portrait',            aspect: 'aspect-[2/3]' },
  { id: '16', title: 'Graduate — Shaveline', category: 'Photography', src: '/work/photoshoots/graduations/Shaveline (1).jpg',            desc: 'Graceful graduation session',             aspect: 'aspect-[2/3]' },
  { id: '17', title: 'Graduate — Kellian',   category: 'Photography', src: '/work/photoshoots/graduations/Kellian (1)4.jpg',             desc: 'Vibrant graduation celebration portrait', aspect: 'aspect-[2/3]' },
  { id: '18' , title: 'Graduate — Dashy',     category: 'Photography', src: '/work/photoshoots/graduations/Dashy Brins (2)5 - Copy.jpg',  desc: 'Memorable graduation portrait',           aspect: 'aspect-[2/3]' },

  // Photography — Kid Shots
  { id: '19', title: 'Childhood Joy',        category: 'Photography', src: '/work/photoshoots/kid-shots/Daisy (1).jpg',                  desc: 'Beautiful children\'s portrait photography', aspect: 'aspect-square' },
  { id: '20', title: 'Young Explorer I',     category: 'Photography', src: '/work/photoshoots/kid-shots/Boy (1).jpg',                    desc: 'Playful boys portrait session',              aspect: 'aspect-square' },
  { id: '21', title: 'Young Explorer II',    category: 'Photography', src: '/work/photoshoots/kid-shots/Boy (3).jpg',                    desc: 'Energetic children\'s photography',          aspect: 'aspect-square' },
  { id: '22', title: 'Children Portraits',   category: 'Photography', src: '/work/photoshoots/kid-shots/Children (1).jpg',               desc: 'Candid children\'s portrait session',        aspect: 'aspect-square' },
  { id: '23', title: 'Happy Childhood',      category: 'Photography', src: '/work/photoshoots/kid-shots/Children (5).jpg',               desc: 'Joyful kids photography session',            aspect: 'aspect-square' },

  // Hoodies
  { id: '24', title: 'Black Edition',        category: 'Hoodies',     src: '/work/hoodies/Black-Hoodie.png',                             desc: 'Bold minimalist black hoodie design', aspect: 'aspect-[3/4]' },
  { id: '25', title: 'Deer Collection',      category: 'Hoodies',     src: '/work/hoodies/Deer-Hoodie.png',                              desc: 'Nature-inspired deer print hoodie',   aspect: 'aspect-[3/4]' },
  { id: '26', title: 'Lion Pride',           category: 'Hoodies',     src: '/work/hoodies/Lion-Hoodie.png',                              desc: 'Majestic lion graphic hoodie',        aspect: 'aspect-[3/4]' },
  { id: '27', title: 'Naruto Edition',       category: 'Hoodies',     src: '/work/hoodies/Naruto-Hoodie.png',                            desc: 'Anime-inspired custom hoodie design', aspect: 'aspect-[3/4]' },
  { id: '28', title: 'Neon Dreams',          category: 'Hoodies',     src: '/work/hoodies/Neon-Hoodie.png',                              desc: 'Vibrant neon graphic hoodie',         aspect: 'aspect-[3/4]' },
  { id: '29', title: 'Street Culture',       category: 'Hoodies',     src: '/work/hoodies/Street-Hoodie.png',                            desc: 'Urban streetwear inspired hoodie',    aspect: 'aspect-[3/4]' },
  { id: '30', title: 'Wolf Pack',            category: 'Hoodies',     src: '/work/hoodies/Wolf-Hoodie.png',                              desc: 'Premium wolf graphic hoodie',         aspect: 'aspect-[3/4]' },
  // T-Shirts
  { id: '31', title: 'Antler Tee',           category: 'T-Shirts',    src: '/work/t-shirts/Anthler_Shirt.png',                           desc: 'Nature-inspired antler graphic tee', aspect: 'aspect-[3/4]' },
  { id: '32', title: 'Lion Tee',             category: 'T-Shirts',    src: '/work/t-shirts/Lion_Shirt.png',                              desc: 'Bold lion print custom t-shirt',     aspect: 'aspect-[3/4]' },
  { id: '33', title: 'Neon Graphic Tee',     category: 'T-Shirts',    src: '/work/t-shirts/Noen_Shirt.png',                              desc: 'Electric neon graphic t-shirt',      aspect: 'aspect-[3/4]' },
  { id: '34', title: 'Skull Edition',        category: 'T-Shirts',    src: '/work/t-shirts/Skull_Shirt.png',                             desc: 'Edgy skull graphic custom tee',      aspect: 'aspect-[3/4]' },

  // Mugs
  { id: '35', title: 'Christmas Cheer',      category: 'Mugs',        src: '/work/mugs/christmas-mug.png',                               desc: 'Festive Christmas custom mug design',        aspect: 'aspect-square' },
  { id: '36', title: 'Coffee Collection',    category: 'Mugs',        src: '/work/mugs/coffee-mugs.png',                                 desc: 'Artisan coffee lover mug series',            aspect: 'aspect-square' },
  { id: '37', title: "Father's Day",         category: 'Mugs',        src: '/work/mugs/fathers-day-mug.png',                             desc: "Custom Father's Day celebration mug",        aspect: 'aspect-square' },
  { id: '38', title: "Mother's Day",         category: 'Mugs',        src: '/work/mugs/mothers-day-mug.png',                             desc: "Heartfelt Mother's Day custom mug",          aspect: 'aspect-square' },
  { id: '39', title: "Valentine's Edition",  category: 'Mugs',        src: '/work/mugs/valentines-day-mug.png',                          desc: "Romantic Valentine's Day mug design",        aspect: 'aspect-square' },

  // Resin Art
  { id: '40', title: 'Blue Seal',            category: 'Resin Art',   src: '/work/resin-art/Blue_Seal_Resin.png',                        desc: 'Handcrafted blue seal resin artwork',        aspect: 'aspect-square' },
  { id: '41', title: 'Clown Fish',           category: 'Resin Art',   src: '/work/resin-art/Clown_Fish_Resin.png',                       desc: 'Vibrant clown fish resin piece',             aspect: 'aspect-square' },
  { id: '42', title: 'Cubic Form',           category: 'Resin Art',   src: '/work/resin-art/Cubic_Resin.png',                            desc: 'Geometric cubic resin sculpture',            aspect: 'aspect-square' },
  { id: '43', title: 'Fox Spirit',           category: 'Resin Art',   src: '/work/resin-art/Fox_Resin.png',                              desc: 'Mystical fox spirit resin artwork',          aspect: 'aspect-square' },
  { id: '44', title: 'Prismic Light',        category: 'Resin Art',   src: '/work/resin-art/Prismic_Resin.png',                          desc: 'Light-refracting prismic resin creation',   aspect: 'aspect-square' },
  { id: '45', title: 'Sea Horse',            category: 'Resin Art',   src: '/work/resin-art/Sea_Horse_Resin.png',                        desc: 'Delicate sea horse resin artwork',           aspect: 'aspect-square' },

  // Accessories
  { id: '46', title: 'Custom Accessories',   category: 'Accessories', src: '/work/accessories/accessories.png',                          desc: 'Premium custom accessories collection',      aspect: 'aspect-[4/3]' },
];