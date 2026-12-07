import type { ReactNode } from 'react'
import './Tag.css'

export default function Tag({ children }: { children: ReactNode }) {
  return <li className="tag">{children}</li>
}
