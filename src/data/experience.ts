export interface ExperienceItem {
    role: string
    company: string
    companyUrl: string
    period: string
    type?: string
    description: string
    highlights: string[]
}

export const experience: ExperienceItem[] = [
    {
        role: "iOS Developer",
        company: "Veda App",
        companyUrl: "https://veda-app.com/",
        period: "Oct 2023 — Present",
        type: "Full-time",
        description:
            "Education-tech platform connecting parents and students with schools, colleges, and universities.",
        highlights: [
            "Recognized with Veda App's Extraordinary Talent Award (Mar 2025) for iOS contributions.",
            "Led a full rebuild of a Veda app in React Native, taking it from the existing Swift codebase to a cross-platform architecture.",
            "Diagnosed and resolved login-flow bottlenecks and crash-prone edge cases, improving reliability of the app's most-used entry point.",
            "Built a custom image-annotation tool (adjustable brush sizes, colors, text layers) using Core Graphics and a fully programmatic layout for the tool's menu system.",
            "Collaborated directly with designers, backend engineers, and stakeholders across the Veda family of apps (Veda, Veda Student, VedaGuru) to scope and ship new features."
        ],
    },
    {
        role: "Junior iOS Developer",
        company: "Intray",
        companyUrl: "https://theintray.com/",
        period: "2021 — 2023",
        type: "Full-time",
        description:
            "Early-stage startup building restaurant operations software; now an established company in Nepal.",
        highlights: [
            "Built Intray Staff, a waiter/order-management app, from the ground up — real-time table list with instant status updates and dynamic order-state control for kitchen coordination.",
            "Integrated MQTT for real-time data sync between waiter devices and kitchen displays, keeping order status consistent across the floor.",
            "Worked closely with senior engineers to learn and apply core iOS architecture patterns (MVC, later MVVM), taking the app from early prototype through to an App Store release.",
        ],
    },
]