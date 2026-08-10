import type { IconType } from "react-icons"
import { FiTarget, FiFeather, FiZap, FiUsers } from "react-icons/fi"

export const aboutIntro = [
"I’m an iOS developer who enjoys turning ideas into apps that feel simple, polished, and effortless to use. I care about the details people might not consciously notice — the timing of an animation, the weight of a transition, the feedback from a button, or the moment a screen loads. Over the past three years, I’ve worked on and shipped native iOS applications using Swift, SwiftUI, and UIKit, with a strong focus on clean architecture, maintainable code, and thoughtful user experiences. I enjoy solving real-world problems and figuring out how all the pieces of an app should work together — from the first interaction on screen to the architecture running underneath it. Recently, I’ve also been expanding my skills into React Native. I enjoy learning by comparing different approaches and ecosystems, understanding not just how to build something, but why one approach might be better than another. Outside of coding, you’ll probably find me playing basketball, football, or a game of snooker. I enjoy the challenge, strategy, and competitive side of sports — although I’ll admit, debugging can sometimes feel just as competitive. Whether I’m building an app, learning a new technology, or trying to improve my game, I’m naturally curious and always looking for the next thing to get better at."
]

export interface Value {
    title: string
    description: string
    icon: IconType
}

export const values: Value[] = [
    {
        title: "Detail-obsessed",
        description: "Pixels, easing curves and copy all matter. Polish is the product.",
        icon: FiTarget,
    },
    {
        title: "Clean architecture",
        description: "Small, testable pieces that scale without becoming spaghetti.",
        icon: FiFeather,
    },
    {
        title: "Performance first",
        description: "60fps, fast launches and a light footprint on every device.",
        icon: FiZap,
    },
    {
        title: "User-centered",
        description: "I build for the person holding the phone, not the spec sheet.",
        icon: FiUsers,
    },
]
