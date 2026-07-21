import { useLocation } from 'react-router-dom'

interface PageHeaderProps {
  title: string
}

const titles: Record<string, string> = {
  '/store': 'Our Store',
  '/about': 'Who We Are',
  '/contact': 'Contact Us',
}

export default function PageHeader({ title }: PageHeaderProps) {
  const location = useLocation()
  const pageName = titles[location.pathname] || title

  return (
    <header className="relative bg-[#16a34a] rounded-b-[60px] pt-28 pb-14 px-6 flex flex-col items-center text-center overflow-hidden">
      <p className="text-white/70 text-sm mb-2">Home / {pageName}</p>
      <h1 className="font-poppins font-bold text-white text-3xl sm:text-5xl">{pageName}</h1>
    </header>
  )
}
