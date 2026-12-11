import dynamic from 'next/dynamic'
import type { Metadata } from 'next'

import contactDetails from './ContactDetails'
import BlueDivider from '../components/BlueDivider'
import ScrollToTopButton from '../components/Buttons/ScrollToTopButton'
import TestimonialsCarousel from '../components/TestimonialsCarousel'

export const metadata: Metadata = {
  title: 'Επικοινωνία Γιώργου Αντωνόπουλου'
}

const DynamicMap = dynamic(() => import('../components/Map'), {
  ssr: false
})

const [address, email, phone, socialMedia] = contactDetails

const contactOptions = [
  {
    label: 'Καλέστε: 697 662 9913',
    href: 'tel:+306976629913',
    icon: phone.icon
  },
  {
    label: 'Επικοινωνία μέσω e-mail',
    href: 'mailto:georgios_antonopoulos@hotmail.com',
    icon: email.icon
  }
]

const optionClassName =
  'flex min-h-16 w-full items-center justify-center rounded-xl border border-sky-200 bg-white px-4 py-4 text-center text-base font-semibold text-slate-800 sm:text-lg'

export default function Contact() {
  return (
    <main className="w-full bg-sky-50">
      <section
        aria-labelledby="contact-title"
        className="container mx-auto flex flex-col items-center px-4 py-16 sm:px-6 sm:py-24"
      >
        <h1
          id="contact-title"
          className="text-center tracking-widest underline decoration-2 underline-offset-2"
        >
          ΕΠΙΚΟΙΝΩΝΙΑ
        </h1>

        <div className="mt-8 w-full max-w-xl rounded-2xl border border-sky-200 bg-white/70 p-4 sm:p-8">
          <h2 className="mb-6 text-balance text-center text-lg font-semibold leading-7 text-slate-800 sm:text-xl">
            Για ατομικές συνεδρίες ή περαιτέρω πληροφορίες:
          </h2>

          <ul className="space-y-3">
            {contactOptions.map(({ label, href, icon }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${optionClassName} gap-3 transition-colors hover:border-sky-400 hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600`}
                >
                  <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                    {icon}
                  </span>

                  <span>{label}</span>
                </a>
              </li>
            ))}

            <li className={optionClassName}>
              <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2">
                <span className="inline-flex items-center gap-3">
                  <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                    {socialMedia.icon}
                  </span>

                  <span>{socialMedia.title}</span>
                </span>

                <div className="flex w-fit shrink-0 items-center justify-center">
                  {socialMedia.icons}
                </div>
              </div>
            </li>
          </ul>
        </div>

        <section
          aria-labelledby="office-address-title"
          className="relative isolate mt-10 w-full max-w-4xl"
        >
          <DynamicMap officeIcon={address.icon}>


            <address className="text-base not-italic text-slate-700">
              {address.description}
            </address>
          </DynamicMap>
        </section>
      </section>

      <BlueDivider polygon={false} />

      <TestimonialsCarousel compact className="bg-sky-50" />

      <ScrollToTopButton />
    </main>
  )
}