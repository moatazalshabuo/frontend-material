import React, { ReactNode } from 'react'

export default function PageHead({title,detils,children}:{title:string,detils:string,children?:ReactNode}) {
  return (
    <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
  <div>
    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
      {title}
    </h1>
    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">
      {detils}
    </p>
  </div>

  <div className="flex flex-wrap items-center gap-3">
    {children}
  </div>
</div>
  )
}
