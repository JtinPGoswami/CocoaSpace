import { Link, useLocation } from 'react-router-dom'

const titles = {
    '/resources': 'Wellness Resources',
    '/events': 'Events',
    '/support-circles': 'Support Circles',
    '/waitlist': 'Join Waitlist',
    '/privacy-policy': 'Privacy Policy',
    '/terms-of-use': 'Terms of Use',
}

const Home = () => {
    const { pathname } = useLocation()
    const home = pathname === '/'
    const crisis = pathname === '/crisis-support'

    return (
        <section className="mx-auto max-w-content px-container py-section-mobile sm:py-section">
            <div className="max-w-2xl">
                <div aria-hidden="true" className="mb-6 h-1.5 w-16 rounded-full bg-secondary" />
                <h1 className="text-4xl font-bold leading-tight text-balance text-primary sm:text-5xl">
                    {home ? 'Mental wellness in community' : crisis ? 'Crisis Support' : titles[pathname] || 'Page unavailable'}
                </h1>
                <p className="mt-5 max-w-xl leading-7 sm:text-lg">
                    {home ? 'CocoaSpace is building a space for wellness resources, events and support circles that respect your culture and lived experience.'
                        : crisis ? 'CocoaSpace does not provide emergency or crisis intervention. If you are in immediate danger or experiencing a mental health emergency, contact your local emergency services now.'
                        : titles[pathname] ? 'This section is coming soon.' : 'We could not find this page.'}
                </p>
                <Link className="mt-6 inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4 hover:text-primary-dark"
                    to={home ? '/crisis-support' : '/'}>
                    {home ? 'Looking for crisis support?' : 'Back to home'}
                </Link>
            </div>
        </section>
    )
}

export default Home
