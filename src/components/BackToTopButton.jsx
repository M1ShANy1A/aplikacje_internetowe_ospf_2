import { useState, useEffect } from "react";

function BackToTopButton() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(function () {
        function showOrHideButton() {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        }

        window.addEventListener("scroll", showOrHideButton);
        return function () {
            window.removeEventListener("scroll", showOrHideButton);
        };
    }, []);

    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    let buttonClass = "";
    if (isVisible) {
        buttonClass = "visible";
    }

    return (
        <button id="back-to-top" className={buttonClass} type="button" aria-label="Wróć na górę strony" onClick={scrollToTop}>
            &uarr;
        </button>
    );
}

export default BackToTopButton;
