import { Contact } from "@/components/sections/Contact"
export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Contact />
    </>
  )
}
