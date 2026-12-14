import Lenis from 'lenis'; import gsap from 'gsap';
export const scenes=['hero','about','work','journey','skills','awards','contact'];
export const heights=[230,280,460,240,280,320,240];
export const ranges=[[0,45],[45,90],[90,140],[140,165],[165,180],[180,189],[45,0]];
export const clamp=(x:number)=>Math.max(0,Math.min(1,x));
export function director(){const lenis=new Lenis({lerp:.075,smoothWheel:true,wheelMultiplier:.9,touchMultiplier:1.4});history.scrollRestoration='manual';gsap.ticker.lagSmoothing(0);gsap.ticker.add(t=>lenis.raf(t*1000));return lenis;}
