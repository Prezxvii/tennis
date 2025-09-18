import cover1 from '../data/cover1.jpg';
import cover2 from '../data/cover2.jpg';
import cover3 from '../data/cover3.jpg';
import cover4 from '../data/cover4.jpg';
import cover5 from '../data/cover5.jpg';
import cover6 from '../data/cover6.jpg';
import cover7 from '../data/cover7.jpg';
import cover8 from '../data/cover8.jpg';
import cover9 from '../data/cover9.jpg';
import cover10 from '../data/cover10.jpg';

export const courts = [
  {
    id: '1',
    name: 'Central Park Tennis Center',
    location: 'New York, NY',
    image: cover1,
    reviews: [
      { id: 'r1', reviewer: 'John S.', rating: 5, text: 'Great public courts, but can get very busy on weekends.' },
      { id: 'r2', reviewer: 'Sarah L.', rating: 4, text: 'Well-maintained, but I wish they had more seating areas.' },
    ],
  },
  {
    id: '2',
    name: 'Lincoln Park Tennis Courts',
    location: 'Chicago, IL',
    image: cover2,
    reviews: [
      { id: 'r3', reviewer: 'Mike T.', rating: 5, text: 'Awesome courts with a beautiful view of the city skyline.' },
    ],
  },
  {
    id: '3',
    name: 'Golden Gate Park Tennis Courts',
    location: 'San Francisco, CA',
    image: cover3,
    reviews: [
      { id: 'r4', reviewer: 'Emily W.', rating: 4, text: 'Nice courts, but parking is a nightmare.' },
    ],
  },
  {
    id: '4',
    name: 'Wimbledon Tennis Club',
    location: 'London, UK',
    image: cover4,
    reviews: [],
  },
  {
    id: '5',
    name: 'Roland Garros Stadium',
    location: 'Paris, France',
    image: cover5,
    reviews: [],
  },
  {
    id: '6',
    name: 'Flushing Meadows Courts',
    location: 'New York, NY',
    image: cover6,
    reviews: [],
  },
  {
    id: '7',
    name: 'Tennis Club de Paris',
    location: 'Paris, France',
    image: cover7,
    reviews: [],
  },
  {
    id: '8',
    name: 'St. Louis Tennis Center',
    location: 'St. Louis, MO',
    image: cover8,
    reviews: [],
  },
  {
    id: '9',
    name: 'Melbourne Park',
    location: 'Melbourne, VIC',
    image: cover9,
    reviews: [],
  },
  {
    id: '10',
    name: 'Queens Club',
    location: 'London, UK',
    image: cover10,
    reviews: [],
  },
];