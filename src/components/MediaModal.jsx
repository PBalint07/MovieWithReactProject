
import React, { useState, useEffect } from 'react'
import AliceCarousel from 'react-alice-carousel'
import 'react-alice-carousel/lib/alice-carousel.css'
import { getCredits, img_300, img_500 } from '../utils'

// JAVÍTVA: a megfelelő Carousel komponens kiválasztása
const Carousel = AliceCarousel.default ?? AliceCarousel

export const MediaModal = ({ media, type, onClose }) => {
    const [cast, setCast] = useState(null)

    useEffect(() => {
        const mediaType = type === 'movie' || type === 'tv' ? type
            : media.media_type === 'tv' || media.first_air_date !== undefined ? 'tv' : 'movie'

        getCredits(mediaType, media.id).then(setCast).catch(() => setCast([]))

    }, [media, type])

    return (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={onClose}>

            <div className="bg-[#170909] text-white border border-red-900 rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto p-5 relative" onClick={e => e.stopPropagation()}>

                {/* Bezárás */}
                <button type="button" onClick={onClose} className="absolute right-3 top-3 btn btn-sm bg-red-900 text-white z-10">
                    X
                </button>

                {/* Film képe */}
                {media.backdrop_path &&
                    <img
                        src={img_500 + media.backdrop_path}
                        alt={media.title || media.name}
                        className="w-full max-h-[330px] object-cover rounded"
                    />
                }

                {/* Film adatai */}
                <h2 className="text-2xl font-bold mt-4">
                    {media.title || media.name}
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                    {media.release_date || media.first_air_date}
                </p>

                <p className="my-4">
                    {media.overview || 'Nincs leírás.'}
                </p>

                {/* Szereplők carousel */}
                <h3 className="text-xl font-bold text-red-400 mb-3">
                    Szereplők
                </h3>

                {cast === null ? (
                    <p>Betöltés...</p>
                ) : cast.length === 0 ? (
                    <p>Nincs szereplőadat.</p>
                ) : (
                    <Carousel
                        // JAVÍTVA: AliceCarousel helyett Carousel
                        mouseTracking
                        disableDotsControls
                        responsive={{
                            0: { items: 2 },
                            600: { items: 3 },
                            900: { items: 5 }
                        }}
                        items={cast.slice(0, 20).map(person => (
                            <div
                                key={person.credit_id || person.id}
                                className="px-2 text-center"
                            >

                                {person.profile_path ? (
                                    <img
                                        src={img_300 + person.profile_path}
                                        alt={person.name}
                                        className="w-full h-36 object-cover rounded"
                                        onDragStart={e => e.preventDefault()}
                                    />
                                ) : (
                                    <div className="h-36 bg-gray-800 rounded flex items-center justify-center">
                                        Nincs kép
                                    </div>
                                )}

                                <p className="font-bold text-sm mt-2">
                                    {person.name}
                                </p>

                                <p className="text-gray-400 text-xs">
                                    {person.character}
                                </p>

                            </div>
                        ))}
                    />
                )}

            </div>
        </div>
    )
}
