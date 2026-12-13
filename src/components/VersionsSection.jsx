import Section from "./Section";

function VersionsSection() {
    return (
        <Section id="wersje" title="OSPFv2 i OSPFv3">
            <p>
                <strong>OSPFv2</strong> służy do routingu IPv4. Dla sieci <strong>IPv6</strong> powstała nowa wersja – <strong>OSPFv3</strong> (RFC 5340). Obie działają według tych samych zasad: sąsiedzi, LSA, SPF i obszary.
            </p>
            <div className="table-wrapper">
                <table>
                    <tbody>
                        <tr>
                            <th>Cecha</th>
                            <th>OSPFv2</th>
                            <th>OSPFv3</th>
                        </tr>
                        <tr>
                            <td>Obsługiwany protokół</td>
                            <td>IPv4</td>
                            <td>IPv6 (w nowszych wersjach także IPv4)</td>
                        </tr>
                        <tr>
                            <td>Standard</td>
                            <td>RFC 2328</td>
                            <td>RFC 5340</td>
                        </tr>
                        <tr>
                            <td>Adresy multicast</td>
                            <td>224.0.0.5 i 224.0.0.6</td>
                            <td>FF02::5 i FF02::6</td>
                        </tr>
                        <tr>
                            <td>Adres źródłowy pakietów</td>
                            <td>adres IPv4 interfejsu</td>
                            <td>adres link-local interfejsu</td>
                        </tr>
                        <tr>
                            <td>Włączanie na interfejsie</td>
                            <td>
                                polecenie <code>network</code> w procesie OSPF
                            </td>
                            <td>
                                polecenie <code>ipv6 ospf</code> na interfejsie
                            </td>
                        </tr>
                        <tr>
                            <td>Uwierzytelnianie</td>
                            <td>wbudowane w protokół</td>
                            <td>przez IPsec</td>
                        </tr>
                        <tr>
                            <td>Router ID</td>
                            <td>32 bity</td>
                            <td>32 bity (nadal zapisywany jak adres IPv4)</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="note">
                <p>W OSPFv3 Router ID nadal ma 32 bity. Jeśli router nie ma żadnego adresu IPv4, trzeba ustawić go ręcznie.</p>
            </div>
        </Section>
    );
}

export default VersionsSection;
