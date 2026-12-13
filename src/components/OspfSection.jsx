import Section from "./Section";

function OspfSection() {
    return (
        <Section id="ospf" title="OSPF">
            <p>
                <strong>OSPF</strong> (Open Shortest Path First) to protokół routingu dynamicznego typu IGP. Opisuje go standard RFC 2328 (dla IPv4). Nazwa „Open” oznacza, że protokół jest otwartym standardem, a „Shortest Path First” – że do wyliczania tras używa algorytmu najkrótszej ścieżki Dijkstry (algorytm SPF).
            </p>
            <h3>Protokół stanu łącza</h3>
            <p>W protokołach wektora odległości (np. RIP) router wie głównie, ile „skoków” dzieli go od sieci. W OSPF każdy router opisuje swoje łącza i wysyła ten opis do pozostałych routerów. Dzięki temu wszystkie routery w obszarze mają taką samą „mapę” sieci i same wyliczają z niej trasy.</p>
            <div className="card-row">
                <div className="card">
                    <h3>Zalety</h3>
                    <ul>
                        <li>szybka reakcja na zmiany w sieci,</li>
                        <li>obsługa masek o różnej długości (VLSM),</li>
                        <li>wybór trasy według kosztu, a nie samej liczby skoków,</li>
                        <li>dobra skalowalność dzięki obszarom,</li>
                        <li>otwarty standard.</li>
                    </ul>
                </div>
                <div className="card">
                    <h3>Wady</h3>
                    <ul>
                        <li>trudniejsza konfiguracja niż w RIP,</li>
                        <li>większe wymagania co do pamięci i procesora routera,</li>
                        <li>wymaga przemyślanego podziału na obszary.</li>
                    </ul>
                </div>
            </div>
            <h3>Ważne pojęcia</h3>
            <div className="table-wrapper">
                <table>
                    <tbody>
                        <tr>
                            <th>Pojęcie</th>
                            <th>Znaczenie</th>
                        </tr>
                        <tr>
                            <td>Router ID</td>
                            <td>
                                32-bitowy identyfikator routera zapisywany jak adres IPv4, np. <code>1.1.1.1</code>.
                            </td>
                        </tr>
                        <tr>
                            <td>Sąsiad (neighbor)</td>
                            <td>Router w tej samej sieci, z którym nawiązano relację OSPF.</td>
                        </tr>
                        <tr>
                            <td>LSA</td>
                            <td>Komunikat z informacją o łączach i sieciach (Link State Advertisement).</td>
                        </tr>
                        <tr>
                            <td>LSDB</td>
                            <td>Baza danych stanu łącza, czyli zbiór wszystkich otrzymanych LSA.</td>
                        </tr>
                        <tr>
                            <td>SPF</td>
                            <td>Algorytm, który z bazy LSDB wylicza najlepsze trasy.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <h3>Dane techniczne</h3>
            <ul>
                <li>OSPF działa bezpośrednio na IP i używa numeru protokołu 89 (nie korzysta z TCP ani UDP),</li>
                <li>
                    wiadomości wysyła na adresy multicast <code>224.0.0.5</code> (wszystkie routery OSPF) i <code>224.0.0.6</code> (routery DR i BDR),
                </li>
                <li>domyślna odległość administracyjna wynosi 110.</li>
            </ul>
        </Section>
    );
}

export default OspfSection;
