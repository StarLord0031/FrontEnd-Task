import Header from '../components/header/Header'
import Hero from '../components/hero/Hero'
import Trust from '../components/trust/Trust'
import Steps from '../components/steps/Steps'
import Blog from '../components/blog/Blog'
import Categories from '../components/categories/Categories'
import Contact from '../components/contact/Contact'
import Footer from '../components/footer/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFFFFD] overflow-x-hidden w-full">
      <Header/>
      <Hero/>
      <Trust/>
      <Categories/>
      <Blog/>
      <Steps/>
      
      
      <Contact/>
      <Footer/>
    </div>
  )
}

