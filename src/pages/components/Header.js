import styles from "@/styles/Header.module.css";
import { useState, useEffect, useCallback } from "react";

export const useMediaQuery = (width) => {
    const [targetReached, setTargetReached] = useState(false);

    const updateTarget = useCallback((e) => {
        if (e.matches) setTargetReached(true);
        else setTargetReached(false);
    }, []);

    useEffect(() => {
        const media = window.matchMedia(`(max-width: ${width}px)`);
        media.addEventListener("change", updateTarget);

        if (media.matches) setTargetReached(true);

        return () => media.removeEventListener("change", updateTarget);
    }, []);

    return targetReached;
};

function Header({ language }) {
    const isBrowser = () => typeof window !== "undefined";

    function scrollToTop(long) {
        if (!isBrowser()) return;
        window.scrollTo({ top: long, behavior: "smooth" });
    }

    const matches1 = useMediaQuery(1500);
    const matches2 = useMediaQuery(1200);
    const matches3 = useMediaQuery(850);
    const matches4 = useMediaQuery(580);

    return (
        <div
            className={`${styles.header_container} ${
                language === "persian" ? styles.persian : ""
            }`}
        >
            <div className={styles.logo_box}>Biweb</div>

            <div className={styles.right_content}>
                <div
                    className={styles.header_link}
                    onClick={() => scrollToTop(6000)}
                >
                    {language === "english" ? "Contact Us" : "تماس با ما"}
                </div>

                <div
                    className={styles.header_link}
                    onClick={() =>
                        scrollToTop(
                            matches4
                                ? 4300
                                : matches3
                                ? 3100
                                : matches2
                                ? 3450
                                : matches1
                                ? 3600
                                : 4000
                        )
                    }
                >
                    {language === "english" ? "Abilities" : "توانایی ها"}
                </div>

                <div
                    className={styles.header_link}
                    onClick={() =>
                        scrollToTop(
                            matches4
                                ? 2000
                                : matches3
                                ? 1900
                                : matches1
                                ? 1800
                                : 1900
                        )
                    }
                >
                    {language === "english" ? "Works" : "پروژه ها"}
                </div>

                <div
                    className={styles.header_link}
                    onClick={() =>
                        scrollToTop(matches4 ? 750 : matches3 ? 850 : 900)
                    }
                >
                    {language === "english" ? "Services" : "سرویس ها"}
                </div>

                <div className={`${styles.header_link} ${styles.active}`}>
                    {language === "english" ? "Home" : "خانه"}
                </div>
            </div>
        </div>
    );
}

export default Header;
