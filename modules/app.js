export function setupBlocksObserver() {
    const cards = Array.from(document.querySelectorAll('.hidden-left, .hidden-right'))

    if (!cards.length) {
        return () => {}
    }

    let lastScrollY = window.scrollY

    const updateCards = (isInitial = false) => {
        const currentScrollY = window.scrollY

        if (!isInitial && currentScrollY === lastScrollY) {
            return
        }

        const scrollingDown = isInitial ? true : currentScrollY > lastScrollY
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight

        cards.forEach((card) => {
            const rect = card.getBoundingClientRect()
            const inViewport = rect.bottom > 0 && rect.top < viewportHeight

            if (!inViewport) {
                return
            }

            const centerY = rect.top + rect.height / 2
            
            // На мобільних екранах показувати відразу при завантаженні (якщо isInitial) або при скролі
            const isMobile = window.innerWidth < 768
            const threshold = isMobile ? viewportHeight * 1.5 : viewportHeight * 0.97

            if (scrollingDown) {
                if (centerY < threshold || (isInitial && isMobile)) {
                    card.classList.add('show')
                }
            } else if (centerY > viewportHeight * 0.55 && !isMobile) {
                card.classList.remove('show')
            }
        })

        lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', () => updateCards(false), { passive: true })

    // Called at boot to check initial state
    setTimeout(() => {
        updateCards(true)
    }, 100)

    return () => {
        window.removeEventListener('scroll', updateCards)
    }
}