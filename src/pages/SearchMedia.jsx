import React, { useState, useEffect } from 'react'
import { MediaList } from '../components/MediaList'
import { Pagination } from '../components/Pagination'
import { getSearchMedia } from '../utils'

export const SearchMedia = () => {
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searchCount, setSearchCount] = useState(0) 

  
  useEffect(() => {
    if (!query) return

    let active = true
    getSearchMedia(query, page).then(data => {
      if (active) {
        setResults(data.results)
        setTotalPages(Math.max(1, Math.min(data.total_pages ?? 1, 500)))
        setLoading(false)
      }
    }).catch(err => {
      console.log(err)
      if (active) {
        setError('Nem sikerült lekérni a találatokat.')
        setLoading(false)
      }
    })

    return () => { active = false }
  }, [query, page, searchCount])

  
  const handleSearch = (e) => {
    e.preventDefault()
    setResults([])
    setError('')
    setLoading(search.trim() !== '')
    setPage(1)
    setQuery(search.trim())
    setSearchCount(searchCount + 1)
  }

  return (
    <div className="min-h-screen bg-[#111827] text-white px-4 py-8">
      <h1 className="text-2xl font-bold text-center mb-6">Filmek és sorozatok keresése</h1>

      
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row justify-center gap-3 max-w-2xl mx-auto">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Film vagy sorozat címe..."
          aria-label="Film vagy sorozat keresése"
          className="input w-full flex-1 bg-[#170909] text-white border border-red-900 focus:border-red-500 outline-none"
        />
        <button type="submit" className="btn bg-red-900 hover:bg-red-700 text-white border border-red-700">
          Keresés
        </button>
      </form>

      
      {loading ? (
        <p className="text-center mt-10 text-gray-300">Keresés folyamatban...</p>
      ) : error ? (
        <p className="text-center mt-10 text-red-400">{error}</p>
      ) : !query ? (
        <p className="text-center mt-10 text-gray-400">Írj be egy film- vagy sorozatcímet a kereséshez.</p>
      ) : (
        <>
          {results.length === 0
            ? <p className="text-center mt-10 text-gray-400">Nincs film vagy sorozat ezen az oldalon.</p>
            : <MediaList data={results} type="search" />
          }
          <Pagination page={page} setPage={nextPage => {
            setLoading(true)
            setPage(nextPage)
          }} totalPages={totalPages} />
        </>
      )}
    </div>
  )
}
