"use client"
import { useState, useEffect, useRef } from "react"
import { copy, person } from "@/content/site"
import { edition } from "@/content/folio"
import { Icon } from "../ui/Icons"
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
    <button className="copy" onClick={copyAddress} aria-live="polite">
      {message || copy.copy}
    </button>
  )
}
export function Clock() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: person.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
    const tick = () => setTime(format.format(new Date()))
    tick()
    const timer = setInterval(tick, 10000)
    return () => clearInterval(timer)
  }, [])
  return (
    <>
      {edition.location}
      <br />({edition.zone}) {time}
    </>
  )
}
export function FormDialog({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button onClick={() => ref.current?.showModal()}>{edition.write}</button>
      <dialog className="mail-dialog" ref={ref} aria-label={edition.write}>
        <button
          aria-label={copy.close}
          className="mail-close"
          onClick={() => ref.current?.close()}
        >
          <Icon name="close" size={30} />
        </button>
        {children}
      </dialog>
    </>
  )
}
