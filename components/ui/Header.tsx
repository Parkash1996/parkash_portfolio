"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useRef, useState } from "react"
import { copy, person } from "@/content/site"
import { edition } from "@/content/folio"
import { Icon } from "./Icons"

export function Header() {
  const pathname = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const items = [
    ["/#top", edition.home],
    ["/about", copy.about],
    ["/work", copy.work],
    ["/#services", edition.services],
    ["/#experience", copy.experience],
    ["/#contact", copy.contact],
  ]
  const links = items.map(([href, label]) => (
    <Link
      tabIndex={0}
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      onClick={() => dialog.current?.close()}
    >
      {label}
      <Icon name="upRight" size={28} />
    </Link>
  ))
  return (
    <header className="rail">
      <button
        className="menu-toggle"
        aria-label={copy.menu}
        ref={trigger}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setOpen(true)
          dialog.current?.showModal()
        }}
      >
        <span />
        <span />
        <span />
      </button>
      <span className="edition-mark">{edition.mark}</span>
      <Link className="brand" tabIndex={0} href="/#top">
        {person.name}
      </Link>
      <span className="year-mark">©  {edition.year}</span>
      <span className="rail-progress" aria-hidden="true" />
      <dialog
        ref={dialog}
        aria-label={copy.menu}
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
        onClose={() => {
          setOpen(false)
          trigger.current?.focus({ preventScroll: true })
        }}
      >
        <button
          className="menu-close"
          aria-label={copy.close}
          onClick={() => dialog.current?.close()}
        >
          <Icon name="close" size={30} />
        </button>
        <nav aria-label={copy.primary}>{links}</nav>
      </dialog>
      <noscript>
        <nav className="plain-menu" aria-label={copy.primary}>
          {links}
        </nav>
      </noscript>
    </header>
  )
}
