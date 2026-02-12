import { ApodParams, ApodResponse } from '../types/nasa';

const API_KEY = 'onBruwg0mVJHUinmq4mVnQXILyUObJH2d7v8LuV4';
const BASE_URL = 'https://api.nasa.gov/planetary/apod';

export const fetchApod = async (params: ApodParams = {}): Promise<ApodResponse | ApodResponse[]> => {
  const url = new URL(BASE_URL);
  url.searchParams.append('api_key', API_KEY);
  
  if (params.date) url.searchParams.append('date', params.date);
  if (params.start_date) url.searchParams.append('start_date', params.start_date);
  if (params.end_date) url.searchParams.append('end_date', params.end_date);
  if (params.count) url.searchParams.append('count', params.count.toString());
  if (params.thumbs) url.searchParams.append('thumbs', 'true');

  try {
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`Error en API NASA: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error al obtener APOD:', error);
    throw error;
  }
};
