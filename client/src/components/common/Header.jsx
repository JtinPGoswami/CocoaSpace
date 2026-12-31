import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

import MobileMenu from './MobileMenu'

const navigation = [
    { label: 'Home', path: '/' },
    { label: 'Resources', path: '/resources' },
    { label: 'Events', path: '/events' },
    { label: 'Support Circles', path: '/support-circles' },
]

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const closeMenu = () => setIsMenuOpen(false)

    return (
        <header className="relative border-b z-50 border-border bg-surface">

            <div className="mx-auto flex h-20 max-w-content items-center justify-between gap-6 px-container">

                {/* Brand */}
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="shrink-0 font-heading text-2xl font-bold text-primary"
                >
                    CocoaSpace
                </Link>

                {/* Desktop navigation */}
                <nav
                    aria-label="Main navigation"
                    className="hidden items-center gap-8 lg:flex"
                >
                    {navigation.map(({ label, path }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={path === '/'}
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors ${
                                    isActive
                                        ? 'text-primary'
                                        : 'text-foreground hover:text-primary'
                                }`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                {/* Desktop CTA */}
                <Link
                    to="/waitlist"
                    className="hidden shrink-0 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark lg:inline-flex"
                >
                    Join Waitlist
                </Link>

                {/* Mobile menu toggle */}
                <button
                    type="button"
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls={isMenuOpen ? 'mobile-navigation' : undefined}
                    onClick={() => setIsMenuOpen((previous) => !previous)}
                    className="rounded-lg p-2.5 text-foreground transition-colors hover:bg-background lg:hidden"
                >
                    {isMenuOpen ? (
                        <X size={26} />
                    ) : (
                        <Menu size={26} />
                    )}
                </button>

            </div>

            {/* Mobile navigation */}
            <MobileMenu
                navigation={navigation}
                isOpen={isMenuOpen}
                onClose={closeMenu}
            />

        </header>
    )
}

export default Header