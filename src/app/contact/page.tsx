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
    label: (
      <>
        Καλέστε:{' '}
        <span className="whitespace-nowrap transition-colors duration-200 ease-out group-hover:text-[#2563eb] group-focus-visible:text-[#2563eb] motion-reduce:transition-none">
          697 662 9913
        </span>
      </>
    ),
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
  'group flex min-h-16 w-full items-center justify-center rounded-xl border border-sky-200 bg-white px-4 py-4 text-center text-base font-semibold text-slate-800 transition-colors duration-200 ease-out hover:border-sky-400 hover:bg-sky-50 focus-within:border-sky-400 focus-within:bg-sky-50 motion-reduce:transition-none sm:text-lg'

const optionIconClassName =
  'inline-flex shrink-0 items-center justify-self-center motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-rotate-6 motion-safe:group-focus-within:-rotate-6'

const optionContentClassName =
  'mx-auto grid w-full max-w-[15rem] grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-3 text-left'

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
                  className={`${optionClassName} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600`}
                >
                  <span className={optionContentClassName}>
                    <span aria-hidden="true" className={optionIconClassName}>
                      {icon}
                    </span>

                    <span>{label}</span>
                  </span>
                </a>
              </li>
            ))}

            <li className={optionClassName}>
              <div className={optionContentClassName}>
                <span aria-hidden="true" className={optionIconClassName}>
                  {socialMedia.icon}
                </span>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span>{socialMedia.title}</span>

                  <div
                    className="
                      flex w-fit shrink-0 items-center
                      [&_a]:rounded-sm [&_a]:text-slate-600 [&_a]:filter-none
                      [&_a]:transition-colors [&_a]:duration-200 [&_a]:ease-out
                      [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2
                      [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-sky-600
                      [&_a[aria-label=facebook]:hover]:text-blue-700
                      [&_a[aria-label=facebook]:focus-visible]:text-blue-700
                      [&_a[aria-label=instagram]:hover]:text-pink-700
                      [&_a[aria-label=instagram]:focus-visible]:text-pink-700
                      [&_svg]:filter-none [&_svg_.st0]:stroke-current
                      motion-reduce:[&_a]:transition-none
                    "
                  >
                    {socialMedia.icons}
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <section
          aria-label="Διεύθυνση γραφείου"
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