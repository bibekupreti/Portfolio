import { Container } from "@/components/Container/Container"
import { SectionHeading } from "@/components/Shared/SectionHeading"
import { Reveal } from "@/components/Shared/Reveal"

import { socials } from "@/data/profile"

import styles from "./Contact.module.css"

export function Contact() {
    return (
        <section id="contact" className={styles.section}>
            <Container>
                <SectionHeading
                    eyebrow="Contact"
                    title="Let's work together."
                    description="Have an opportunity, project, or idea in mind? I'm always open to meaningful conversations."
                />

                <Reveal>
                    <div className={styles.contactCard}>
                        <div className={styles.main}>
                            <span className={styles.label}>
                                Get in touch
                            </span>

                            <h3 className={styles.title}>
                                Have something in mind?
                            </h3>

                            <p className={styles.description}>
                                I'm open to exciting iOS opportunities, thoughtful products,
                                and interesting engineering challenges. If you think we could
                                build something great together, let's talk.
                            </p>

                        </div>

                        <div className={styles.side}>
                            <span className={styles.sideLabel}>
                                Connect with me
                            </span>

                            <div className={styles.socials}>
                                {socials.map(
                                    ({ label, href, icon: Icon }) => (
                                        <a
                                            key={label}
                                            href={href}
                                            className={styles.social}
                                            aria-label={label}
                                            target={
                                                href.startsWith("http")
                                                    ? "_blank"
                                                    : undefined
                                            }
                                            rel={
                                                href.startsWith("http")
                                                    ? "noopener noreferrer"
                                                    : undefined
                                            }
                                        >
                                            <Icon aria-hidden="true" />
                                        </a>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </section>
    )
}