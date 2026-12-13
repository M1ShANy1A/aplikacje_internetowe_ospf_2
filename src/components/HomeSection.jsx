import Section from "./Section";

function HomeSection() {
    return (
        <Section id="strona-glowna" title="Strona główna">
            <p>To strona edukacyjna, na której wyjaśniono działanie protokołu OSPF (Open Shortest Path First) oraz sposób, w jaki routery automatycznie wyznaczają najlepsze trasy przesyłania pakietów w sieci komputerowej.</p>
            <div className="card">
                <h3>OSPF w skrócie</h3>
                <ul>
                    <li>jest protokołem routingu dynamicznego,</li>
                    <li>należy do protokołów stanu łącza,</li>
                    <li>jest otwartym standardem, więc działa na urządzeniach różnych producentów,</li>
                    <li>najlepszą trasę wybiera na podstawie kosztu łącza,</li>
                    <li>szybko reaguje na awarie i dobrze sprawdza się w średnich i dużych sieciach.</li>
                </ul>
            </div>
        </Section>
    );
}

export default HomeSection;
