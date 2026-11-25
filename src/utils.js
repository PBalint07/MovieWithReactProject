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

export const searchPeople=async ()=>{
    const response=await api.get("/person/popular")
    return response.data.results
}

export const getPersonDetails=async ()=>{
    const response=await api.get(`/person/${id}`)
    return response.data.results
}

export const getPersonCredits=async ()=>{
    const response=await api.get(`/person/${id}/movie_credits`)
    return response.data.results
}

export const getCredits = async (type, id) => {
    const response = await api.get(`/${type}/${id}/credits`)
    return response.data.cast
}



