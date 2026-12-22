import { useEffect } from "react"
import Aos from 'aos'
import 'aos/dist/aos.css'

export function AosInit(){

    useEffect(() =>{
        Aos.init({
            duration: 600,
            offset: 40,
            disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            once: true
        })
    }, [])


    return null
}