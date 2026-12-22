import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => { document.title = `Arien — ${title}` }, [title])
}
