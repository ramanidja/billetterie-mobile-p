import axios from 'axios';

const API_URL = 'http://192.168.1.103:3000';

const client = axios.create({
  baseURL: API_URL,
});

export default client;