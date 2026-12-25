import { Contact } from "@/components/sections/Contact"
export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Contact />
    </>
  )
}
