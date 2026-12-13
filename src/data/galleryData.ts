import { CAFE } from './cafeData';

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  category: 'Food' | 'Space' | 'Moments';
  caption: string;
  tilt: number;
};

export const GALLERY_FILTERS = ['All', 'Food', 'Space', 'Moments'] as const;
export type GalleryFilter = (typeof GALLERY_FILTERS)[number];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    src: 'https://images.pexels.com/photos/32300842/pexels-photo-32300842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Croissant filled with cream and strawberries served in the cafe',
    category: 'Food',
    caption: 'strawberry croissants, saturdays only',
    tilt: -3,
  },
  {
    id: 'g2',
    src: 'https://images.pexels.com/photos/7898215/pexels-photo-7898215.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cosy corner of the cafe with warm vintage decor',
    category: 'Space',
    caption: 'the corner everyone fights over',
    tilt: 2,
  },
  {
    id: 'g3',
    src: 'https://images.pexels.com/photos/5047032/pexels-photo-5047032.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Two friends laughing over coffee at the cafe',
    category: 'Moments',
    caption: 'table 4, mid-laughter',
    tilt: -2,
  },
  {
    id: 'g4',
    src: 'https://images.pexels.com/photos/6747870/pexels-photo-6747870.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cappuccino with latte art on a saucer',
    category: 'Food',
    caption: 'a little heart, every morning',
    tilt: 3,
  },
  {
    id: 'g5',
    src: 'https://images.pexels.com/photos/2079452/pexels-photo-2079452.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bookshelf nook in the cafe with warm lighting',
    category: 'Space',
    caption: 'the book nook. take one, leave one',
    tilt: -4,
  },
  {
    id: 'g6',
    src: 'https://images.pexels.com/photos/6612669/pexels-photo-6612669.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Barista pouring milk into a coffee cup',
    category: 'Moments',
    caption: 'rahul doing his magic at the machine',
    tilt: 2,
  },
  {
    id: 'g7',
    src: 'https://images.pexels.com/photos/17653579/pexels-photo-17653579.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Chocolate cake with ice cream served with a cappuccino',
    category: 'Food',
    caption: 'chocolate cake + cappuccino = fixed',
    tilt: -2,
  },
  {
    id: 'g8',
    src: 'https://images.pexels.com/photos/2221925/pexels-photo-2221925.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Warm rustic coffee shop interior with unique lighting',
    category: 'Space',
    caption: 'evening light does this. no filter',
    tilt: 3,
  },
  {
    id: 'g9',
    src: 'https://images.pexels.com/photos/36729778/pexels-photo-36729778.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Group of friends taking a selfie together in the cafe',
    category: 'Moments',
    caption: 'book club survived a whole year!',
    tilt: -3,
  },
  {
    id: 'g10',
    src: 'https://images.pexels.com/photos/28097283/pexels-photo-28097283.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'French toast topped with ice cream and strawberries',
    category: 'Food',
    caption: 'sunday french toast. worth waking up for',
    tilt: 2,
  },
  {
    id: 'g11',
    src: 'https://images.pexels.com/photos/4349811/pexels-photo-4349811.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Barista carefully pouring steamed milk into a cup',
    category: 'Moments',
    caption: 'first latte art heart. we clapped',
    tilt: -2,
  },
  {
    id: 'g12',
    src: 'https://images.pexels.com/photos/36855991/pexels-photo-36855991.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Vintage cafe corner with floral curtains and rustic furniture',
    category: 'Space',
    caption: 'the bungalow window seat',
    tilt: 3,
  },
];

export function whatsappLink(message: string): string {
  return `https://wa.me/${CAFE.phone}?text=${encodeURIComponent(message)}`;
}
