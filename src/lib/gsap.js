// Ponto único de configuração do GSAP.
// Os plugins precisam ser "registrados" uma vez antes de serem usados;
// importando gsap daqui em todo o projeto, garantimos isso.
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin)

export { gsap, useGSAP, ScrollTrigger, SplitText }
