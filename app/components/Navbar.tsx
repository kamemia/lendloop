'use client'

import { useEffect, useRef, useState, Suspense } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Show, SignInButton, UserButton } from '@clerk/nextjs'
import {
    LuMenu,
    LuX,
    LuSearch,
    LuCircleUser,
    LuLayoutDashboard,
    LuChevronDown,
    LuTag,
} from 'react-icons/lu'

type Item = {
    label: string
    href: string
    children?: { label: string; href: string }[]
    highlight?: boolean
}

const BROWSE_GROUPS: Item[][] = [
    [
        {
            label: 'General',
            href: '/',
            children: [
                { label: 'Welcome', href: '/' },
                { label: 'To', href: '/' },
                { label: 'lendloop', href: '/' },
            ],
        },
    ],
    // [
    //     { label: 'Electronics', href: '/browse/electronics' },
    //     { label: 'Outdoors', href: '/browse/outdoors' },
    // ],
    // [{ label: 'New listings', href: '/browse/new', highlight: true }],
    // [{ label: 'All items', href: '/browse' }],
]

const BAR_LINKS = [
    { label: 'About', href: '/about' },
    { label: 'How it works', href: '/how-it-works' },
]

const PANEL_IMAGE = ''

const iconBtn =
    'flex h-9 w-9 items-center justify-center rounded-full text-black transition-colors hover:bg-neutral-100'
const iconProps = { size: 20, strokeWidth: 1.75 }
const sectionLabel = 'text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-700'
const barLink = 'text-[11px] font-bold uppercase tracking-[0.12em] text-black'

const isDesktop = () => window.matchMedia('(min-width: 768px)').matches

