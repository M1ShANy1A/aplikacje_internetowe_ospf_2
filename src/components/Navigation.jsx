const links = [
    { id: "strona-glowna", text: "Start" },
    { id: "routing", text: "Routing" },
    { id: "ospf", text: "OSPF" },
    { id: "obszary", text: "Obszary" },
    { id: "wersje", text: "v2 i v3" },
    { id: "konfiguracja", text: "Konfiguracja" },
];

function Navigation() {
    return (
        <nav aria-label="Menu główne">
            <ul>
                {links.map(function (link) {
                    return (
                        <li key={link.id}>
                            <a href={"#" + link.id}>{link.text}</a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

export default Navigation;
