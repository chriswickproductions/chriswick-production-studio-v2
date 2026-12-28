import { useEffect, useRef } from 'react'
import { profile } from '../data/site.js'
import { mountWalkthrough } from './walkthrough.js'
import './walkthrough.css'

export default function Websites() {
  const page = useRef(null)
  useEffect(() => mountWalkthrough(page.current, profile.booking), [])
  return <main className="cw-web" ref={page} />
}
