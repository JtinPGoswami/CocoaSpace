import { Link } from 'react-router-dom'
import { HeartHandshake } from 'lucide-react'

const exploreLinks = [
    { label: 'Home', path: '/' },
    { label: 'Wellness Resources', path: '/resources' },
    { label: 'Events', path: '/events' },
    { label: 'Support Circles', path: '/support-circles' },
    { label: 'Join Waitlist', path: '/waitlist' },
]

const informationLinks = [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms of Use', path: '/terms-of-use' },
    { label: 'Crisis Support', path: '/crisis-support' },
]

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-foreground text-background">

            <div className="mx-auto max-w-content px-container py-12">

                {/* Footer content */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

                    {/* Brand */}
                    <div>
                        <Link
                            to="/"
                            className="font-heading text-2xl font-bold"
                        >
                            CocoaSpace
                        </Link>

                        <p className="mt-4 max-w-sm text-sm leading-7 text-background/80">
                            A culturally sensitive space for mental
                            wellness, connection and community.
                        </p>
                    </div>

                    {/* Explore links */}
                    <nav aria-label="Footer explore navigation">
                        <h2 className="font-sans text-base font-semibold">
                            Explore
                        </h2>

                        <ul className="mt-4 space-y-0">
                            {exploreLinks.map(({ label, path }) => (
                                <li key={path}>
                                    <Link
                                        to={path}
                                        className="inline-flex min-h-11 items-center text-sm text-background/80 transition-colors hover:text-white hover:underline"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Information links */}
                    <nav aria-label="Footer information navigation">
                        <h2 className="font-sans text-base font-semibold">
                            Information
                        </h2>

                        <ul className="mt-4 space-y-0">
                            {informationLinks.map(({ label, path }) => (
                                <li key={path}>
                                    <Link
                                        to={path}
                                        className="inline-flex min-h-11 items-center text-sm text-background/80 transition-colors hover:text-white hover:underline"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                </div>

                {/* Crisis disclaimer */}
                <section
                    aria-labelledby="crisis-disclaimer"
                    className="mt-10 flex items-start gap-4 rounded-xl bg-white/5 p-5 sm:p-6"
                >
                    <HeartHandshake
                        size={24}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-background/80"
                    />

                    <div>
                        <h2
                            id="crisis-disclaimer"
                            className="font-sans text-sm font-semibold"
                        >
                            Crisis Disclaimer
                        </h2>

                        <p className="mt-2 text-sm leading-7 text-background/80">
                            CocoaSpace is not an emergency or crisis
                            intervention service. If you are in immediate
                            danger or experiencing a mental health emergency,
                            please contact your local emergency services
                            or a qualified crisis support provider.
                        </p>
                    </div>
                </section>

                {/* Copyright */}
                <div className="mt-8 border-t border-white/10 pt-6 text-center">
                    <p className="text-xs text-background/70">
                        &copy; {currentYear} CocoaSpace.
                        All rights reserved.
                    </p>
                </div>

            </div>

        </footer>
    )
}

export default Footer
