import axios from "axios";

const tmdbApi = axios({
    baseURL: process.env.TMDB_API_URL,
    headers: {
        Authorization: `Bearer ${process.env.TMDB_API_URL}`,
        "Content-Type": 'application/json'
    }
});

export default tmdbApi;