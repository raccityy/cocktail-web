import { ScrollTrigger, SplitText, gsap } from "gsap/all";
import NavBar from "./components/NavBar.jsx";
import Hero from "./components/Hero.jsx";


gsap.registerPlugin(ScrollTrigger, SplitText);


const App = () => {
    return (
        <main>
            <NavBar />
            <Hero />
            <div  style={{ height: "100vh" }}>
                hi
            </div>
        </main>
    )
}
export default App
