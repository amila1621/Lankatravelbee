import Hero from '@/components/home/Hero'
import FeaturedTours from '@/components/home/FeaturedTours'
import TourCategories from '@/components/home/TourCategories'
import DestinationHighlights from '@/components/home/DestinationHighlights'
import CarRentalShowcase from '@/components/home/CarRentalShowcase'
import Testimonials from '@/components/home/Testimonials'
import RecentBlogs from '@/components/home/RecentBlogs'

export default function HomePage() {
  return (
    <div>
      <Hero />
      <TourCategories />
      <FeaturedTours />
      <DestinationHighlights />
      <CarRentalShowcase />
      <Testimonials />
      <RecentBlogs />
    </div>
  )
}
