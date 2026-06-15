import { ScrollTrigger, SplitText, gsap } from "gsap/all";


gsap.registerPlugin(ScrollTrigger, SplitText);


const App = () => {
    return (
        <div className="flex-center h-[100vh]">
            <h1 className='text-indigo-200 text-9xl'>Hello World!</h1>
        </div>
    )
}
export default App
