"use client"
import { useState, useEffect } from "react"
import { copy, person } from "@/content/site"
import { Icon } from "@/components/ui/Icons"
export function ContactTools() {
  const [message, setMessage] = useState("")
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(person.email)
      setMessage(copy.copied)
    } catch {
      setMessage(copy.copyError)
    }
  }
  return (
    <button className="copy" onClick={copyAddress}>
      <Icon name="copy" />
      <span aria-live="polite">{message || copy.copy}</span>
    </button>
  )
}
export function Clock() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: person.timeZone,
      hour: "2-digit",
      minute: "2-digit",
    })
    const tick = () => setTime(formatter.format(new Date()))
    tick()
    const timer = setInterval(tick, 10000)
    return () => clearInterval(timer)
  }, [])
  return (
    <span>
      {copy.localTime} · {time || "—"}
    </span>
  )
}
