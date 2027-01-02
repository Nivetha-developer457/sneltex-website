import { useEffect, useRef } from 'react'
import './Cursor.css'

function Cursor() {
  const dot = useRef(null)

  useEffect(() => {
    const move = (e) => {
      dot.current.style.left = e.clientX + 'px'
      dot.current.style.top = e.clientY + 'px'
      dot.current.classList.toggle('big', !!e.target.closest('h1, h2'))
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return <div className="cursor" ref={dot}></div>
}

export default Cursor