
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { MediaList } from '../components/MediaList'
import { Loading } from '../components/Loading'
import { getPopularPeople, getPersonDetails, getPersonCredits } from '../utils'
import { Pagination } from '../components/Pagination'

export const Actors = () => {
  const [popularpeople, setPopularPeople] = useState(null)
  const [persondetails, setPersonDetails] = useState(null)
  const [personcredits, setPersonCredits] = useState(null)
  const [selectedPersonId, setSelectedPersonId] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  // MÓDOSÍTVA: oldalankénti színészek lekérése
  useEffect(() => {
    getPopularPeople(page).then(data => {
      setPopularPeople(data.results)
      setTotalPages(Math.min(data.total_pages, 500))
    })
  }, [page])

  useEffect(() => {
    if (selectedPersonId) {
      getPersonDetails(selectedPersonId).then(setPersonDetails)
      getPersonCredits(selectedPersonId).then(setPersonCredits)
    }
  }, [selectedPersonId])

  return (
    <div className='min-h-screen'>
      {popularpeople ? (
        <>
          <MediaList data={popularpeople} type='popularpeople' />
          <Pagination
            page={page}
            setPage={setPage}
            totalPages={totalPages}
          />
        </>
      ) : <Loading />}
    </div>
  )
}
