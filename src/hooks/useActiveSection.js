import { useEffect, useState } from 'react'

/**
 * Recebe os ids das seções (ex.: ['inicio', 'sobre']) e retorna o id da
 * que está no meio da tela agora.
 *
 * IntersectionObserver é uma API do navegador que avisa quando um elemento
 * entra ou sai de uma área da tela, sem precisar calcular nada no scroll.
 * O rootMargin '-45% 0px -55% 0px' reduz essa área a uma linha fina no meio
 * da tela: a seção que cruzar essa linha é a ativa.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  const key = ids.join(',')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -55% 0px' },
    )

    key.split(',').forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [key])

  return active
}
