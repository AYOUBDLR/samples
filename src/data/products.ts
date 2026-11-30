import sephoraBagImg from '../assets/images/hd_sephora_bag_1795911905918.jpg';
import elfPrimerImg from '../assets/images/hd_elf_primer_1795911905511.jpg';
import stanleyBarbieImg from '../assets/images/hd_stanley_barbie_1795911905729.jpg';
import valentinoRomaImg from '../assets/images/hd_valentino_roma_1795911906401.jpg';
import sephoraGreenBagImg from '../assets/images/hd_sephora_green_bag_1795917376027.jpg';
import warmMuskImg from '../assets/images/hd_warm_musk_set_1795917376553.jpg';
import vsVanillaImg from '../assets/images/hd_vs_vanilla_1795911906795.jpg';
import gucciFloraImg from '../assets/images/hd_gucci_flora_1795911906509.jpg';
import yslLibreImg from '../assets/images/hd_ysl_libre_1795911907311.jpg';
import stanleyFloralImg from '../assets/images/hd_stanley_floral_1795911908787.jpg';
import amikaPackImg from '../assets/images/hd_amika_pack_1795911909214.jpg';
import lattafaYaraImg from '../assets/images/hd_lattafa_yara_1795917374894.jpg';
import nuxeOilImg from '../assets/images/hd_nuxe_florale_oil_1795917376659.jpg';
import sephoraPerfumeImg from '../assets/images/hd_sephora_perfume_1795911908335.jpg';
import laneigeKissesImg from '../assets/images/hd_laneige_kisses_1795911967030.jpg';
import clarinsSerumImg from '../assets/images/hd_clarins_double_serum_1795917377717.jpg';
import muglerAlienImg from '../assets/images/hd_mugler_alien_1795911910540.jpg';
import floraOrchidImg from '../assets/images/hd_gucci_flora_orchid_1795917378023.jpg';

export interface SampleProduct {
  id: string;
  title: string;
  image: string;
  rating: string;
  claimedCount: number;
  originalPrice: string;
}

