import React, { useState, useEffect } from 'react';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import { movieService } from '../services/api';
import '../styles/Home.css';

const PLACEHOLDER_MOVIES = {
  trending: [
    { id: 1, title: 'Stranger Things', name: 'Stranger Things', overview: 'When a young boy disappears, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.', poster_path: '/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', backdrop_path: '/56v2KjBl7mYG6R8n6rTsaMq1k.jpg', vote_average: 8.6, release_date: '2016-07-15' },
    { id: 2, title: 'The Witcher', name: 'The Witcher', overview: 'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world.', poster_path: '/8WuvvqVq3Rmm0gNeJaEqbFhWq0Q.jpg', backdrop_path: '/vxu9M0h0nZ0TbUzKcfmU5yLJBGD.jpg', vote_average: 8.1, release_date: '2019-12-20' },
    { id: 3, title: 'Money Heist', name: 'Money Heist', overview: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history.', poster_path: '/reEMJA1uzscCbkpeRJeTT2bjLUp.jpg', backdrop_path: '/gsgY9JqPMIuLItXbd2dFgB9lF0o.jpg', vote_average: 8.3, release_date: '2017-05-02' },
    { id: 4, title: 'Dark', name: 'Dark', overview: 'A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes relationships among four families.', poster_path: '/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg', backdrop_path: '/1M53HqY0LsOGR4qzG4oIoUgQILC.jpg', vote_average: 8.8, release_date: '2017-12-01' },
    { id: 5, title: 'Wednesday', name: 'Wednesday', overview: 'Wednesday Addams investigates a murder spree while navigating new relationships at Nevermore Academy.', poster_path: '/9PFonBhy4cQy7Jz20NpMygczOkv.jpg', backdrop_path: '/snklZsv2o0dQZqOgFgV4L7RbkjD.jpg', vote_average: 8.1, release_date: '2022-11-23' },
    { id: 6, title: 'Squid Game', name: 'Squid Game', overview: 'Hundreds of cash-strapped players accept a strange invitation to compete in children\'s games for a tempting prize.', poster_path: '/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg', backdrop_path: '/ovM06PdF3M8wvJh0O8XQzr4t7Tz.jpg', vote_average: 7.8, release_date: '2021-09-17' },
  ],
  topRated: [
    { id: 7, title: 'Breaking Bad', name: 'Breaking Bad', overview: 'A high school chemistry teacher diagnosed with lung cancer turns to manufacturing and selling methamphetamine with a former student.', poster_path: '/ggFHVNu6YYI5L9pCfOacjizRGt.jpg', backdrop_path: '/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg', vote_average: 9.5, release_date: '2008-01-20' },
    { id: 8, title: 'Planet Earth II', name: 'Planet Earth II', overview: 'David Attenborough returns with a new wildlife documentary that shows life in a variety of habitats.', poster_path: '/7WsyChQLEftFiDhRkZUHahFXChJ.jpg', backdrop_path: '/m5zKSKQF6gYRaU3uLk6fGqeuO.jpg', vote_average: 9.4, release_date: '2016-11-06' },
    { id: 9, title: 'Band of Brothers', name: 'Band of Brothers', overview: 'The story of Easy Company of the U.S. Army 101st Airborne Division.', poster_path: '/cqa3sa4N4JBfBQ9VOT6Vw0i9lS.jpg', backdrop_path: '/hW3Iq4B0bN7QvL2YcQj9BQOQZ5O.jpg', vote_average: 9.4, release_date: '2001-09-09' },
    { id: 10, title: 'Chernobyl', name: 'Chernobyl', overview: 'The true story of one of the worst man-made catastrophes in history.', poster_path: '/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg', backdrop_path: '/sHFlYKMjLDhL4WUTi8bnFVNrMj0.jpg', vote_average: 9.3, release_date: '2019-05-06' },
    { id: 11, title: 'The Wire', name: 'The Wire', overview: 'An American crime drama television series set in Baltimore, Maryland.', poster_path: '/eZ9E5tGHPWfa9JZ1BZkV3XkY3O.jpg', backdrop_path: '/dRZq7w0Yt0h3Y2l3L1vZ3fY1e9.jpg', vote_average: 9.3, release_date: '2002-06-02' },
    { id: 12, title: 'Avatar: The Last Airbender', name: 'Avatar: The Last Airbender', overview: 'In a war-torn world of elemental magic, a young boy reawakens to undertake a dangerous mystic quest.', poster_path: '/1PmM7mY2VfY3l0h5l1Z3qY7o9.jpg', backdrop_path: '/2PmM7mY2VfY3l0h5l1Z3qY7o0.jpg', vote_average: 9.2, release_date: '2005-02-21' },
  ],
  action: [
    { id: 13, title: 'Extraction', overview: 'A black-market mercenary who has nothing to lose is hired to rescue the kidnapped son of an imprisoned international crime lord.', poster_path: '/7WsyChQLEftFiDhRkZUHahFXChJ.jpg', backdrop_path: '/m5zKSKQF6gYRaU3uLk6fGqeuO.jpg', vote_average: 7.1, release_date: '2020-04-24' },
    { id: 14, title: 'The Old Guard', overview: 'A covert team of immortal mercenaries is suddenly exposed.', poster_path: '/cqa3sa4N4JBfBQ9VOT6Vw0i9lS.jpg', backdrop_path: '/hW3Iq4B0bN7QvL2YcQj9BQOQZ5O.jpg', vote_average: 7.0, release_date: '2020-07-10' },
    { id: 15, title: '6 Underground', overview: 'Six individuals fake their deaths to form a vigilante squad to take down notorious criminals.', poster_path: '/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg', backdrop_path: '/sHFlYKMjLDhL4WUTi8bnFVNrMj0.jpg', vote_average: 6.5, release_date: '2019-12-13' },
    { id: 16, title: 'Red Notice', overview: 'An FBI profiler pursuing the world\'s most wanted art thief becomes his reluctant partner in crime.', poster_path: '/eZ9E5tGHPWfa9JZ1BZkV3XkY3O.jpg', backdrop_path: '/dRZq7w0Yt0h3Y2l3L1vZ3fY1e9.jpg', vote_average: 6.8, release_date: '2021-11-05' },
    { id: 17, title: 'The Gray Man', overview: 'When a shadowy CIA agent uncovers damning agency secrets, he\'s hunted across the globe by a sociopathic rogue operative.', poster_path: '/1PmM7mY2VfY3l0h5l1Z3qY7o9.jpg', backdrop_path: '/2PmM7mY2VfY3l0h5l1Z3qY7o0.jpg', vote_average: 6.5, release_date: '2022-07-15' },
    { id: 18, title: 'Glass Onion', overview: 'Tech billionaire Miles Bron invites his friends for a getaway on his private Greek island.', poster_path: '/3PmM7mY2VfY3l0h5l1Z3qY7o1.jpg', backdrop_path: '/4PmM7mY2VfY3l0h5l1Z3qY7o2.jpg', vote_average: 7.2, release_date: '2022-12-23' },
  ],
  comedy: [
    { id: 19, title: 'The Hangover', overview: 'Three buddies wake up from a bachelor party in Las Vegas with no memory of the previous night.', poster_path: '/7WsyChQLEftFiDhRkZUHahFXChJ.jpg', backdrop_path: '/m5zKSKQF6gYRaU3uLk6fGqeuO.jpg', vote_average: 7.7, release_date: '2009-06-05' },
    { id: 20, title: 'Superbad', overview: 'Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-fueled party goes awry.', poster_path: '/cqa3sa4N4JBfBQ9VOT6Vw0i9lS.jpg', backdrop_path: '/hW3Iq4B0bN7QvL2YcQj9BQOQZ5O.jpg', vote_average: 7.6, release_date: '2007-08-17' },
    { id: 21, title: 'Step Brothers', overview: 'Two aimless middle-aged losers still living at home are forced to live together when their parents marry.', poster_path: '/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg', backdrop_path: '/sHFlYKMjLDhL4WUTi8bnFVNrMj0.jpg', vote_average: 7.0, release_date: '2008-07-25' },
    { id: 22, title: '21 Jump Street', overview: 'A pair of underachieving cops are sent back to a local high school to blend in and bring down a synthetic drug ring.', poster_path: '/eZ9E5tGHPWfa9JZ1BZkV3XkY3O.jpg', backdrop_path: '/dRZq7w0Yt0h3Y2l3L1vZ3fY1e9.jpg', vote_average: 7.2, release_date: '2012-03-09' },
    { id: 23, title: 'Knives Out', overview: 'A detective investigates the death of a patriarch of an eccentric, combative family.', poster_path: '/1PmM7mY2VfY3l0h5l1Z3qY7o9.jpg', backdrop_path: '/2PmM7mY2VfY3l0h5l1Z3qY7o0.jpg', vote_average: 7.9, release_date: '2019-11-27' },
    { id: 24, title: 'Do Revenge', overview: 'A dethroned popular girl and an unassuming new student team up to exact revenge on each other\'s bullies.', poster_path: '/3PmM7mY2VfY3l0h5l1Z3qY7o1.jpg', backdrop_path: '/4PmM7mY2VfY3l0h5l1Z3qY7o2.jpg', vote_average: 6.8, release_date: '2022-09-16' },
  ],
};

function Home() {
  const [trending, setTrending] = useState(PLACEHOLDER_MOVIES.trending);
  const [topRated, setTopRated] = useState(PLACEHOLDER_MOVIES.topRated);
  const [actionMovies, setActionMovies] = useState(PLACEHOLDER_MOVIES.action);
  const [comedyMovies, setComedyMovies] = useState(PLACEHOLDER_MOVIES.comedy);

  useEffect(() => {
    movieService.getTrending()
      .then((res) => { if (res.data?.results?.length) setTrending(res.data.results); })
      .catch(() => {});

    movieService.getTopRated()
      .then((res) => { if (res.data?.results?.length) setTopRated(res.data.results); })
      .catch(() => {});

    movieService.getByGenre(28)
      .then((res) => { if (res.data?.results?.length) setActionMovies(res.data.results); })
      .catch(() => {});

    movieService.getByGenre(35)
      .then((res) => { if (res.data?.results?.length) setComedyMovies(res.data.results); })
      .catch(() => {});
  }, []);

  const featuredMovie = trending[Math.floor(Math.random() * trending.length)];

  return (
    <div className="home-page">
      <HeroBanner movie={featuredMovie} />
      <div className="home-rows">
        <MovieRow title="Trending Now" movies={trending} />
        <MovieRow title="Top Rated" movies={topRated} />
        <MovieRow title="Action & Adventure" movies={actionMovies} />
        <MovieRow title="Comedies" movies={comedyMovies} />
      </div>
    </div>
  );
}

export default Home;