import { Route, Routes } from 'react-router-dom'

import { Layout } from '@/components/Layout'
import About from '@/pages/About'
import ArrowBuilder from '@/pages/ArrowBuilder'
import ComingSoon from '@/pages/ComingSoon'
import Credits from '@/pages/Credits'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import ProductRoute from '@/pages/ProductPage'
import Quiz from '@/pages/Quiz'
import Shop from '@/pages/Shop'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:id" element={<ProductRoute />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="builder" element={<ArrowBuilder />} />
        <Route path="credits" element={<Credits />} />
        <Route
          path="learn"
          element={
            <ComingSoon
              title="Learn"
              blurb="Plain-language guides, starting with how to choose arrow spine."
            />
          }
        />
        <Route
          path="clubs"
          element={
            <ComingSoon
              title="Clubs and schools"
              blurb="Bulk arrow builds and beginner bundles for clubs, school programs, camps and ranges."
            />
          }
        />
        <Route
          path="privacy"
          element={
            <ComingSoon
              title="Privacy policy"
              blurb="Our plain-language privacy policy is being written. In short: we only collect what fitting needs, and we never sell your data."
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
