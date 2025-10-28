import Header from "./components/Header";
import HomeFirstSection from "./components/HomeFirstSection";
import Services from "./components/Services";
import Works from "./components/Works";
import Abilities from "./components/Abilities";
import Contact from "./components/Contact";
import Language from "./components/Language";
import { useState } from "react";

export default function Home() {
    const [language, setLanguage] = useState(false);
    const [langStatus, setLangStatus] = useState("english");

    if (language) {
        return (
            <div>
                <Header language={langStatus} />
                <HomeFirstSection language={langStatus} />
                <Services language={langStatus} />
                <Works language={langStatus} />
                <Abilities language={langStatus} />
                <Contact language={langStatus} />
            </div>
        );
    } else {
        return (
            <div>
                <Language set={setLanguage} setLang={setLangStatus} />
            </div>
        );
    }
}
