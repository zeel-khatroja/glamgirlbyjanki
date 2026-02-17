
import { SalonService, GalleryImage } from './types';

export const INITIAL_SERVICES: SalonService[] = [
  // ==========================================
  // ✂️ 1. HAIR SERVICES
  // ==========================================
  { 
    id: 'h-std', name: 'Haircut & Blow Dry', category: 'Hair', 
    description: 'A professional technical cut followed by a volume-boosting blow dry for a polished look.', 
    price: 45, duration: '45 Mins', imageUrl: 'https://i.pinimg.com/736x/bf/55/29/bf5529b0a07484fb7230256ff06af146.jpg' 
  },
  { 
    id: 'h-lay', name: 'Layered Haircut', category: 'Hair', 
    description: 'Strategic layering to add texture, volume, and movement to any hair length.', 
    price: 65, duration: '60 Mins', imageUrl: 'https://i.pinimg.com/736x/56/0b/34/560b3436f30e8230053612951a74c8ae.jpg' 
  },
  { 
    id: 'h-fea', name: 'Feather Cut', category: 'Hair', 
    description: 'Soft, light-weight ends that create a delicate, wispy frame around the face.', 
    price: 60, duration: '60 Mins', imageUrl: 'https://i.pinimg.com/736x/57/3b/09/573b0949f8ef947c8e5523931c0483d0.jpg' 
  },
  { 
    id: 'h-stp', name: 'Step Cut', category: 'Hair', 
    description: 'Distinctive and bold "steps" in the hair for a sharp, multi-level aesthetic.', 
    price: 60, duration: '60 Mins', imageUrl: 'https://i.pinimg.com/1200x/4b/d3/95/4bd395030b6ec73a2f56360f875a49fc.jpg' 
  },
  { 
    id: 'h-bob', name: 'Bob Cut', category: 'Hair', 
    description: 'The classic chic bob, tailored precisely to your jawline and facial structure.', 
    price: 55, duration: '45 Mins', imageUrl: 'https://i.pinimg.com/736x/7d/41/ba/7d41ba30ecf2c41c27a3f0b1e1271889.jpg' 
  },
  { 
    id: 'h-pix', name: 'Pixie Cut', category: 'Hair', 
    description: 'Daring and modern short crop that highlights facial features with style.', 
    price: 55, duration: '60 Mins', imageUrl: 'https://i.pinimg.com/736x/d4/10/03/d4100320231ce62972ba2c1a71dd748d.jpg' 
  },
  { 
    id: 'h-uv', name: 'U-Cut / V-Cut', category: 'Hair', 
    description: 'Classic shaping that creates a beautiful U or V silhouette at the back.', 
    price: 50, duration: '45 Mins', imageUrl: 'https://i.pinimg.com/1200x/ad/b5/9a/adb59a8dd4a581107ba87245ce7e7571.jpg' 
  },
  { 
    id: 'h-but', name: 'Butterfly Cut', category: 'Hair', 
    description: 'High-volume trendy layers combining face-framing short layers with long lengths.', 
    price: 85, duration: '75 Mins', imageUrl: 'https://i.pinimg.com/736x/04/d9/91/04d9912a458e2e0afb2f0794cebc5474.jpg' 
  },
  { 
    id: 'h-bng', name: 'Bang / Fringe Trim', category: 'Hair', 
    description: 'Quick precise touch-up for fringes to maintain your signature look.', 
    price: 20, duration: '15 Mins', imageUrl: 'https://i.pinimg.com/736x/a3/0c/3c/a30c3c5f25deb16d29ed323e5ee239c5.jpg' 
  },
  { 
    id: 'h-kid', name: 'Kids Haircut', category: 'Hair', 
    description: 'Specialized gentle styling and cutting for our younger elite guests.', 
    price: 30, duration: '30 Mins', imageUrl: 'https://i.pinimg.com/736x/9a/fe/df/9afedf1d1401eb4c2df79b5c9c896467.jpg' 
  },
  { 
    id: 'h-color', name: 'Global Hair Color', category: 'Hair', 
    description: 'Luminous, rich full-head color using our premium professional pigments.', 
    price: 150, duration: '120 Mins', imageUrl: 'https://i.pinimg.com/1200x/d6/bd/2c/d6bd2c0dab7d81cf0a7d80e3847c4f6b.jpg' 
  },
  { 
    id: 'h-high', name: 'Highlights', category: 'Hair', 
    description: 'Multi-tonal dimension to brighten or deepen your natural hair shade.', 
    price: 220, duration: '180 Mins', imageUrl: 'https://i.pinimg.com/736x/d5/ae/6e/d5ae6e2652c041c4fed71bc75740935b.jpg' 
  },
  { 
    id: 'h-spa', name: 'Hair Spa Ritual', category: 'Hair', 
    description: 'Intensive restorative treatment to revive damaged hair and boost shine.', 
    price: 75, duration: '60 Mins', imageUrl: 'https://i.pinimg.com/736x/f9/8c/a7/f98ca7d4ef3047fe09af7e4403a875d0.jpg' 
  },
  { 
    id: 'h-ker', name: 'Keratin Smoothing', category: 'Hair', 
    description: 'Advanced protein formula to eliminate frizz and provide mirror-like shine.', 
    price: 250, duration: '180 Mins', imageUrl: 'https://i.pinimg.com/1200x/4e/f4/a8/4ef4a87c4da99edefc6c7b97d173a5cc.jpg' 
  },
  { 
    id: 'h-ext', name: 'Hair Extensions', category: 'Hair', 
    description: 'Premium quality extensions for instant length, volume, and luxury hair density.', 
    price: 350, duration: '120 Mins', imageUrl: 'https://i.pinimg.com/736x/f5/92/ba/f592bace6d8040d39be9081c9c79f56e.jpg' 
  },
  { 
    id: 'h-perm', name: 'Digital Perm', category: 'Hair', 
    description: 'Create lasting, beautiful curls or waves with our specialized digital perming tech.', 
    price: 180, duration: '150 Mins', imageUrl: 'https://i.pinimg.com/736x/0e/9b/d3/0e9bd3a036a1885b12e901fec5e03b91.jpg' 
  },
  { 
    id: 'h-root', name: 'Root Touch-up', category: 'Hair', 
    description: 'Seamlessly cover gray or regrowth to match your current global color perfectly.', 
    price: 85, duration: '90 Mins', imageUrl: 'https://i.pinimg.com/736x/8f/4a/a2/8f4aa2836ccbd3edb5a0690d1cdd47d2.jpg' 
  },

  // ==========================================
  // ✨ 2. EYEBROW & THREADING
  // ==========================================
  { 
    id: 't-eb', name: 'Eyebrow Threading', category: 'Threading', 
    description: 'Master-level shaping to create perfectly defined and symmetrical brows based on facial geometry.', 
    price: 15, duration: '15 Mins', imageUrl: 'https://i.pinimg.com/1200x/f0/52/1a/f0521a0b1d90434654c82b7c1711d6e6.jpg' 
  },
  { 
    id: 't-fh', name: 'Forehead Threading', category: 'Threading', 
    description: 'Gentle hair removal from the forehead area for a smooth, clean appearance.', 
    price: 10, duration: '10 Mins', imageUrl: 'https://i.pinimg.com/736x/41/d7/7a/41d77affec336c25b6ba8e63acee3c71.jpg' 
  },
  { 
    id: 't-ul', name: 'Upper Lips Threading', category: 'Threading', 
    description: 'Precision threading for a clean, hair-free upper lip area.', 
    price: 8, duration: '5 Mins', imageUrl: 'https://i.pinimg.com/1200x/ea/8a/bf/ea8abfd380f50a52f4ccd85727d90132.jpg' 
  },
  { 
    id: 't-ch', name: 'Chin Threading', category: 'Threading', 
    description: 'Removal of unwanted hair from the chin with artistic precision.', 
    price: 8, duration: '5 Mins', imageUrl: 'https://i.pinimg.com/1200x/58/6d/69/586d696301a37f561db5c07c08c0aef9.jpg' 
  },
  { 
    id: 't-sl', name: 'Side Lock Threading', category: 'Threading', 
    description: 'Cleaning sideburns/locks for a refined and clean facial frame.', 
    price: 15, duration: '15 Mins', imageUrl: 'https://images.unsplash.com/photo-1512495039889-52a3b799c9bc?q=80&w=800' 
  },
  { 
    id: 't-ff', name: 'Full Face Threading', category: 'Threading', 
    description: 'All-inclusive facial grooming to remove all unwanted fuzz for a smooth finish.', 
    price: 45, duration: '40 Mins', imageUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800' 
  },
  { 
    id: 't-tint', name: 'Eyebrow Tint', category: 'Threading', 
    description: 'Enhance your brows with semi-permanent dye for a fuller and more defined look.', 
    price: 35, duration: '20 Mins', imageUrl: 'https://i.pinimg.com/736x/2d/80/39/2d80390fb2bc4dd1acdf7c38dbeb1792.jpg' 
  },
  { 
    id: 't-lam', name: 'Brow Lamination', category: 'Threading', 
    description: 'Chemical brow lifting for a sleek, uniform, and fluffy "brushed up" brow look.', 
    price: 75, duration: '45 Mins', imageUrl: 'https://i.pinimg.com/1200x/d4/99/67/d499671ccf40dfdaccf5c96329759488.jpg' 
  },
  { 
    id: 't-micro', name: 'Microblading', category: 'Threading', 
    description: 'Semi-permanent brow tattooing using fine strokes to mimic natural hair.', 
    price: 450, duration: '180 Mins', imageUrl: 'https://i.pinimg.com/736x/5b/8d/d1/5b8dd114925bc674a50fc6877241da99.jpg' 
  },
  { 
    id: 't-henna', name: 'Henna Brows', category: 'Threading', 
    description: 'Natural henna tinting that stains the skin and hair for a bold, lasting look.', 
    price: 55, duration: '40 Mins', imageUrl: 'https://i.pinimg.com/736x/a1/73/db/a173dbcbd2254cc93a71e1ed2a63cf37.jpg' 
  },
  { 
    id: 't-trim', name: 'Eyebrow Trim', category: 'Threading', 
    description: 'Quick maintenance to keep brow hair length neat and uniform.', 
    price: 10, duration: '10 Mins', imageUrl: 'https://i.pinimg.com/1200x/5a/4d/c9/5a4dc95f710ed7efd40459952ca01957.jpg' 
  },

  // ==========================================
  // 💄 3. MAKEUP SERVICES
  // ==========================================
  { 
    id: 'm-pty', name: 'HD Party Makeup', category: 'Makeup', 
    description: 'High-definition glamour for celebrations, ensuring you look flawless in person and photos.', 
    price: 120, duration: '90 Mins', imageUrl: 'https://i.pinimg.com/736x/62/1f/f4/621ff4bf9038dc441c1d9fdfe2eef9bb.jpg' 
  },
  { 
    id: 'm-air', name: 'Airbrush Makeup', category: 'Makeup', 
    description: 'Ultra-smooth, water-resistant airbrush application for a truly long-wear flawless finish.', 
    price: 200, duration: '100 Mins', imageUrl: 'https://i.pinimg.com/1200x/ad/cf/0c/adcf0c8813ca543ee0b4428bc858af4b.jpg' 
  },
  { 
    id: 'm-brd', name: 'Elite Bridal Look', category: 'Makeup', 
    description: 'Our most detailed artistry for your most important day. Includes luxury setting and trials.', 
    price: 550, duration: '240 Mins', imageUrl: 'https://i.pinimg.com/736x/d0/ed/af/d0edafb51574c3915cc3c39a48ff9d3b.jpg' 
  },
  { 
    id: 'm-les', name: 'Makeup Lesson', category: 'Makeup', 
    description: 'Private 1-on-1 session to master your personal glam or everyday aesthetic.', 
    price: 150, duration: '120 Mins', imageUrl: 'https://i.pinimg.com/736x/a4/d3/ee/a4d3ee8ad598cf22dd13752e5acfa200.jpg' 
  },
  { 
    id: 'm-eye', name: 'Eyes Only Glam', category: 'Makeup', 
    description: 'Dramatic eyeshadow, liner, and shimmer application for intense eye focus.', 
    price: 65, duration: '45 Mins', imageUrl: 'https://i.pinimg.com/736x/e0/53/23/e05323918a5f58893edfe4a5a7208e50.jpg' 
  },
  { 
    id: 'm-las', name: 'Luxury Lashes', category: 'Makeup', 
    description: 'Professional application of falsies or individual lashes for added drama.', 
    price: 25, duration: '20 Mins', imageUrl: 'https://i.pinimg.com/736x/f9/2a/16/f92a16c36c00d9ed9629ca6590d3575e.jpg' 
  },

  // ==========================================
  // 🍯 4. WAXING SERVICES
  // ==========================================
  { 
    id: 'w-ff', name: 'Full Face Waxing', category: 'Waxing', 
    description: 'Comprehensive facial hair removal using our most gentle, skin-safe wax.', 
    price: 55, duration: '45 Mins', imageUrl: 'https://i.pinimg.com/736x/89/d6/a5/89d6a5dc5d1e276a3f7afe5ac3bf7eba.jpg' 
  },
  { 
    id: 'w-ulc', name: 'Upper Lip & Chin Wax', category: 'Waxing', 
    description: 'Quick and effective wax removal of hair from concentrated facial areas.', 
    price: 15, duration: '15 Mins', imageUrl: 'https://i.pinimg.com/1200x/aa/96/13/aa9613fdc17401cb437d3d70f016c814.jpg' 
  },
  { 
    id: 'w-leg', name: 'Full Leg Wax', category: 'Waxing', 
    description: 'Silky smooth legs achieved through high-quality wax application and post-care.', 
    price: 75, duration: '60 Mins', imageUrl: 'https://i.pinimg.com/1200x/aa/96/13/aa9613fdc17401cb437d3d70f016c814.jpg' 
  },
  { 
    id: 'w-bikini', name: 'Bikini / Brazilian', category: 'Waxing', 
    description: 'Professional and hygienic intimate hair removal for long-lasting smoothness.', 
    price: 95, duration: '60 Mins', imageUrl: 'https://i.pinimg.com/1200x/37/0d/72/370d72c2f31dbc500aa815f8a342df30.jpg' 
  },
  { 
    id: 'w-uarm', name: 'Underarm Wax', category: 'Waxing', 
    description: 'Fast removal of underarm hair for ultimate confidence and hygiene.', 
    price: 20, duration: '15 Mins', imageUrl: 'https://i.pinimg.com/736x/e9/d9/05/e9d905edc305a107bd10a418ac8aaadd.jpg' 
  },
  { 
    id: 'w-body', name: 'Full Body Wax', category: 'Waxing', 
    description: 'All-over surface hair removal for radiant, perfectly smooth skin.', 
    price: 220, duration: '120 Mins', imageUrl: 'https://i.pinimg.com/736x/43/11/9f/43119f81d35b306d9fb768b70fa3f869.jpg' 
  },
  { 
    id: 'w-ht', name: 'Stomach Waxing', category: 'Waxing', 
    description: 'Precise hair removal from the stomach and trail area.', 
    price: 35, duration: '20 Mins', imageUrl: 'https://i.pinimg.com/736x/c7/92/36/c7923603cd7670217b8abb4d63b4e010.jpg' 
  },

  // ==========================================
  // 💆‍♀️ 5. SKIN & FACIAL
  // ==========================================
  { 
    id: 'f-clean', name: 'Deep Cleanse Facial', category: 'Facial', 
    description: 'Essential deep cleansing and extraction ritual for clear, healthy skin.', 
    price: 65, duration: '45 Mins', imageUrl: 'https://i.pinimg.com/1200x/7e/c1/36/7ec136b272d193dc83640ac6e2fac41e.jpg' 
  },
  { 
    id: 'f-org', name: 'Organic Brightening', category: 'Facial', 
    description: 'Botanical-powered ritual designed to restore natural skin radiance.', 
    price: 130, duration: '75 Mins', imageUrl: 'https://i.pinimg.com/736x/f5/3d/c2/f53dc2f3b6bdca19959f2628d03d912f.jpg' 
  },
  { 
    id: 'f-gold', name: '24K Gold Facial', category: 'Facial', 
    description: 'Elite 24K gold-infused treatment to firm, lift, and rejuvenate tired skin.', 
    price: 195, duration: '90 Mins', imageUrl: 'https://i.pinimg.com/736x/3c/38/41/3c3841efa613f923c68d0e10c3613d95.jpg' 
  },
  { 
    id: 'f-oxy', name: 'Oxygen Hydra-Facial', category: 'Facial', 
    description: 'Advanced vacuum-based resurfacing for deep hydration and instant glow.', 
    price: 250, duration: '75 Mins', imageUrl: 'https://i.pinimg.com/736x/13/90/c7/1390c730eef36b9fa0891fc74d9bdd6d.jpg' 
  },
  { 
    id: 'f-peel', name: 'Chemical Glow Peel', category: 'Facial', 
    description: 'Clinical-grade skin resurfacing to treat pigmentation and fine lines.', 
    price: 160, duration: '45 Mins', imageUrl: 'https://i.pinimg.com/736x/40/b9/bb/40b9bb91f105fb962ee4820829b2881e.jpg' 
  },
  { 
    id: 'f-micro', name: 'Microdermabrasion', category: 'Facial', 
    description: 'Mechanical exfoliation to polish skin and remove dead cells.', 
    price: 150, duration: '60 Mins', imageUrl: 'https://i.pinimg.com/736x/49/af/d0/49afd026924fa2fed5c4df6ddeec41da.jpg' 
  },
  { 
    id: 'f-acne', name: 'Anti-Acne Ritual', category: 'Facial', 
    description: 'Specialized deep-cleansing for blemish-prone and oily skin types.', 
    price: 140, duration: '75 Mins', imageUrl: 'https://i.pinimg.com/1200x/07/5b/46/075b460ea13d40e9823c36ecb005ff32.jpg' 
  },
  { 
    id: 'f-detan', name: 'Detan Skin Pack', category: 'Facial', 
    description: 'Instant tan removal treatment to reveal your natural complexion.', 
    price: 55, duration: '30 Mins', imageUrl: 'https://i.pinimg.com/736x/87/9b/59/879b591d3099e3a128970f9d6851f522.jpg' 
  }
];