export const SAMPLE_PRODUCTS: SampleProduct[] = [
  {
    id: 'p01',
    title: 'Sephora Favorites',
    image: sephoraBagImg,
    rating: '4.8',
    claimedCount: 309,
    originalPrice: '$42.00',
  },
  {
    id: 'p02',
    title: 'e.l.f. Power Grip Primer',
    image: elfPrimerImg,
    rating: '5.0',
    claimedCount: 159,
    originalPrice: '$0.00',
  },
  {
    id: 'p03',
    title: 'Stanley is Barbie',
    image: stanleyBarbieImg,
    rating: '5.0',
    claimedCount: 171,
    originalPrice: '$78.00',
  },
  {
    id: 'p04',
    title: 'Valentino Born in Roma',
    image: valentinoRomaImg,
    rating: '4.8',
    claimedCount: 379,
    originalPrice: '$0.00',
  },
  {
    id: 'p05',
    title: 'Sephora Favorites Green Bag',
    image: sephoraGreenBagImg,
    rating: '4.6',
    claimedCount: 229,
    originalPrice: '$49.00',
  },
  {
    id: 'p06',
    title: 'St. Ives Soothing Body',
    image: '/assets/products/p06.png',
    rating: '4.9',
    claimedCount: 352,
    originalPrice: '$21.00',
  },
  {
    id: 'p07',
    title: 'Warm Musk',
    image: warmMuskImg,
    rating: '4.8',
    claimedCount: 457,
    originalPrice: '$38.00',
  },
  {
    id: 'p08',
    title: "Victoria's Secret Bare Vanilla",
    image: vsVanillaImg,
    rating: '5.0',
    claimedCount: 447,
    originalPrice: '$44.95',
  },
  {
    id: 'p09',
    title: 'Evil Queen',
    image: '/assets/products/p09.png',
    rating: '4.7',
    claimedCount: 392,
    originalPrice: '$44.00',
  },
  {
    id: 'p10',
    title: 'Gucci Flora Gorgeous Jasmine',
    image: gucciFloraImg,
    rating: '4.9',
    claimedCount: 330,
    originalPrice: '$99.00',
  },
  {
    id: 'p11',
    title: 'Libre Eau de Parfum',
    image: yslLibreImg,
    rating: '4.8',
    claimedCount: 368,
    originalPrice: '$98.95',
  },
  {
    id: 'p12',
    title: 'Stanley LoveShackFancy',
    image: stanleyFloralImg,
    rating: '5.0',
    claimedCount: 157,
    originalPrice: '$84.00',
  },
  {
    id: 'p13',
    title: 'Amika Pack',
    image: amikaPackImg,
    rating: '4.7',
    claimedCount: 273,
    originalPrice: '$31.00',
  },
  {
    id: 'p14',
    title: 'Dove MenCare Pack',
    image: '/assets/products/p14.png',
    rating: '4.7',
    claimedCount: 376,
    originalPrice: '$45.00',
  },
  {
    id: 'p15',
    title: "L'Oreal Paris",
    image: '/assets/products/p15.png',
    rating: '4.6',
    claimedCount: 477,
    originalPrice: '$0.00',
  },
  {
    id: 'p16',
    title: 'Skims Shapewear',
    image: '/assets/products/p16.png',
    rating: '5.0',
    claimedCount: 191,
    originalPrice: '$68.00',
  },
  {
    id: 'p17',
    title: 'Fenty Beauty Gloss',
    image: '/assets/products/p17.png',
    rating: '4.6',
    claimedCount: 213,
    originalPrice: '$21.00',
  },
  {
    id: 'p18',
    title: 'Sol de Janeiro Mist',
    image: '/assets/products/p18.png',
    rating: '4.6',
    claimedCount: 216,
    originalPrice: '$38.00',
  },
  {
    id: 'p19',
    title: 'Lattafa Yara',
    image: lattafaYaraImg,
    rating: '4.6',
    claimedCount: 484,
    originalPrice: '$45.00',
  },
  {
    id: 'p20',
    title: 'e.l.f. Power Grip Primer Duo',
    image: '/assets/products/p20.png',
    rating: '4.7',
    claimedCount: 284,
    originalPrice: '$0.00',
  },
  {
    id: 'p21',
    title: 'Nuxe',
    image: nuxeOilImg,
    rating: '4.9',
    claimedCount: 253,
    originalPrice: '$0.00',
  },
  {
    id: 'p22',
    title: 'Dove Skincare',
    image: '/assets/products/p22.png',
    rating: '4.9',
    claimedCount: 467,
    originalPrice: '$0.00',
  },
  {
    id: 'p23',
    title: 'Sephora Favorites Perfume',
    image: sephoraPerfumeImg,
    rating: '4.9',
    claimedCount: 326,
    originalPrice: '$57.00',
  },
  {
    id: 'p24',
    title: "Laneige Berries 'N Choco Kisses",
    image: laneigeKissesImg,
    rating: '4.8',
    claimedCount: 246,
    originalPrice: '$0.00',
  },
  {
    id: 'p25',
    title: 'e.l.f. The All Day',
    image: '/assets/products/p25.png',
    rating: '4.9',
    claimedCount: 442,
    originalPrice: '$0.00',
  },
  {
    id: 'p26',
    title: 'Clarins Paris Double Serum',
    image: clarinsSerumImg,
    rating: '4.7',
    claimedCount: 467,
    originalPrice: '$399.00',
  },
  {
    id: 'p27',
    title: 'Eau De Soin Parfumée Spray',
    image: '/assets/products/p27.png',
    rating: '4.7',
    claimedCount: 489,
    originalPrice: '$74.00',
  },
  {
    id: 'p28',
    title: 'Mugler Alien Eau de Parfum',
    image: muglerAlienImg,
    rating: '4.8',
    claimedCount: 421,
    originalPrice: '$140.00',
  },
  {
    id: 'p29',
    title: 'Marshall Emberton II',
    image: '/assets/products/p29.png',
    rating: '4.8',
    claimedCount: 231,
    originalPrice: '$48.00',
  },
  {
    id: 'p30',
    title: 'Flora Gorgeous Orchid',
    image: floraOrchidImg,
    rating: '4.6',
    claimedCount: 281,
    originalPrice: '$149.00',
  },
];
