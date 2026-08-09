import { FiArrowUpRight, FiMail } from "react-icons/fi"
import { motion } from "framer-motion"

import { Container } from "@/components/Container/Container"
import { SectionHeading } from "@/components/Shared/SectionHeading"
import { Reveal } from "@/components/Shared/Reveal"

import { profile, socials } from "@/data/profile"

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
                                Whether it's an iOS opportunity, a product idea,
                                or an interesting problem to solve, feel free to
                                reach out.
                            </p>

                            <motion.a
                                href={`mailto:${profile.email}`}
                                className={styles.email}
                                whileHover={{ x: 4 }}
                                transition={{
                                    duration: 0.2,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                            >
                                <span className={styles.emailIcon}>
                                    <FiMail aria-hidden="true" />
                                </span>

                                <span className={styles.emailText}>
                                    {profile.email}
                                </span>

                                <FiArrowUpRight
                                    className={styles.arrow}
                                    aria-hidden="true"
                                />
                            </motion.a>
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