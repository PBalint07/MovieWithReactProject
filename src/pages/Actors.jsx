import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { MediaList } from '../components/MediaList'
import { Loading } from '../components/Loading'
import { getPopularPeople, getPersonDetails, getPersonCredits, searchPeople } from '../utils'
import { Pagination } from '../components/Pagination'
import { PersonModal } from '../components/PersonModal'

export const Actors = () => {
  const [popularpeople, setPopularPeople] = useState(null)
  const [persondetails, setPersonDetails] = useState(null)
  const [personcredits, setPersonCredits] = useState(null)
  const [selectedPersonId, setSelectedPersonId] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')
  const [personError, setPersonError] = useState(false)

  useEffect(() => {
    let active = true
    setPopularPeople(null)

    const request = search.trim()
      ? searchPeople(search.trim(), page)
      : getPopularPeople(page)

    request.then(data => {
      if (active) {
        setPopularPeople(data.results)
        setTotalPages(Math.max(1, Math.min(data.total_pages ?? 1, 500)))
      }
    }).catch(error => {
      console.log(error)
      if (active) {
        setPopularPeople([])
        setTotalPages(1)
      }
    })

    return () => { active = false }
  }, [page, search])

  useEffect(() => {
    if (selectedPersonId === null) return

    let active = true
    setPersonDetails(null)
    setPersonCredits(null) // filmek visszaállítása új színész kiválasztásakor
    setPersonError(false)

    getPersonDetails(selectedPersonId)
      .then(data => {
        if (active) setPersonDetails(data)
      })
      .catch(error => {
        console.log(error)
        if (active) setPersonError(true)
      })

    // kiválasztott színész filmjeinek lekérése
    getPersonCredits(selectedPersonId)
      .then(data => {
        if (active) setPersonCredits(data)
      })
      .catch(error => {
        console.log(error)
        if (active) setPersonCredits([])
      })

    return () => { active = false }
  }, [selectedPersonId])

  return (
    <div className='min-h-screen'>
      <div className="flex justify-center pt-6">
        <input
          type="text"
          placeholder="Színész keresése..."
          className="input bg-[#170909] border-red-900 text-white w-full max-w-md"
          value={search}
          onChange={e => {
            setSearch(e.target.value)
            setPage(1)
          }}
        />
      </div>

      {popularpeople ? (
        <>
          <MediaList
            data={popularpeople}
            type='popularpeople'
            onSelectPerson={setSelectedPersonId}
          />
          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        </>
      ) : <Loading />}

      {selectedPersonId !== null && (
        <PersonModal
          persondetails={persondetails}
          personcredits={personcredits} //  filmek továbbadása
          personError={personError}
          onClose={() => setSelectedPersonId(null)}
        />
      )}
    </div>
  )
}
