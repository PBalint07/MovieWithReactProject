import axios from "axios"

export const img_300='https://image.tmdb.org/t/p/w300';
export const img_500='https://image.tmdb.org/t/p/w500';

const api=axios.create({
    baseURL:"https://api.themoviedb.org/3",
    params:{
        api_key:import.meta.env.VITE_TMDB_API_KEY,
        language:"hu-HU",
        iclude_adult:false,
        sort_by:"popularity.desc"

    }
})

export const getTrendings=async ()=>{
    const response=await api.get("/trending/all/week")
    return response.data.results
}

export const getMovies=async ()=>{
    const response=await api.get("/discover/movie")
    return response.data.results
}

export const getTv=async ()=>{
    const response=await api.get("/discover/tv")
    return response.data.results
}

export const getPopularPeople = async (page = 1) => {
    const response = await api.get('/person/popular', {
        params: {page}
    })
    return response.data
}

export const searchPeople = async (query, page = 1) => {
    const response = await api.get('/search/person', {
        params: { query, page }
    })
    return response.data
}
export const getPersonDetails = async (id)=>{
    const response = await api.get(`/person/${id}`)
    return response.data
}

export const getPersonCredits=async (id)=>{
    const response=await api.get(`/person/${id}/movie_credits`)
    return response.data.cast
}

export const getCredits = async (type, id) => {
    const response = await api.get(`/${type}/${id}/credits`)
    return response.data.cast
}




// ÚJ: filmek és sorozatok keresése a közös keresőoldalon
export const getSearchMedia = async (query, page = 1) => {
    const response = await api.get('/search/multi', {
        params: { query, page }
    })
    return {
        ...response.data,
        results: response.data.results.filter(item => item.media_type === 'movie' || item.media_type === 'tv')
    }
}
