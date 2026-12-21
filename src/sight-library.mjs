import { readFileSync } from 'node:fs';

const read = name=>JSON.parse(readFileSync(new URL(name, import.meta.url),'utf8'));
export const spots = [...read('attractions-data.json').map(s=>({...s,city:'beijing'})), ...read('city-sights.json')];
export const photos = {...read('attractions-photos.json'), ...read('city-photos.json')};
