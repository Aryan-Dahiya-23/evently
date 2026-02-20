import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      <div className="pointer-events-none absolute -left-20 top-16 h-56 w-56 rounded-full bg-primary-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-orange-300/20 blur-3xl" />

      <div className="wrapper flex min-h-[70vh] items-center justify-center py-12">
        <div className="w-full max-w-2xl rounded-3xl border border-primary-100 bg-white/90 p-8 text-center shadow-sm backdrop-blur-sm md:p-12">
          <p className="p-medium-14 inline-flex rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-primary-700">
            Error 404
          </p>
          <h1 className="h2-bold mt-4">This page took a wrong turn</h1>
          <p className="p-regular-18 mx-auto mt-3 max-w-xl text-gray-600">
            The page you are looking for does not exist, was moved, or the link is outdated.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild className="button w-full sm:w-auto">
              <Link href="/">Back to Home</Link>
            </Button>
            <Button asChild variant="outline" className="button w-full sm:w-auto">
              <Link href="/#events">Explore Events</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
