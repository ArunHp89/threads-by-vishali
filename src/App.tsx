import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'

// Secondary pages load on demand to keep the first visit fast.
const Collections = lazy(() => import('./pages/Collections'))
const CategoryPage = lazy(() => import('./pages/Category'))
const ProductPage = lazy(() => import('./pages/Product'))
const CustomDesign = lazy(() => import('./pages/CustomDesign'))
const About = lazy(() => import('./pages/About'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="collections" element={<Collections />} />
          <Route path="collections/:slug" element={<CategoryPage />} />
          <Route path="design/:slug" element={<ProductPage />} />
          <Route path="custom-design" element={<CustomDesign />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
