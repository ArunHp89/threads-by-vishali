import { Link } from 'react-router-dom'
import { StitchLine } from '../components/StitchLine'
import { usePageMeta } from '../lib/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found', 'This page could not be found.')
  return (
    <section className="container-page py-24 text-center sm:py-32">
      <h1 className="text-5xl sm:text-6xl">This thread came loose</h1>
      <StitchLine variant="wave" className="mx-auto mt-5 h-8 w-64 text-madder" />
      <p className="lede mx-auto mt-5 max-w-md">The page you followed doesn’t exist or has moved. The collections are a good place to start again.</p>
      <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/collections" className="btn-primary">
          Browse collections
        </Link>
        <Link to="/" className="btn-outline">
          Go to the homepage
        </Link>
      </div>
    </section>
  )
}
