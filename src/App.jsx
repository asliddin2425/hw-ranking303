import { Filter } from './components/Filter/Filter'
import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header/'
import { Main } from './components/Main/Main'
import { RatingPage } from './components/RatingPage/RatingPage'
export function App() { 
  return (
    <>
      <Header />
      <RatingPage />
      <Filter />
      <Main />
      <Footer/>
    </>
  )
  
}