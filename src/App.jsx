import { useState, useEffect } from "react";
import Header from "./components/Header";
import HomeSection from "./components/HomeSection";
import RoutingSection from "./components/RoutingSection";
import OspfSection from "./components/OspfSection";
import AreasSection from "./components/AreasSection";
import VersionsSection from "./components/VersionsSection";
import ConfigSection from "./components/ConfigSection";
import Footer from "./components/Footer";
import BackToTopButton from "./components/BackToTopButton";

function App() {
    const [theme, setTheme] = useState(localStorage.getItem("theme") === "dark" ? "dark" : "light");

    useEffect(function () {
        if (theme === "dark") {
            document.body.classList.add("dark-theme");
        } else {
            document.body.classList.remove("dark-theme");
        }
    }, [theme]);

    function toggleTheme() {
        if (theme === "dark") {
            setTheme("light");
            localStorage.setItem("theme", "light");
        } else {
            setTheme("dark");
            localStorage.setItem("theme", "dark");
        }
    }

    return (
        <>
            <Header theme={theme} onToggleTheme={toggleTheme} />
            <main>
                <HomeSection />
                <RoutingSection />
                <OspfSection />
                <AreasSection />
                <VersionsSection />
                <ConfigSection />
            </main>
            <Footer />
            <BackToTopButton />
        </>
    );
}

export default App;
