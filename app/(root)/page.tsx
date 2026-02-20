import { Suspense } from 'react';
import CategoryFilter from '@/components/shared/CategoryFilter';
import Collection from '@/components/shared/Collection'
import Search from '@/components/shared/Search';
import SkeletonLoading from '@/components/shared/SkeletonLoading';
import { Button } from '@/components/ui/button'
import { IEvent } from '@/lib/database/models/event.model';
import { SearchParamProps } from '@/types';
import Image from 'next/image'
import Link from 'next/link'

type EventsProps = {
  searchText: string,
  category: string,
  page: number
}

async function Events({ searchText, category, page }: EventsProps) {
  let events: { data: IEvent[]; totalPages: number } = { data: [], totalPages: 0 };

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/events/allEvents?query=${searchText}&category=${category}&page=${page}`, {
      method: 'GET',
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const json = await res.json();
      events = {
        data: Array.isArray(json?.data) ? json.data : [],
        totalPages: Number(json?.totalPages) || 0,
      };
    }
  } catch (error) {
    console.error('Failed to load events', error);
  }

  return (
    <Collection
      data={events.data}
      emptyTitle="No Events Found"
      emptyStateSubtext="Come back later"
      collectionType="All_Events"
      limit={6}
      page={page}
      totalPages={events.totalPages}
    />
  )
}

export default function Home({ searchParams }: SearchParamProps) {
  const page = Number(searchParams?.page) || 1;
  const searchText = (searchParams?.query as string) || '';
  const category = (searchParams?.category as string) || '';

  return (
    <>
      <section className="bg-primary-50 bg-dotted-pattern bg-contain py-5 md:py-10">
        <div className="wrapper grid grid-cols-1 gap-5 md:grid-cols-2 2xl:gap-0">
          <div className="flex flex-col justify-center gap-8">
            <h1 className="h1-bold">Host, Connect, Celebrate: Your Events, Our Platform!</h1>
            <p className="p-regular-20 md:p-regular-24">Book and learn helpful tips from 3,168+ mentors in world-class companies with our global community.</p>
            <Button size="lg" asChild className="button w-full sm:w-fit">
              <Link href="#events">
                Explore Now
              </Link>
            </Button>
          </div>

          <Image
            src="/assets/images/hero.png"
            alt="hero"
            width={1000}
            height={1000}
            className="max-h-[70vh] object-contain object-center 2xl:max-h-[50vh]"
          />
        </div>
      </section>

      <section id="events" className="wrapper my-8 flex flex-col gap-8 md:gap-12">
        <h2 className="h2-bold">Trust by <br /> Thousands of Events</h2>

        <div className="flex w-full flex-col gap-5 md:flex-row">
          <Search />
          <CategoryFilter />
        </div>

        <Suspense fallback={<SkeletonLoading length={6} />}>
          <Events
            searchText={searchText}
            category={category}
            page={page}
          />
        </Suspense>

      </section>
    </>
  )
}
