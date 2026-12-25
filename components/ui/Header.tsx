"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useRef, useState } from "react"
import { nav, person, copy } from "@/content/site"
import { Flower, Icon } from "./Icons"
export function Header() {
  const pathname = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const links = nav.map(({ href, label }, i) => (
    <Link
      className={i === 2 ? "button ink" : "text-link"}
      key={href}
      tabIndex={0}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      onClick={() => dialog.current?.close()}
    >
      {label}
      {i === 2 && <Icon name="upRight" size={17} />}
    </Link>
  ))
  return (
    <header className="wrap header" id="top">
      <Link tabIndex={0} className="brand" href="/">
        <Flower />
        {person.name}
      </Link>
      <nav className="desktop-nav" aria-label={copy.primary}>
        {links}
      </nav>
      <button
        className="menu-toggle"
        ref={trigger}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setOpen(true)
          dialog.current?.showModal()
        }}
      >
        {copy.menu}
        <Icon name="menu" />
      </button>
      <dialog
        ref={dialog}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return
          const controls = event.currentTarget.querySelectorAll<HTMLElement>("button,a")
          const first = controls[0],
            last = controls[controls.length - 1]
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }}
        aria-label={copy.menu}
        onClose={() => {
          setOpen(false)
          trigger.current?.focus({ preventScroll: true })
        }}
      >
        <button className="menu-toggle" onClick={() => dialog.current?.close()}>
          {copy.close}
          <Icon name="close" />
        </button>
        <nav aria-label={copy.primary}>{links}</nav>
      </dialog>
    </header>
  )
}
