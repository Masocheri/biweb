import styles from "@/styles/Contact.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faGithub } from "@fortawesome/free-brands-svg-icons";
import { useState, useEffect, useCallback } from "react";
import axios from "axios";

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

export default function Contact({ language }) {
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

    const [name, setName] = useState("");
    const [number, setNumber] = useState("");
    const [message, setMessage] = useState("");

    const sendMessage = (userName, userNumber, userMessage) => {
        axios
            .post("https://7484ab5e3fd3ef.lhr.life/send/", {
                name: userName,
                number: userNumber,
                body: userMessage,
            })
            .then((response) => {
                setName("");
                setNumber("");
                setMessage("");
                alert("Message sent successfully");
            })
            .catch((error) => {
                alert("There is a problem!");
            });
    };

    return (
        <div
            className={`${styles.contact_container} ${
                language === "persian" ? styles.persian : ""
            }`}
        >
            <div className={styles.contact_sections}>
                <div className={styles.contact_right_section}>
                    <div
                        className={`${
                            scrollY >=
                            (matches4
                                ? 5000
                                : matches3
                                ? 3900
                                : matches2
                                ? 4200
                                : matches1
                                ? 4500
                                : 4600)
                                ? styles.show
                                : ""
                        } ${styles.inf_box}`}
                    >
                        <span>
                            <FontAwesomeIcon icon={faGithub} />
                        </span>

                        <div>
                            {language === "english" ? "Github" : "گیتهاب"}
                        </div>
                        <div>biweb-ir</div>
                    </div>

                    <div
                        className={`${
                            scrollY >=
                            (matches4
                                ? 5000
                                : matches3
                                ? 3900
                                : matches2
                                ? 4300
                                : matches1
                                ? 4600
                                : 4700)
                                ? styles.show
                                : ""
                        } ${styles.inf_box}`}
                    >
                        <span>
                            <FontAwesomeIcon icon={faEnvelope} />
                        </span>

                        <div>{language === "english" ? "Email" : "ایمیل"}</div>
                        <div>Masibowallet@gmail.com</div>
                    </div>

                    <div
                        className={`${
                            scrollY >=
                            (matches4
                                ? 5100
                                : matches3
                                ? 4000
                                : matches2
                                ? 4400
                                : matches1
                                ? 4700
                                : 4800)
                                ? styles.show
                                : ""
                        } ${styles.inf_box}`}
                    >
                        <span>
                            <FontAwesomeIcon icon={faPaperPlane} />
                        </span>

                        <div>
                            {language === "english" ? "Telegram" : "تلگرام"}
                        </div>
                        <div>@Iboshonam</div>
                    </div>

                    <div
                        className={`${
                            scrollY >=
                            (matches4
                                ? 5100
                                : matches3
                                ? 4000
                                : matches2
                                ? 4500
                                : matches1
                                ? 4800
                                : 4900)
                                ? styles.show
                                : ""
                        } ${styles.inf_box}`}
                    >
                        <span>
                            <FontAwesomeIcon icon={faInstagram} />
                        </span>

                        <div>
                            {language === "english"
                                ? "Instagram"
                                : "اینستاگرام"}
                        </div>
                        <div>@Masocheri</div>
                    </div>
                </div>

                <div className={styles.contact_left_section}>
                    <div className={styles.title_box}>
                        <div
                            className={
                                scrollY >=
                                (matches4
                                    ? 5200
                                    : matches3
                                    ? 4100
                                    : matches2
                                    ? 4500
                                    : matches1
                                    ? 4800
                                    : 4900)
                                    ? styles.show
                                    : ""
                            }
                        >
                            {language === "english"
                                ? "contact us"
                                : "تماس با ما"}
                        </div>

                        <span
                            className={
                                scrollY >=
                                (matches4
                                    ? 5200
                                    : matches3
                                    ? 4100
                                    : matches2
                                    ? 4500
                                    : matches1
                                    ? 4800
                                    : 4900)
                                    ? styles.show
                                    : ""
                            }
                        >
                            {language === "english"
                                ? "send message to us"
                                : "برای ما پیام ارسال کنید"}
                        </span>
                    </div>

                    <form onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="text"
                            onChange={(e) => setName(e.target.value)}
                            placeholder={
                                language === "english"
                                    ? "Your full name"
                                    : "نام و شهرت"
                            }
                            value={name}
                            className={
                                scrollY >=
                                (matches4
                                    ? 5200
                                    : matches3
                                    ? 4100
                                    : matches2
                                    ? 4500
                                    : matches1
                                    ? 4800
                                    : 4900)
                                    ? styles.show
                                    : ""
                            }
                        />
                        <input
                            type="text"
                            placeholder={
                                language === "english"
                                    ? "Your number"
                                    : "شماره تلفن"
                            }
                            value={number}
                            onChange={(e) => setNumber(e.target.value)}
                            className={
                                scrollY >=
                                (matches4
                                    ? 5200
                                    : matches3
                                    ? 4100
                                    : matches2
                                    ? 4500
                                    : matches1
                                    ? 4800
                                    : 4900)
                                    ? styles.show
                                    : ""
                            }
                        />
                        <textarea
                            placeholder={
                                language === "english"
                                    ? "Your message"
                                    : "متن پیام"
                            }
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className={
                                scrollY >=
                                (matches4
                                    ? 5500
                                    : matches3
                                    ? 4200
                                    : matches2
                                    ? 4600
                                    : matches1
                                    ? 4900
                                    : 5100)
                                    ? styles.show
                                    : ""
                            }
                        />
                        <div
                            onClick={() => sendMessage(name, number, message)}
                            className={
                                scrollY >=
                                (matches4
                                    ? 5600
                                    : matches3
                                    ? 4200
                                    : matches2
                                    ? 4600
                                    : matches1
                                    ? 4900
                                    : 5200)
                                    ? styles.show
                                    : ""
                            }
                        >
                            {language === "english"
                                ? "send message"
                                : "ارسال پیام"}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
