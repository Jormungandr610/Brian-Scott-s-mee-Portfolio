import { useEffect, useRef } from 'react'

// Scroll reveals, the progress bar and the project card tilt.
export default function useEffects() {
    const page = useRef(null)

    useEffect(() => {
        const root = page.current
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return
                entry.target.setAttribute('data-in', '')
                observer.unobserve(entry.target)
            })
        }, { threshold: 0.15 })
        root.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))

        function onScroll() {
            const box = root.getBoundingClientRect()
            const distance = box.height - window.innerHeight
            const done = distance > 0 ? Math.min(1, Math.max(0, -box.top / distance)) : 0
            root.style.setProperty('--scroll', done)
        }
        // capture: also works when the page scrolls inside another element
        window.addEventListener('scroll', onScroll, { passive: true, capture: true })

        const cleanups = calm ? [] : [...root.querySelectorAll('.project-card')].map((card) => {
            const move = (e) => {
                const r = card.getBoundingClientRect()
                const x = (e.clientX - r.left) / r.width - 0.5
                const y = (e.clientY - r.top) / r.height - 0.5
                card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-6px)`
            }
            const leave = () => { card.style.transform = '' }
            card.addEventListener('pointermove', move)
            card.addEventListener('pointerleave', leave)
            return () => {
                card.removeEventListener('pointermove', move)
                card.removeEventListener('pointerleave', leave)
            }
        })

        return () => {
            observer.disconnect()
            window.removeEventListener('scroll', onScroll, { capture: true })
            cleanups.forEach((stop) => stop())
        }
    }, [])

    return page
}
