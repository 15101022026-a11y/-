import { tour as backstage } from './tour.mjs';
import { trip as gubei } from './trip-84192143.mjs';
import { trip as opera } from './trip-84014485.mjs';
import { trip as heritage } from './trip-82414139.mjs';
import { trip as threeCities } from './trip-80618324.mjs';

// Each entry follows the operator's product ID. Both opera tours share one film.
const operaFilm = 'tour-84014485.mp4';
const sharedFilm = {
  en: 'This video features the five-day opera tour. See the three-day itinerary below for the activities on this trip.',
  zh: '本片与京剧五日游共用。本团为三天两晚，具体安排请看本页日程。',
  hant: '本片與京劇五日遊共用。本團為三天兩晚，具體安排請看本頁行程。'
};

// Trip.com booking calendars, checked in Beijing time. Keep only selectable days.
const checked = '2026-12-21';
const dates = {
  // A missing channel quote does not establish that a tour is sold out.
  '80618324': {},
  '84192143': {
    '2026-12': [29,30],
    '2027-01': [2,4,5,6,9,11,12,13,16,18,19,20,23,25,26,27,30],
    '2027-02': [1,2,3,6,8,9,10,13,15,16,17,20,22,23,24,27],
    '2027-03': [1,2,3,6,8,9,10,13,15,16,17,20,22,23,24,27,29,30,31]
  },
  '84014485': {
    '2026-12': [30,31],
    '2027-01': [1,6,7,8,13,14,15,20,21,22,27,28,29],
    '2027-02': [3,4,5,10,11,12,17,18,19,24,25,26],
    '2027-03': [3,4,5,10,11,12,17,18,19,24,25,26,31]
  },
  '82414139': {
    '2026-12': [26,29,31],
    '2027-01': [2,5,7,9,12,14,16,19,21,23,26,28,30],
    '2027-02': [2,4,6,9,11,13,16,18,20,23,25,27],
    '2027-03': [2,4,6,9,11,13,16,18,20,23,25,27,30]
  }
};

// Display photos are independent of the original video files.
const covers = {
  '84192143': 'poster-84192143.jpg',
  '84014485': 'opera-beijing.jpg',
  '82414139': 'xian-bell-tower.jpg',
  '81825942': 'sight-theatre-1.jpg',
  '80618324': 'pudong-1.jpg'
};
function itinerary(trip, options = {}) {
  return {
    ...trip, extra: true, poster: covers[trip.id], video: `tour-${trip.id}.mp4`,
    checked, departures: dates[trip.id] || {}, ...options
  };
}

const catalogue = [
  itinerary(gubei, {url:'https://my.trip.com/package-tours/detail/84192143?city=1&locale=zh_my'}),
  itinerary(opera, {hidden: true, video: operaFilm, videoNote: sharedFilm, url:'https://my.trip.com/package-tours/detail/84014485?city=1&locale=en_my'}),
  itinerary(heritage, {coverTiles: [5,0], url:'https://www.trip.com/package-tours/detail/from-beijing-1/beijing-group-tour-82414139/'}),
  {...backstage, video: operaFilm, poster: covers[backstage.id]},
  itinerary(threeCities, {url:'https://www.trip.com/package-tours/detail/from-shanghai-2/shanghai-group-tour-80618324/'})
];

// Remove the hidden flag to restore a tour, its activities and its original URL.
export const tours = catalogue.filter(tour => !tour.hidden);
export const hiddenTourIds = catalogue.filter(tour => tour.hidden).map(tour => tour.id);
