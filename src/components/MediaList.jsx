
import React from 'react'
import { MediaCard } from './MediaCard'
import { MediaModal } from './MediaModal'
import { useState } from 'react'

export const MediaList = ({ data, type, onSelectPerson }) => {
  const [selectedMedia, setSelectedMedia] = useState(null)

  return (
    <div className="relative min-h-screen">

      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_0%,rgba(130,0,0,0.12),transparent_65%)]"></div>

      <div className="relative grid grid-cols-[repeat(auto-fit,minmax(200px,300px))] gap-6 justify-center px-4 py-8">
        {data && data.map(obj => <MediaCard key={obj.id} media={obj} type={type} onSelectPerson={onSelectPerson} onOpen={setSelectedMedia} />)}
      </div>
      {selectedMedia && 
        <MediaModal
          media={selectedMedia}
          type={type}
          onClose={() => setSelectedMedia(null)}
          />
      }

    </div>
  )
}
