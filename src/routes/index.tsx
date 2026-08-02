import { createFileRoute } from '@tanstack/react-router'
import { Car, ClipboardList, MessageCircle, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomeGatePortal,
})

type ServiceCard = {
  title: string
  subtitle: string
  icon: LucideIcon
  href: string
  meta?: string
}

const services: ServiceCard[] = [
  {
    title: 'HR Request',
    subtitle: 'طلب لإدارة الموارد البشرية',
    icon: ClipboardList,
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSf7na3FVeqXz-nXyqi7212QYMMUrxgeyZKwHlCzqpC1apuGKQ/viewform',
  },
  {
    title: 'HGC Car Booking',
    subtitle: 'حجز السيارات',
    icon: Car,
    href: 'https://sites.google.com/view/hgccarbooking/home-الشاشة-الرئيسية',
  },
  {
    title: 'HR Smart Access',
    subtitle: 'الوصول الذكي لموارد الموظف',
    icon: ShieldCheck,
    href: 'https://workdrive.zoho.com/folder/rs4rv76342c98661b48fd8f5387a0194c4828',
  },
  {
    title: 'Next Care Customer Service',
    subtitle: 'خدمة عملاء نكست كير للتواصل',
    icon: MessageCircle,
    href: 'https://wa.me/201018705498',
    meta: '01018705498',
  },
]

function HomeGatePortal() {
  return (
    <div className="portal-page">
      <div className="portal-container">
        <header className="portal-header">
          <h1 className="portal-title">Home Gate Portal</h1>
          <p className="portal-subtitle">بوابة الوصول السريع لخدمات وأنظمة الشركة</p>
        </header>

        <div className="portal-grid">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>

        <footer className="portal-footer">
          Home Gate Group &copy; جميع الحقوق محفوظة
        </footer>
      </div>
    </div>
  )
}

function ServiceCard({ title, subtitle, icon: Icon, href, meta }: ServiceCard) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="service-card">
      <div className="service-card-icon">
        <Icon size={32} strokeWidth={1.75} />
      </div>
      <h3 className="service-card-title">{title}</h3>
      <p className="service-card-subtitle">{subtitle}</p>
      {meta ? <span className="service-card-meta">{meta}</span> : null}
    </a>
  )
}
