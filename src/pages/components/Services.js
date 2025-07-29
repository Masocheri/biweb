import styles from "@/styles/Services.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPager,
    faCode,
    faMobile,
    faLock,
    faDesktop,
    faHeadset,
} from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect, useCallback } from "react";

export default function Services({ language }) {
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

    return (
        <div
            className={`${styles.services_container} ${
                language === "persian" ? styles.persian : ""
            }`}
        >
            <div
                className={`${styles.services_main_tile} ${
                    scrollY >= 400 ? styles.show : ""
                }`}
            >
                {language === "english" ? "Services" : "سرویس ها"}
            </div>

            <div
                className={`${styles.services_mini_title} ${
                    scrollY >= 400 ? styles.show : ""
                }`}
            >
                {language === "english"
                    ? "Biweb team services"
                    : "سرویس های تیم بای وب"}
            </div>

            <div
                className={`${styles.services_boxes} ${
                    scrollY >= 500 ? styles.show : ""
                }`}
            >
                <div className={styles.service_box}>
                    <div className={styles.service_information}>
                        <div className={styles.service_icon}>
                            <FontAwesomeIcon icon={faPager} />
                        </div>

                        <div className={styles.service_title}>
                            {language === "english"
                                ? "User interface design"
                                : "طراحی رابط کاربری"}
                        </div>
                    </div>

                    <div className={styles.service_about}>
                        {language === "english"
                            ? "If you are looking for the most beautiful site, Biweb is ready to work, act soon!"
                            : "اگر به دنبال زیباترین سایت هستید بای وب آماده کار است زود اقدام کنید!"}
                    </div>
                </div>

                <div className={styles.service_box}>
                    <div className={styles.service_information}>
                        <div className={styles.service_icon}>
                            <FontAwesomeIcon icon={faCode} />
                        </div>

                        <div className={styles.service_title}>
                            {language === "english"
                                ? "Development of complex website structures."
                                : "توسعه ساختارهای پیچیده وب سایت"}
                        </div>
                    </div>

                    <div className={styles.service_about}>
                        {language === "english"
                            ? "Bweb can prepare your project as soon as possible with power and speed!"
                            : "بای وب می تواند پروژه شما را در اسرع وقت با قدرت و سرعت آماده کند!"}
                    </div>
                </div>

                <div className={styles.service_box}>
                    <div className={styles.service_information}>
                        <div className={styles.service_icon}>
                            <FontAwesomeIcon icon={faMobile} />
                        </div>

                        <div className={styles.service_title}>
                            {language === "english"
                                ? "Mobile software development"
                                : "توسعه نرم افزار موبایل"}
                        </div>
                    </div>

                    <div className={styles.service_about}>
                        {language === "english"
                            ? "If you need a mobile application with all the features, leave it to us."
                            : "اگر به یک اپلیکیشن موبایل با تمامی امکانات نیاز دارید، آن را به ما بسپارید."}
                    </div>
                </div>

                <div className={styles.service_box}>
                    <div className={styles.service_information}>
                        <div className={styles.service_icon}>
                            <FontAwesomeIcon icon={faLock} />
                        </div>

                        <div className={styles.service_title}>
                            {language === "english"
                                ? "High security!"
                                : "امنیت بالا!"}
                        </div>
                    </div>

                    <div className={styles.service_about}>
                        {language === "english"
                            ? "Due to having a strong backend, Biweb makes your website very secure and without security bugs."
                            : "بای وب به دلیل داشتن یک بک اند قوی، وب سایت شما را بسیار امن و بدون اشکالات امنیتی می کند."}
                    </div>
                </div>

                <div className={styles.service_box}>
                    <div className={styles.service_information}>
                        <div className={styles.service_icon}>
                            <FontAwesomeIcon icon={faDesktop} />
                        </div>

                        <div className={styles.service_title}>
                            {language === "english"
                                ? "Professional front-end development"
                                : "توسعه فرانت اند حرفه ای"}
                        </div>
                    </div>

                    <div className={styles.service_about}>
                        {language === "english"
                            ? "If you need a dynamic, beautiful and professional template, Biweb is here!"
                            : "اگر به یک قالب پویا، زیبا و حرفه ای نیاز دارید، بای وب اینجاست!"}
                    </div>
                </div>

                <div className={styles.service_box}>
                    <div className={styles.service_information}>
                        <div className={styles.service_icon}>
                            <FontAwesomeIcon icon={faHeadset} />
                        </div>

                        <div className={styles.service_title}>
                            {language === "english"
                                ? "Biweb Support"
                                : "پشتیبانی بای وب"}
                        </div>
                    </div>

                    <div className={styles.service_about}>
                        {language === "english"
                            ? "One year free support on all projects"
                            : "یک سال پشتیبانی رایگان در تمامی پروژه ها"}
                    </div>
                </div>
            </div>
        </div>
    );
}
