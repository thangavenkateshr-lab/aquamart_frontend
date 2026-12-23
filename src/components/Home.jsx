import About from "./layouts/About"
import Category from "./layouts/Category"
import Hero from "./layouts/Hero"
import MetaData from "./layouts/MetaData"
export const Home = () => {
    return(
        <div>
            <MetaData title={'Home'}/>
            <Hero/>
            <Category/>
            <About/>
        </div>
    )
}