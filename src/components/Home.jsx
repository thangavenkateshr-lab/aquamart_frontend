import About from "./layouts/About"
import Category from "./layouts/Category"
import Hero from "./layouts/Hero"
export const Home = () => {
    return(
        <div>
            <Hero/>
            <Category/>
            <About/>
        </div>
    )
}