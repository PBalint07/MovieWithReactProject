import React from 'react'
import { img_300 } from '../utils'

export const PersonModal = ({ persondetails, personcredits, personError, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#130b0d] text-white border border-red-800/70 rounded-xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-[0_0_45px_rgba(130,0,0,0.35)]"
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Színész adatlapja"
      >

        <div className="sticky top-0 z-10 bg-[#130b0d] border-b border-red-900/50 flex items-center justify-between gap-3 px-5 py-4">
          <h2 className="text-xl font-bold text-red-400">Színész adatlapja</h2>
          <button onClick={onClose} className="btn btn-sm bg-red-900 hover:bg-red-700 text-white border border-red-700">
            Bezárás
          </button>
        </div>

        <div className="p-5 sm:p-7">
          {personError ? (
            <p className="text-red-400">Nem sikerült betölteni a színész adatait.</p>
          ) : persondetails ? (
            <div className="flex flex-col sm:flex-row gap-6 border-b border-red-900/40 pb-7">
              {persondetails.profile_path ? (
                <img
                  src={img_300 + persondetails.profile_path}
                  alt={persondetails.name}
                  className="w-44 sm:w-48 self-start rounded-lg object-cover border border-red-900/40"
                />
              ) : (
                <div className="w-44 h-64 bg-[#251417] rounded-lg flex items-center justify-center text-gray-400">Nincs kép</div>
              )}

              <div className="flex-1 min-w-0">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">{persondetails.name}</h3>
                <p className="mb-2 text-gray-300"><span className="text-red-400 font-semibold">Születési dátum:</span> {persondetails.birthday || 'Nincs adat'}</p>
                <p className="mb-4 text-gray-300"><span className="text-red-400 font-semibold">Születési hely:</span> {persondetails.place_of_birth || 'Nincs adat'}</p>
                <h4 className="font-bold text-lg text-red-400 mb-2">Életrajz</h4>
                <p className="text-gray-300 leading-relaxed whitespace-pre-line max-h-56 overflow-y-auto">{persondetails.biography || 'Nincs életrajz.'}</p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center py-8"><span className="loading loading-spinner text-red-500"></span></div>
          )}

          <h3 className="text-2xl font-bold text-red-400 mt-7 mb-5">Filmográfia</h3>
          {personcredits ? (
            personcredits.length === 0 ? (
              <p className="text-gray-400">Nincs megjeleníthető filmadat.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {personcredits.map(movie => (
                  <div key={movie.credit_id} className="bg-[#200f12] rounded-lg overflow-hidden border border-red-900/40 shadow-md">
                    {movie.poster_path ? (
                      <img
                        src={img_300 + movie.poster_path}
                        alt={movie.title}
                        className="w-full aspect-[2/3] object-cover"
                      />
                    ) : (
                      <div className="w-full aspect-[2/3] flex items-center justify-center bg-[#2b1a1e] text-gray-400">Nincs plakát</div>
                    )}
                    <div className="p-3">
                      <h4 className="font-bold text-white mb-2">{movie.title}</h4>
                      <p className="text-sm text-gray-300">Év: {movie.release_date?.slice(0, 4) || 'Nincs adat'}</p>
                      <p className="text-sm text-gray-300 mt-1">Karakter: {movie.character || 'Nincs adat'}</p>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="flex justify-center py-8"><span className="loading loading-spinner text-red-500"></span></div>
          )}
        </div>
      </div>
    </div>
  )
}
