export const getCategory = (title) => {
  if (title && title.toLowerCase().includes('luxury')) return 'Luxury';
  if (title && title.toLowerCase().includes('value')) return 'Value';
  if (title && title.toLowerCase().includes('economy')) return 'Economy';
  if (title && title.toLowerCase().includes('family')) return 'Family';
  if (title && title.toLowerCase().includes('adventure')) return 'Adventure';
  if (title && title.toLowerCase().includes('honeymoon')) return 'Honeymoon';
  if (title && title.toLowerCase().includes('wildlife')) return 'Wildlife';
  if (title && title.toLowerCase().includes('heritage')) return 'Heritage';
  if (title && title.toLowerCase().includes('cultural')) return 'Cultural';
  return 'Tour';
};

export const getBadgeColor = (category) => {
  const colors = {
    'Luxury': 'bg-amber-500',
    'Value': 'bg-blue-500',
    'Economy': 'bg-lime-500',
    'Family': 'bg-purple-500',
    'Adventure': 'bg-red-500',
    'Honeymoon': 'bg-pink-500',
    'Wildlife': 'bg-green-600',
    'Heritage': 'bg-yellow-600',
    'Cultural': 'bg-indigo-500',
    'Tour': 'bg-lime-600'
  };
  return `${colors[category] || 'bg-lime-600'} text-white`;
};

export const getPriceLevel = (title) => {
  if (title && title.toLowerCase().includes('luxury')) return 3;
  if (title && title.toLowerCase().includes('value')) return 2;
  return 1;
};

export const getDuration = (title, defaultDuration) => {
  const durationMatch = title && title.match(/(\d+)\s*Nights?/i);
  return durationMatch ? `${durationMatch[1]} Nights` : defaultDuration;
};

export const getImageUrl = (image) => {
  if (!image) return '/static/images/default_tour_image.jpg';
  
  // If it's already a full URL, return it as is
  if (image.startsWith('http')) return image;
  
  // If it's a path starting with /static/, return it as is
  if (image.startsWith('/static/')) return image;
  
  // If it's just a filename, prepend the uploads path
  if (!image.includes('/')) return `/static/uploads/${image}`;
  
  // Otherwise, return the image as is
  return image;
};
