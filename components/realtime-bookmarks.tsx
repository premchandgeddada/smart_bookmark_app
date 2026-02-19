'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { deleteBookmark } from '@/app/actions'

type Bookmark = {
  id: string
  title: string
  url: string
  created_at: string
}

export default function RealtimeBookmarks({
  serverBookmarks,
}: {
  serverBookmarks: Bookmark[]
}) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(serverBookmarks)
  const supabase = createClient()

  useEffect(() => {
    setBookmarks(serverBookmarks)
  }, [serverBookmarks])

  useEffect(() => {
    const channel = supabase
      .channel('realtime bookmarks')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'bookmarks' },
        (payload) => {
          setBookmarks((current) => [payload.new as Bookmark, ...current])
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'bookmarks' },
        (payload) => {
          setBookmarks((current) =>
            current.filter((bookmark) => bookmark.id !== payload.old.id)
          )
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])

  if (bookmarks.length === 0) {
    return (
      <div className="mt-20 text-center">
        <p className="text-sm text-gray-400">No bookmarks yet.</p>
      </div>
    )
  }

  return (
    <ul className="grid grid-cols-1 gap-4">
      {bookmarks.map((bookmark) => (
        <li
          key={bookmark.id}
          className="group relative flex items-center justify-between rounded-2xl bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] ring-1 ring-gray-900/5 transition-all hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:ring-gray-900/10"
        >
          <div className="flex min-w-0 flex-col gap-1">
            <a
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-[15px] font-semibold text-gray-900 decoration-gray-300 decoration-1 underline-offset-4 hover:underline"
            >
              {bookmark.title}
            </a>
            <p className="truncate text-[13px] text-gray-400 font-medium tracking-wide">
              {new URL(bookmark.url).hostname.replace('www.', '')}
            </p>
          </div>
          
          <button
            onClick={() => deleteBookmark(bookmark.id)}
            className="ml-4 opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100 text-[13px] font-medium text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-full"
            aria-label="Delete bookmark"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}