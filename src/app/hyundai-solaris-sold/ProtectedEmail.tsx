"use client";

import { useState } from "react";
import styles from "./page.module.css";

const emailCharacters = [
    115, 104, 97, 112, 112, 111, 102, 102, 64, 103, 109, 97, 105, 108, 46,
    99, 111, 109,
];

export default function ProtectedEmail() {
    const [revealed, setRevealed] = useState(false);
    const email = String.fromCharCode(...emailCharacters);

    return (
        <div>
            <button
                className={styles.emailButton}
                type="button"
                aria-expanded={revealed}
                aria-controls="contact-email"
                onClick={() => setRevealed((current) => !current)}
            >
                {revealed ? "Скрыть email" : "Показать email"}
            </button>
            {revealed && (
                <p className={styles.emailAddress} id="contact-email" aria-live="polite">
                    <a href={`mailto:${email}`}>{email}</a>
                </p>
            )}
        </div>
    );
}
