import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { addBookmark, signOut } from './actions'
import RealtimeBookmarks from '@/components/realtime-bookmarks'

export default async function Home() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: bookmarks } = await supabase
    .from('bookmarks')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-gray-900 selection:bg-gray-900 selection:text-white">
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-20">
        
        {/* Header Section */}
        <div className="mb-10 flex items-baseline justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
              Manage Your Bookmarks
            </h1>
            <p className="mt-1 text-sm font-medium text-gray-500">
              {user.email}
            </p>
          </div>

          <form
            action={async () => {
              'use server'
              await signOut()
            }}
          >
            <button className="rounded-full bg-white px-4 py-2 text-[13px] font-medium text-gray-600 shadow-sm ring-1 ring-gray-900/5 transition-colors hover:bg-gray-50 hover:text-gray-900">
              Sign Out
            </button>
          </form>
        </div>

        {/* Minimal Input Form - FIXED: Button is now beside the inputs */}
        <div className="mb-12">
          <form action={addBookmark} className="flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-900/5 transition-shadow focus-within:shadow-md hover:shadow-md focus-within:ring-gray-900/10">
              <input
                type="text"
                name="title"
                placeholder="Title"
                required
                className="w-1/3 min-w- bg-transparent px-5 py-4 text-[15px] font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              <div className="h-6 w-px bg-gray-100" />
              <input
                type="url"
                name="url"
                placeholder="Paste URL..."
                required
                className="flex-1 bg-transparent px-5 py-4 text-[15px] text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
            </div>
            
            <button
              type="submit"
              className="group flex h- w- shrink-0 items-center justify-center rounded-2xl bg-gray-900 text-white shadow-md transition-transform active:scale-95 hover:bg-gray-800"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5 transition-transform group-hover:rotate-90"
              >
                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
              </svg>
            </button>
          </form>
        </div>

        {/* Bookmarks List */}
        <div className="space-y-4">
          <RealtimeBookmarks serverBookmarks={bookmarks || []} />
        </div>
      </div>
    </div>
  )
}