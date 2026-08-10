import type { IconType } from "react-icons"
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi"
import { FaXTwitter } from "react-icons/fa6"
import {
    FiCode,
    FiStar,
    FiUsers,
} from "react-icons/fi"
import { SiAppstore } from "react-icons/si"

export interface SocialLink {
    label: string
    href: string
    icon: IconType
}

export const profile = {
    name: "Bibek",
    location: "Kathmandu, Nepal",
    email: "bibekupreti.dev@gmail.com",
    headline: ["Building thoughtful", "iOS experiences."],
    summary:
        "Production-minded iOS development with a focus on polished UX, clean architecture, and reliable engineering. Exploring React Native while mastering Apple's ecosystem through real-world projects and clean architecture.",
    resumeUrl: "/Bibek-Upreti-Resume.pdf",
} as const

export const socials: SocialLink[] = [
    { label: "GitHub", href: "https://github.com/bibekupreti", icon: FiGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bibeku/", icon: FiLinkedin },
    { label: "X (Twitter)", href: "https://x.com/BibekU58182", icon: FaXTwitter },
    { label: "Email", href: "https://mail.google.com/mail/?view=cm&fs=1&to=bibekupreti.dev@gmail.com", icon: FiMail },
]

export interface Stat {
    value: string
    label: string
}

export interface Stat {
    value: string
    label: string
    icon: IconType
}

export interface Stat {
    value: string
    label: string
    icon: IconType
    tone: "purple" | "blue" | "green" | "orange"
}

export const stats: Stat[] = [
    {
        value: "5+",
        label: "Years Experience",
        icon: FiCode,
        tone: "purple",
    },
    {
        value: "4+",
        label: "Apps Shipped",
        icon: SiAppstore,
        tone: "blue",
    },
    {
        value: "50k+",
        label: "Happy Users",
        icon: FiUsers,
        tone: "green",
    },
    {
        value: "100%",
        label: "Clean Code",
        icon: FiStar,
        tone: "orange",
    },
]