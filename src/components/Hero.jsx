// import React from 'react'

import {useGSAP} from "@gsap/react";
import { SplitText, gsap  } from "gsap/all";


const Hero = () => {

    useGSAP(() => {
        const heroSplit = new SplitText(
            '.title', {type: 'chars, words'}
        )
        const paragraphSplit = new SplitText(
            '.subtitle', {type: "lines"}
        )

        heroSplit.chars.forEach((char) => {
            char.classList.add("text-gradient")
        })
        gsap.fromTo(heroSplit.chars, {
            y:50,
        }, {
            y: 0,
            // repeat: -1,
            // yoyo: true,
            // delay: -1,
            stagger: 0.06,
            ease: "expo.Out",
        })

        gsap.fromTo(paragraphSplit.lines,
            {
                y: 30,
                opacity: 0,
            },{
                y: 0,
                opacity: 1,
                stagger: 0.06,
                delay: 1,
            })

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#hero",
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            }
        })

        tl.to('.right-leaf', {
            y: 250,
            ease: "bounce.In",
            // duration: 1,
        })
        tl.to('.left-leaf', {
            y: -250,
            ease: "bounce.In",
            // duration: 1,
        })




    }, [])

    return (

        <>
            <section id="hero" className="noisy">
                <h1 className="title">MOJITO</h1>
                <img
                    src="/images/hero-left-leaf.png"
                    alt="leaf left"
                    className="left-leaf"
                /><img
                    src="/images/hero-right-leaf.png"
                    alt="leaf right"
                    className="right-leaf"
                />

                <div className="body">
                    <div className="content">
                        <div className="space-y-5 hidden md:block">
                            <p> Cool. Crisp. Classic </p>
                            <p className="subtitle">
                                Sip the spirit <br/> with a break of the summer
                            </p>
                        </div>
                        <div className="view-cocktails">
                            <p className="subtitle">
                                Every cocktail on our
                                menu is a blend of
                                premium ingredients,
                                creative flair, and
                                timeless recipes —
                                designed to delight
                                your senses.
                            </p>
                            <a href="#cocktails" >View CockTails</a>
                        </div>
                    </div>
                </div>

            </section>
        </>
    )
}
export default Hero
