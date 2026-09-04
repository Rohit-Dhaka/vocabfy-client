import About from "../components/sections/About"
import FAQ from "../components/sections/FAQ"
import FinalCTA from "../components/sections/FinalCTA"
import Hero from "../components/sections/Hero"
import Pricing from "../components/sections/Pricing"



const Home = () => {
  return (
    <main>
        <Hero/>
        <About/>
        <Pricing/>
        <FAQ/>
        <FinalCTA/>
        
    </main>
  )
}

export default Home