export const SERVICES = INITIAL_SERVICES;

export const GALLERY: GalleryImage[] = [
  // BRIDAL
  { id: 'g-br-1', url: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=1200', category: 'Bridal', title: 'The Royal Bride', description: 'A regal transformation featuring traditional intricate details and modern high-definition finishing for a timeless wedding day glow.' },
  { id: 'g-br-2', url: 'https://images.unsplash.com/photo-1594465919760-441fe5908ab0?q=80&w=1200', category: 'Bridal', title: 'Eternal Elegance', description: 'Understated yet powerful bridal artistry focusing on natural luminosity and classic structural hair styling.' },
  { id: 'g-br-3', url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200', category: 'Bridal', title: 'South Asian Splendor', description: 'Celebrating heritage with bold eyes, vibrant lips, and flawless skin prep tailored for long-form wedding ceremonies.' },

  // MAKEUP
  { id: 'g-mk-1', url: 'https://images.unsplash.com/photo-1481325545291-943f4eee1ad9?q=80&w=1200', category: 'Makeup', title: 'Midnight Glamour', description: 'A sultry, dark-toned evening look perfect for gala events and red-carpet celebrations.' },
  { id: 'g-mk-2', url: 'https://images.unsplash.com/photo-1512495039889-52a3b799c9bc?q=80&w=1200', category: 'Makeup', title: 'Editorial Chic', description: 'High-fashion artistry utilizing avant-garde color palettes and experimental blending techniques.' },
  { id: 'g-mk-3', url: 'https://images.unsplash.com/photo-1522337660859-02fbefce4ffc?q=80&w=1200', category: 'Makeup', title: 'Golden Hour Glow', description: 'Warm, sun-kissed tones that enhance the natural skin texture for a radiant, effortless aesthetic.' },

  // HAIR
  { id: 'g-hr-1', url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1200', category: 'Hair', title: 'Cascading Curls', description: 'Technical styling providing immense volume and structure for events that demand high-impact presence.' },
  { id: 'g-hr-2', url: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=1200', category: 'Hair', title: 'Dimension Highlights', description: 'Precision coloring that adds multi-tonal depth, perfectly synchronized with the client\'s natural movement.' },
  { id: 'g-hr-3', url: 'https://images.unsplash.com/photo-1516726817505-f5ed825624d8?q=80&w=1200', category: 'Hair', title: 'The Sleek Ritual', description: 'A restorative smoothing treatment that transforms frizzy textures into mirror-like reflections of light.' },

  // SKIN
  { id: 'g-sk-1', url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200', category: 'Skin', title: 'Celestial Radiance', description: 'Post-Gold Facial results showing significant firming and a visible increase in cellular luminosity.' },
  { id: 'g-sk-2', url: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200', category: 'Skin', title: 'Clinical Purity', description: 'Deep-cleansing results for blemish-prone skin, focusing on pore refinement and moisture balancing.' },
  { id: 'g-sk-3', url: 'https://images.unsplash.com/photo-1570172619390-4bb96b8d99f8?q=80&w=1200', category: 'Skin', title: 'Botanical Revival', description: 'The power of organic extracts used to soothe sensitive complexions and restore the skin\'s natural barrier.' },

  // THREADING
  { id: 'g-th-1', url: 'https://images.unsplash.com/photo-1596178065887-1138711989f0?q=80&w=1200', category: 'Threading', title: 'Architectural Brows', description: 'Precise geometric shaping that frames the eyes perfectly based on individual facial ratios.' },
  { id: 'g-th-2', url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200', category: 'Threading', title: 'Smooth Canvas', description: 'Full face threading service that removes microscopic fuzz, creating a flawless base for makeup application.' },

  // SALON
  { id: 'g-sl-1', url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200', category: 'Salon', title: 'The Sanctuary', description: 'Our Ottawa reception area, where your luxury transformation journey officially begins.' },
  { id: 'g-sl-2', url: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=1200', category: 'Salon', title: 'Clinical Suite', description: 'The private ritual room where we perform our most advanced medical-grade skin therapies.' },

  // BEFORE & AFTER
  { id: 'g-ba-1', url: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200', category: 'Before & After', title: 'Texture Renewal', description: 'Visible improvement in skin surface texture after a course of our signature clinical peels.' },
  { id: 'g-ba-2', url: 'https://images.unsplash.com/photo-1505944270255-bd2b896e7517?q=80&w=1200', category: 'Before & After', title: 'Lash & Brow Lift', description: 'Dramatic opening of the eyes through our professional lamination and tinting services.' }
];

export const OWNER_INFO = {
  name: 'Janki Khatroja',
  salonName: 'GirlLookedFor You',
  role: 'Master Artist & Founder',
  bio: 'Ottawa\'s elite artist specializing in bridal transformations and medical-grade skin therapy.',
  experience: '10+ Years',
  location: 'Ottawa, Ontario',
  whatsapp: 'https://wa.me/16135550123',
  instagram: 'https://www.instagram.com/glamgirlbyjanki?igsh=bGNhbjVmYmtraTRs',
  contact: {
    email: 'hello@girllookedforyou.com',
    phone: '+1 (613) 555-0123',
    address: '123 Elite Circle, Ottawa, ON K1P 5L1'
  },
  photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200'
};