export default function Navbar() {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

    const openMenu = () => {
        if (closeTimer.current) clearTimeout(closeTimer.current)
        setOpen(true)
    }
    const closeMenu = () => {
        if (closeTimer.current) clearTimeout(closeTimer.current)
        closeTimer.current = setTimeout(() => setOpen(false), 120)
    }

    useEffect(() => {
        setOpen(false)
        setSearchOpen(false)
    }, [pathname])

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [])

    useEffect(() => {
        document.body.style.overflow = open && !isDesktop() ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [open])

    useEffect(() => {
        return () => {
            if (closeTimer.current) clearTimeout(closeTimer.current)
        }
    }, [])

    const searchBtn = (
        <button
            type="button"
            className={iconBtn}
            onClick={() => setSearchOpen((o) => !o)}
            aria-label="Search"
            aria-expanded={searchOpen}
        >
            <LuSearch {...iconProps} />
        </button>
    )

    return (
        <>
            <div
                onClick={() => setOpen(false)}
                className={`fixed inset-0 z-40 bg-black/25 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100 md:pointer-events-none' : 'pointer-events-none opacity-0'
                    }`}
                aria-hidden
            />

            <div className="fixed inset-x-0 top-5 z-40 flex justify-center px-3">
                <header
                    onMouseLeave={() => isDesktop() && closeMenu()}
                    className="w-full overflow-hidden rounded-xl bg-white shadow-[0_4px_16px_rgba(0,0,0,0.14)] md:max-w-[660px]"
                >
                    <nav className="flex h-[52px] items-center">
                        <div className="flex flex-1 items-center gap-1 pl-2 md:hidden">
                            <button
                                type="button"
                                className={iconBtn}
                                onClick={() => setOpen((o) => !o)}
                                aria-label="Toggle menu"
                                aria-expanded={open}
                            >
                                {open ? <LuX {...iconProps} /> : <LuMenu {...iconProps} />}
                            </button>
                            {searchBtn}
                        </div>
                        <Link
                            href="/"
                            onMouseEnter={() => isDesktop() && closeMenu()}
                            className="px-2 text-xl font-extrabold tracking-tight text-black md:border-r md:border-neutral-200 md:px-5 md:py-3.5"
                        >
                            Lendloop
                        </Link>
                        <ul className="hidden flex-1 items-center justify-center gap-8 md:flex">
                            <li onMouseEnter={() => isDesktop() && openMenu()}>
                                <button
                                    type="button"
                                    onClick={() => setOpen((o) => !o)}
                                    aria-expanded={open}
                                    className={`flex items-center gap-1.5 transition-colors ${barLink} ${open ? 'text-neutral-400' : ''
                                        }`}
                                >
                                    Browse
                                    <LuChevronDown
                                        size={12}
                                        className={`transition-transform ${open ? 'rotate-180' : ''}`}
                                    />
                                </button>
                            </li>
                            {BAR_LINKS.map(({ label, href }) => (
                                <li key={href} onMouseEnter={() => isDesktop() && closeMenu()}>
                                    <Link href={href} className={barLink}>
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div
                            onMouseEnter={() => isDesktop() && closeMenu()}
                            className="flex flex-1 items-center justify-end gap-1 pr-2 md:flex-none md:px-5 md:py-3.5"
                        >
                            <span className="hidden md:block">{searchBtn}</span>

                            <Suspense>
                                <Show when="signed-out">
                                    <SignInButton mode="modal">
                                        <button type="button" className={iconBtn} aria-label="Log in">
                                            <LuCircleUser {...iconProps} />
                                        </button>
                                    </SignInButton>
                                </Show>
                                <Show when="signed-in">
                                    <Link
                                        href="/dashboard"
                                        className={iconBtn}
                                        aria-label="Dashboard"
                                        title="Dashboard"
                                    >
                                        <LuLayoutDashboard {...iconProps} />
                                    </Link>
                                    <div className="flex h-9 w-9 items-center justify-center">
                                        <UserButton
                                            userProfileMode="navigation"
                                            userProfileUrl="/profile"
                                            appearance={{ elements: { avatarBox: 'h-6 w-6' } }}
                                        />
                                    </div>
                                </Show>
                            </Suspense>
                        </div>
                    </nav>
                    {searchOpen && (
                        <form
                            action="/search"
                            method="get"
                            role="search"
                            className="flex items-center gap-3 border-t border-neutral-200 px-5 py-1"
                        >
                            <input
                                autoFocus
                                type="search"
                                name="q"
                                placeholder="Search"
                                className="h-10 flex-1 bg-transparent text-sm font-medium text-black outline-none placeholder:text-neutral-500"
                            />
                            <button type="submit" className={iconBtn} aria-label="Submit search">
                                <LuSearch {...iconProps} />
                            </button>
                        </form>
                    )}
                    <div
                        inert={!open}
                        onMouseEnter={() => isDesktop() && openMenu()}
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                            }`}
                    >
                        <div className="overflow-hidden">
                            <div
                                className={`border-t border-neutral-200 ${PANEL_IMAGE ? 'md:grid md:grid-cols-[1fr_316px] md:gap-3 md:p-3 md:pl-0' : ''
                                    }`}
                            >
                                <div className="px-5 py-5 md:py-2">
                                    <p className={`${sectionLabel} mb-4 md:hidden`}>Browse</p>

                                    {BROWSE_GROUPS.map((group, i) => (
                                        <div
                                            key={i}
                                            className={`space-y-2 ${i > 0 ? 'mt-4 border-t border-neutral-200 pt-4' : ''}`}
                                        >
                                            {group.map((item) => (
                                                <div key={item.href}>
                                                    <Link
                                                        href={item.href}
                                                        className="flex items-center gap-3 text-[17px] font-semibold text-black transition-colors hover:text-neutral-500"
                                                    >
                                                        {item.highlight && (
                                                            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-400">
                                                                <LuTag size={16} strokeWidth={1.75} />
                                                            </span>
                                                        )}
                                                        {item.label}
                                                    </Link>
                                                    {item.children && (
                                                        <ul className="ml-4 mt-2 space-y-1.5">
                                                            {item.children.map((c) => (
                                                                <li key={c.href}>
                                                                    <Link
                                                                        href={c.href}
                                                                        className="text-[15px] font-medium text-neutral-900 transition-colors hover:text-neutral-500"
                                                                    >
                                                                        {c.label}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ))}

                                    <div className="mt-4 border-t border-neutral-200 pt-5 md:hidden">
                                        <p className={`${sectionLabel} mb-4`}>Lendloop</p>
                                        <ul className="space-y-2">
                                            {BAR_LINKS.map(({ label, href }) => (
                                                <li key={href}>
                                                    <Link href={href} className="text-[17px] font-semibold text-black">
                                                        {label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                                {PANEL_IMAGE && (
                                    <img
                                        src={PANEL_IMAGE}
                                        alt=""
                                        className="hidden h-[400px] w-[316px] rounded-md object-cover md:block"
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </header>
            </div>
        </>
    )
}