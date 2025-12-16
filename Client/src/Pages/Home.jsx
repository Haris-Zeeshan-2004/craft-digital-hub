import Blogs from "../Components/Blogs"
import Cards from "../Components/Cards"
import DigitalServices from "../Components/DigitalServices"
import FQA from "../Components/FQA"
import Hero from "../Components/Hero"
import Hero02 from "../Components/Hero02"
// import Testimonials from "../Components/Testimonial"



const Home = () => {
  return (
    <div className="py-10">
      <Hero />
      <Hero02 />

      <DigitalServices />
      <Cards />
      <Blogs />
      {/* <Testimonials /> */}
      <FQA />
    </div>
  )
}

export default Home