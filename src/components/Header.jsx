import Navigation from "./Navigation";

function Header(props) {
    let buttonText = "Ciemny motyw";
    if (props.theme === "dark") {
        buttonText = "Jasny motyw";
    }

    return (
        <header>
            <div className="header-top">
                <div>
                    <h1>OSPF</h1>
                    <p>Open Shortest Path First - strona edukacyjna</p>
                </div>
                <button id="theme-button" type="button" onClick={props.onToggleTheme}>
                    {buttonText}
                </button>
            </div>
            <Navigation />
        </header>
    );
}

export default Header;
