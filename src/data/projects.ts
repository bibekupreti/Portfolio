import pocketSync from "@/assets/images/pocketSync.png"
import vedaStudent from "@/assets/images/vedaStudent.png"
import karkhana from "@/assets/images/karkhana.png"
import vedaGuru from "@/assets/images/vedaGuru.png"
import intray from "@/assets/images/intray.png"

export interface Project {
    title: string
    tagline: string
    description: string
    image: string
    features: string[]
    appStoreUrl?: string
    githubUrl?: string
}

export const projects: Project[] = [
    {
        title: "PocketSync",
        tagline: "Offline-first expense tracking built for unreliable connectivity",
        description:
            "A personal offline-first expense tracker built with Swift and SwiftData. Designed the local-first architecture from scratch, separating domain models, persistence, repositories, and synchronization so users can continue working without a network connection and sync changes reliably when connectivity returns.",
        image: pocketSync,
        features: [
            "SwiftUI interface with MVVM and dependency injection",
            "SwiftData persistence with domain-to-persistence mapping",
            "Offline-first architecture with repository pattern",
            "Network-aware synchronization with retry and failure handling",
            "Sync states for pending, synced, and failed operations",
            "Conflict-aware data synchronization",
            "Protocol-driven services for testability and separation of concerns",
            "Designed to handle connectivity changes without blocking the user",
        ],
        githubUrl: "https://github.com/bibekupreti/PocketSync",
    },

    {
        title: "Karkhana",
        tagline: "End-to-end iOS product development",
        description:
            "Owned the complete iOS development lifecycle from architecture and UI implementation through App Store submission and post-release maintenance. Built the application with SwiftUI and Combine, focusing on maintainable state management, responsive interfaces, and a production-ready release process.",
        image: karkhana,
        features: [
            "SwiftUI application development",
            "Reactive state management with Combine",
            "MVVM architecture and separation of concerns",
            "REST API integration and asynchronous data handling",
            "Push notifications with APNs",
            "Reusable UI components and production-focused architecture",
            "App Store metadata, screenshots, TestFlight, and submission",
            "Post-release maintenance and iterative improvements",
        ],
        appStoreUrl: "https://apps.apple.com/np/app/karkhana/id6746338157",
    },

    {
        title: "Veda Student",
        tagline: "Academic information and student progress",
        description:
            "Developed a student-facing module within the Veda platform, giving students access to academic information and progress tracking. Worked with native Swift and real-time Socket.IO communication to keep application data responsive and connected to the wider platform.",
        image: vedaStudent,
        features: [
            "Native iOS development with Swift",
            "Real-time communication using Socket.IO",
            "RESTful API integration",
            "JSON data modelling and decoding",
            "Asynchronous networking and state updates",
            "Modular feature development within a larger production application",
            "Reusable networking and presentation patterns",
        ],
        appStoreUrl: "https://apps.apple.com/np/app/veda-students-app/id1183813244",
    },

    {
        title: "Veda Guru",
        tagline: "Real-time communication between educators and students",
        description:
            "Developed features for the educator-facing Veda Guru application, including rebuilding the authentication flow around MVVM and SOLID principles. Also contributed to a real-time chat system connecting students with school staff across the Veda Student and Veda Guru applications.",
        image: vedaGuru,
        features: [
            "Swift and UIKit development",
            "MVVM architecture for feature-level separation",
            "SOLID principles and dependency injection",
            "Socket.IO real-time messaging",
            "Cross-application communication between student and staff platforms",
            "Delegate and Observer patterns for event-driven updates",
            "REST API and JSON integration",
            "Production debugging and feature maintenance",
        ],
        appStoreUrl: "https://apps.apple.com/np/app/veda-guru-teachers-app/id1141836401",
    },

    {
        title: "Intray Staff",
        tagline: "Real-time restaurant order management",
        description:
            "Contributed to a waiter and order-management application designed around real-time kitchen coordination. Implemented and maintained features that used MQTT messaging to reflect table and order-state changes quickly across the application.",
        image: intray,
        features: [
            "Native iOS development with Swift",
            "MQTT-based real-time messaging",
            "Dynamic order-state synchronization",
            "Real-time table status updates",
            "Event-driven application behaviour",
            "Networking and JSON data handling",
            "UIKit-based production UI development",
            "Integration with existing production architecture",
        ],
        appStoreUrl: "https://apps.apple.com/us/app/intray-staff/id1669661754",
    },
]