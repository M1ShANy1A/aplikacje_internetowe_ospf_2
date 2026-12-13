import Section from "./Section";

function RoutingSection() {
    return (
        <Section id="routing" title="Routing">
            <p>
                <strong>Routing</strong> (trasowanie) to wybieranie drogi, którą pakiet IP ma przejść z jednej sieci do drugiej. Robi to router, czyli urządzenie łączące różne sieci.
            </p>
            <p>
                Router sprawdza adres docelowy pakietu i szuka go w swojej <strong>tablicy routingu</strong>. Gdy znajdzie pasującą trasę, wysyła pakiet do następnego routera (ang. <em>next hop</em>) przez odpowiedni interfejs.
            </p>
            <div className="card">
                <h3>Co zawiera tablica routingu?</h3>
                <ul>
                    <li>adres sieci docelowej wraz z maską,</li>
                    <li>adres następnego routera lub interfejs wyjściowy,</li>
                    <li>metrykę, czyli liczbę oceniającą, jak dobra jest trasa,</li>
                    <li>źródło trasy, np. sieć podłączona bezpośrednio, trasa statyczna lub protokół dynamiczny.</li>
                </ul>
            </div>
            <h3>Routing statyczny i dynamiczny</h3>
            <div className="card-row">
                <div className="card">
                    <h3>Statyczny</h3>
                    <p>Trasy wpisuje ręcznie administrator. Jest to proste, ale gdy łącze ulegnie awarii, router sam nie zmieni trasy. Dobrze sprawdza się w małych sieciach.</p>
                </div>
                <div className="card">
                    <h3>Dynamiczny</h3>
                    <p>Routery wymieniają informacje za pomocą protokołu routingu (np. RIP, EIGRP lub OSPF) i same aktualizują trasy. Jest to wygodne w większych sieciach.</p>
                </div>
            </div>
            <h3>IGP i EGP</h3>
            <p>
                Protokoły <strong>IGP</strong> działają wewnątrz jednej organizacji, czyli jednego systemu autonomicznego. Należą do nich OSPF, RIP i EIGRP. Protokoły <strong>EGP</strong>, np. BGP, łączą różne systemy autonomiczne, na przykład sieci różnych operatorów internetowych.
            </p>
            <h3>Odległość administracyjna</h3>
            <p>
                Router może poznać tę samą sieć z kilku źródeł. Wtedy wybiera źródło z mniejszą <strong>odległością administracyjną</strong> (AD). Poniżej znajdują się wartości domyślne w urządzeniach Cisco.
            </p>
            <div className="table-wrapper">
                <table>
                    <tbody>
                        <tr>
                            <th>Źródło trasy</th>
                            <th>Odległość administracyjna</th>
                        </tr>
                        <tr>
                            <td>Sieć podłączona bezpośrednio</td>
                            <td>0</td>
                        </tr>
                        <tr>
                            <td>Trasa statyczna</td>
                            <td>1</td>
                        </tr>
                        <tr>
                            <td>EIGRP</td>
                            <td>90</td>
                        </tr>
                        <tr>
                            <td>OSPF</td>
                            <td>110</td>
                        </tr>
                        <tr>
                            <td>RIP</td>
                            <td>120</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </Section>
    );
}

export default RoutingSection;
