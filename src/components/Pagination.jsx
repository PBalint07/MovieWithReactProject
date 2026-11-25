
import React from 'react'

export const Pagination = ({ page, setPage, totalPages }) => {
    return (
        <div className="flex justify-center items-center gap-4 py-6">

            <button
                className="btn bg-red-900 text-white"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}>

                Előző
            </button>

            <span className="text-white">
                {page} / {totalPages}
            </span>

            <button
                className="btn bg-red-900 text-white"
                disabled={page >= totalPages}
                onClick={() => setPage(page + 1)}>
                  
                Következő
            </button>

        </div>
    )
}
