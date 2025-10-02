'use client';

const items = [
  {
    id: 1,
    name: 'Vintage Camera',
    img: 'https://images.pexels.com/photos/167832/pexels-photo-167832.jpeg',
  },
  {
    id: 2,
    name: 'Modern Chair',
    img: 'https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg',
  },
  {
    id: 3,
    name: 'Laptop Setup',
    img: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
  },
  {
    id: 4,
    name: 'Headphones',
    img: 'https://images.pexels.com/photos/159853/headphones-music-earphones-wireless-159853.jpeg',
  },
  {
    id: 5,
    name: 'Smartwatch',
    img: 'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg',
  },
  {
    id: 6,
    name: 'Sneakers',
    img: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg',
  },
];

export default function CardGrid() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
        >
          <img
            src={item.img}
            alt={item.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
