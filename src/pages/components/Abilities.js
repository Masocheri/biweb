import styles from "@/styles/Abilities.module.css";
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

export default function Abilities({ language }) {
    const [scrollY, setScrollY] = useState(0);

    const onScroll = useCallback((event) => {
        const { pageYOffset } = window;
        setScrollY(window.pageYOffset);
    }, []);

    useEffect(() => {
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll, { passive: true });
        };
    }, []);

    const matches1 = useMediaQuery(1500);
    const matches2 = useMediaQuery(1200);
    const matches3 = useMediaQuery(850);
    const matches4 = useMediaQuery(580);

    return (
        <div className={styles.abilities_container}>
            <div
                className={`${styles.abilities_main_title} ${
                    language === "persian" ? styles.persian : ""
                } ${
                    scrollY >=
                    (matches4 ? 3600 : matches3 ? 2400 : matches2 ? 2800 : 3200)
                        ? styles.show
                        : ""
                }`}
            >
                <span></span>{" "}
                {language === "english" ? "Abilities" : "توانایی ها"}
            </div>

            <div className={styles.abilities}>
                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 3650
                            : matches3
                            ? 2500
                            : matches2
                            ? 2900
                            : 3300)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Html</div>
                        <div className={styles.ability_percent}>90%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "90%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 3650
                            : matches3
                            ? 2500
                            : matches2
                            ? 2900
                            : 3300)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Css</div>
                        <div className={styles.ability_percent}>90%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "90%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 3850
                            : matches3
                            ? 2600
                            : matches2
                            ? 3000
                            : 3400)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Javascript</div>
                        <div className={styles.ability_percent}>80%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "80%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 3850
                            : matches3
                            ? 2600
                            : matches2
                            ? 3000
                            : 3400)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>React.js</div>
                        <div className={styles.ability_percent}>80%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "80%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4050
                            : matches3
                            ? 2700
                            : matches2
                            ? 3100
                            : matches1
                            ? 3500
                            : 3700)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Next.js</div>
                        <div className={styles.ability_percent}>80%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "80%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4050
                            : matches3
                            ? 2700
                            : matches2
                            ? 3100
                            : matches1
                            ? 3500
                            : 3700)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Vue.js</div>
                        <div className={styles.ability_percent}>75%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "75%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4150
                            : matches3
                            ? 2900
                            : matches2
                            ? 3200
                            : matches1
                            ? 3600
                            : 3800)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>
                            Typescript.js
                        </div>
                        <div className={styles.ability_percent}>80%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "80%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4150
                            : matches3
                            ? 2900
                            : matches2
                            ? 3200
                            : matches1
                            ? 3600
                            : 3800)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Tailwind.css</div>
                        <div className={styles.ability_percent}>90%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "90%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4350
                            : matches3
                            ? 3000
                            : matches2
                            ? 3300
                            : matches1
                            ? 3700
                            : 3900)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Sass.css</div>
                        <div className={styles.ability_percent}>90%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "90%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4350
                            : matches3
                            ? 3000
                            : matches2
                            ? 3300
                            : matches1
                            ? 3700
                            : 3900)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Dart</div>
                        <div className={styles.ability_percent}>70%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "70%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4450
                            : matches3
                            ? 3100
                            : matches2
                            ? 3400
                            : matches1
                            ? 3800
                            : 4000)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Flutter</div>
                        <div className={styles.ability_percent}>80%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "80%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4450
                            : matches3
                            ? 3100
                            : matches2
                            ? 3400
                            : matches1
                            ? 3800
                            : 4000)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Python</div>
                        <div className={styles.ability_percent}>90%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "90%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4650
                            : matches3
                            ? 3200
                            : matches2
                            ? 3500
                            : matches1
                            ? 4000
                            : 4100)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Django</div>
                        <div className={styles.ability_percent}>90%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "90%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4650
                            : matches3
                            ? 3200
                            : matches2
                            ? 3500
                            : matches1
                            ? 4000
                            : 4100)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>SQL</div>
                        <div className={styles.ability_percent}>70%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "70%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4750
                            : matches3
                            ? 3300
                            : matches2
                            ? 3600
                            : matches1
                            ? 4100
                            : 4200)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>Docker</div>
                        <div className={styles.ability_percent}>70%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "70%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>

                <div
                    className={`${styles.ability} ${
                        scrollY >=
                        (matches4
                            ? 4750
                            : matches3
                            ? 3300
                            : matches2
                            ? 3600
                            : matches1
                            ? 4100
                            : 4200)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.ability_information}>
                        <div className={styles.ability_title}>REST Api</div>
                        <div className={styles.ability_percent}>85%</div>
                    </div>

                    <div className={styles.ability_row}>
                        <div
                            className={styles.ability_progress}
                            style={{ width: "85%" }}
                        >
                            <div className={styles.progress_circle}></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
