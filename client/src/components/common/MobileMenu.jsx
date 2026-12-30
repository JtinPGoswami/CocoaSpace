import { NavLink } from 'react-router-dom'

const MobileMenu = ({ navigation, isOpen, onClose }) => {
    if (!isOpen) return null

    return (
        <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full z-50 border-t border-border bg-surface shadow-lg lg:hidden"
        >
            <div className="mx-auto flex max-w-content flex-col gap-2 px-container py-4">

                {navigation.map(({ label, path }) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={path === '/'}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                                isActive
                                    ? 'bg-background text-primary'
                                    : 'text-foreground hover:bg-background hover:text-primary'
                            }`
                        }
                    >
                        {label}
                    </NavLink>
                ))}

                <NavLink
                    to="/waitlist"
                    onClick={onClose}
                    className="mt-2 rounded-lg bg-primary px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-primary-dark"
                >
                    Join Waitlist
                </NavLink>

            </div>
        </nav>
    )
}

export default MobileMenu