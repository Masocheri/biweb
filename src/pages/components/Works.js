import styles from "@/styles/Works.module.css";
import img1 from "../../../public/images/2.jpeg";
import img2 from "../../../public/images/3.jpeg";
import img2_1 from "../../../public/images/3-1.jpeg";
import img2_2 from "../../../public/images/3-2.jpeg";
import img2_3 from "../../../public/images/3-3.jpeg";
import img2_4 from "../../../public/images/3-4.jpeg";
import img3 from "../../../public/images/4.jpeg";
import img4 from "../../../public/images/5.jpeg";
import img5 from "../../../public/images/6.jpeg";
import Image from "next/image";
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

export default function Works({ language }) {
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
    const matches5 = useMediaQuery(330);

    return (
        <div className={language === "persian" ? styles.persian : ""}>
            <div className={styles.main_works}>
                <div
                    className={`${styles.main_work} ${
                        scrollY >=
                        (matches5
                            ? 1750
                            : matches4
                            ? 1600
                            : matches3
                            ? 1400
                            : matches2
                            ? 1350
                            : 1350)
                            ? styles.show
                            : ""
                    }`}
                >
                    <div className={styles.main_work_left_section}>
                        <div
                            className={`${styles.main_work_title} ${
                                scrollY >=
                                (matches5
                                    ? 1750
                                    : matches4
                                    ? 1600
                                    : matches3
                                    ? 1400
                                    : matches2
                                    ? 1350
                                    : 1350)
                                    ? styles.show
                                    : ""
                            }`}
                        >
                            {language === "english" ? "Luxie" : "لوکسی"}
                        </div>

                        <div
                            className={`${styles.main_work_description} ${
                                scrollY >=
                                (matches5
                                    ? 1750
                                    : matches4
                                    ? 1600
                                    : matches3
                                    ? 1400
                                    : matches2
                                    ? 1350
                                    : 1350)
                                    ? styles.show
                                    : ""
                            }`}
                        >
                            {language === "english"
                                ? "Big title is for here but now just lorem"
                                : "عنوان بزرگ برای اینجاست اما فعلا فقط لورم"}
                        </div>

                        <div
                            className={`${styles.main_work_long_description} ${
                                scrollY >=
                                (matches5
                                    ? 1750
                                    : matches4
                                    ? 1600
                                    : matches3
                                    ? 1400
                                    : matches2
                                    ? 1350
                                    : 1350)
                                    ? styles.show
                                    : ""
                            }`}
                        >
                            {language === "english"
                                ? "Big title is for here but now just lorem Big title is for here but now just lorem Big title is for here but now just lorem Big title is for here but now just lorem Big title is for here but now just lorem."
                                : "عنوان بزرگ برای اینجاست اما فعلا فقط لورم عنوان بزرگ برای اینجاست اما فعلا فقط لورم عنوان بزرگ برای اینجا است اما فعلا فقط لورم عنوان بزرگ برای اینجا است اما فعلا فقط لورم عنوان بزرگ برای اینجا است اما فعلا فقط لورم."}
                        </div>

                        <div
                            className={`${styles.main_work_buttons} ${
                                scrollY >=
                                (matches5
                                    ? 1750
                                    : matches4
                                    ? 1600
                                    : matches3
                                    ? 1400
                                    : matches2
                                    ? 1350
                                    : 1350)
                                    ? styles.show
                                    : ""
                            }`}
                        >
                            <a
                                className={styles.main_work_btn}
                                href="https://github.com/Masocher/Luxie"
                                target={"_blank"}
                            >
                                {language === "english"
                                    ? "Github source"
                                    : "سورس کد"}
                            </a>
                        </div>
                    </div>

                    <div className={styles.main_work_right_section}>
                        <Image
                            src={img1}
                            className={`${styles.main_work_main_image} ${
                                scrollY >=
                                (matches5
                                    ? 1750
                                    : matches4
                                    ? 1600
                                    : matches3
                                    ? 1400
                                    : matches2
                                    ? 1350
                                    : 1350)
                                    ? styles.show
                                    : ""
                            }`}
                            alt="Project image"
                        />
                    </div>
                </div>

                <div className={styles.image_row_box}>
                    <div
                        className={`${styles.main_image_row} ${
                            scrollY >=
                            (matches5
                                ? 1850
                                : matches4
                                ? 1750
                                : matches3
                                ? 1550
                                : matches2
                                ? 1700
                                : matches1
                                ? 1700
                                : 1800)
                                ? styles.show
                                : ""
                        }`}
                    >
                        <Image src={img2_4} />
                        <Image src={img2_3} />
                        <Image src={img2} />
                        <Image src={img2_1} />
                        <Image src={img2_2} />
                    </div>

                    <div className={styles.image_row_about}>
                        <div
                            className={`${styles.main_work_title} ${
                                scrollY >=
                                (matches5
                                    ? 1950
                                    : matches4
                                    ? 1800
                                    : matches3
                                    ? 1650
                                    : matches2
                                    ? 1750
                                    : matches1
                                    ? 1900
                                    : 2100)
                                    ? styles.show
                                    : ""
                            }`}
                        >
                            {language === "english" ? "Dimiour" : "دیمیور"}
                        </div>

                        <div
                            className={`${styles.main_work_description_2} ${
                                scrollY >=
                                (matches5
                                    ? 1950
                                    : matches3
                                    ? 1800
                                    : matches2
                                    ? 1700
                                    : matches1
                                    ? 2000
                                    : 2100)
                                    ? styles.show
                                    : ""
                            }`}
                        >
                            {language === "english"
                                ? "Big title is for here but now just lorem"
                                : "عنوان بزرگ برای اینجاست اما فعلا فقط لورم"}
                        </div>

                        <div
                            className={`${styles.main_work_long_description} ${
                                scrollY >=
                                (matches5
                                    ? 2050
                                    : matches3
                                    ? 1700
                                    : matches2
                                    ? 1800
                                    : matches1
                                    ? 2000
                                    : 2100)
                                    ? styles.show
                                    : ""
                            }`}
                            style={{ textAlign: "center" }}
                        >
                            {language === "english"
                                ? "Big title is for here but now just lorem Big title is for here but now just lorem Big title is for here but now just lorem Big title is for here but now just lorem Big title is for here but now just lorem."
                                : "عنوان بزرگ برای اینجاست اما فعلا فقط لورم عنوان بزرگ برای اینجاست اما فعلا فقط لورم عنوان بزرگ برای اینجا است اما فعلا فقط لورم عنوان بزرگ برای اینجا است اما فعلا فقط لورم عنوان بزرگ برای اینجا است اما فعلا فقط لورم."}
                        </div>

                        <div
                            className={`${styles.main_work_buttons} ${
                                scrollY >=
                                (matches5
                                    ? 2100
                                    : matches4
                                    ? 1950
                                    : matches3
                                    ? 1750
                                    : matches2
                                    ? 1950
                                    : 2200)
                                    ? styles.show
                                    : ""
                            }`}
                        >
                            <a
                                className={styles.main_work_btn}
                                href="https://github.com/Masocher/Dimiour"
                                target={"_blank"}
                            >
                                {language === "english"
                                    ? "Github source"
                                    : "سورس کد"}
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div
                className={`${styles.works_container} ${
                    scrollY >=
                    (matches4
                        ? 2300
                        : matches3
                        ? 2000
                        : matches2
                        ? 2300
                        : matches1
                        ? 2500
                        : 2700)
                        ? styles.show
                        : ""
                }`}
            >
                <div className={styles.work_box}>
                    <div className={styles.work_title}>
                        {language === "english" ? "Musico" : "موزیکو"}
                    </div>

                    <div className={styles.work_about}>
                        {language === "english"
                            ? "a music player application"
                            : "برنامه پخش موسیقی"}
                    </div>

                    <div className={styles.work_image}>
                        <Image src={img3} alt="Project image" />
                    </div>

                    <div
                        className={`${styles.main_work_buttons} ${styles.show}`}
                    >
                        <a
                            className={styles.main_work_btn}
                            href="https://github.com/Masocher/Musico"
                            target={"_blank"}
                        >
                            {language === "english"
                                ? "Github source"
                                : "سورس کد"}
                        </a>
                    </div>
                </div>

                <div className={styles.work_box}>
                    <div className={styles.work_title}>
                        {language === "english" ? "Doit" : "دو ایت"}
                    </div>

                    <div className={styles.work_about}>
                        {language === "english"
                            ? "a todo application"
                            : "برنامه کنترل وظایف و برنامه ریزی"}
                    </div>

                    <div className={styles.work_image}>
                        <Image src={img5} alt="Project image" />
                    </div>

                    <div
                        className={`${styles.main_work_buttons} ${styles.show}`}
                    >
                        <a
                            className={styles.main_work_btn}
                            href="https://github.com/biweb-ir/Doit"
                            target={"_blank"}
                        >
                            {language === "english"
                                ? "Github source"
                                : "سورس کد"}
                        </a>
                    </div>
                </div>

                <div className={styles.work_box}>
                    <div className={styles.work_title}>
                        {language === "english" ? "Otanix" : "اوتانیکس"}
                    </div>

                    <div className={styles.work_about}>
                        {language === "english"
                            ? "a movie and series website"
                            : "وبسایت فیلم و سریال"}
                    </div>

                    <div className={styles.work_image}>
                        <Image src={img4} alt="Project image" />
                    </div>

                    <div
                        className={`${styles.main_work_buttons} ${styles.show}`}
                    >
                        <a
                            className={styles.main_work_btn}
                            href="https://github.com/biweb-ir/Otanix"
                            target={"_blank"}
                        >
                            {language === "english"
                                ? "Github source"
                                : "سورس کد"}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
