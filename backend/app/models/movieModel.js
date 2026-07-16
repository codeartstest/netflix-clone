const { v4: uuidv4 } = require('uuid');

const movies = [
  {
    id: '1',
    title: 'Stranger Things',
    description: 'A group of kids uncover supernatural mysteries in their small town.',
    genre: 'Sci-Fi',
    releaseYear: 2016,
    rating: 8.7,
    thumbnail: '/thumbnails/stranger-things.jpg'
  },
  {
    id: '2',
    title: 'The Crown',
    description: 'The political rivalries and personal intrigues behind Queen Elizabeth II\'s reign.',
    genre: 'Drama',
    releaseYear: 2016,
    rating: 8.6,
    thumbnail: '/thumbnails/the-crown.jpg'
  },
  {
    id: '3',
    title: 'Money Heist',
    description: 'A criminal mastermind plans the biggest heist in recorded history.',
    genre: 'Action',
    releaseYear: 2017,
    rating: 8.2,
    thumbnail: '/thumbnails/money-heist.jpg'
  },
  {
    id: '4',
    title: 'Dark',
    description: 'A missing child sets four families on a frantic hunt for answers.',
    genre: 'Sci-Fi',
    releaseYear: 2017,
    rating: 8.8,
    thumbnail: '/thumbnails/dark.jpg'
  },
  {
    id: '5',
    title: 'Narcos',
    description: 'Chronicles the rise and fall of drug kingpin Pablo Escobar.',
    genre: 'Crime',
    releaseYear: 2015,
    rating: 8.8,
    thumbnail: '/thumbnails/narcos.jpg'
  },
  {
    id: '6',
    title: 'Ozark',
    description: 'A financial advisor drags his family to the Ozarks where he launders money.',
    genre: 'Crime',
    releaseYear: 2017,
    rating: 8.5,
    thumbnail: '/thumbnails/ozark.jpg'
  }
];

function getAllMovies() {
  return movies;
}

function getMovieById(id) {
  return movies.find(m => m.id === id) || null;
}

function searchMovies(query) {
  const lowerQuery = query.toLowerCase();
  return movies.filter(m =>
    m.title.toLowerCase().includes(lowerQuery) ||
    m.genre.toLowerCase().includes(lowerQuery) ||
    m.description.toLowerCase().includes(lowerQuery)
  );
}

module.exports = { getAllMovies, getMovieById, searchMovies };