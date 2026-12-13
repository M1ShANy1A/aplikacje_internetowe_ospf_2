import Section from "./Section";
import diagramImage from "../assets/obszary-ospf.jpg";

function AreasSection() {
    return (
        <Section id="obszary" title="Obszary OSPF">
            <p>
                W dużej sieci baza LSDB mogłaby być ogromna, a router często liczyłby trasy od nowa. Dlatego sieć dzieli się na <strong>obszary</strong> (ang. <em>areas</em>). Router zna szczegółowo tylko swój obszar, a o pozostałych dostaje skrócone informacje.
            </p>
            <p>
                Obszar o numerze <strong>0</strong> to <strong>obszar szkieletowy</strong> (backbone). Każdy inny obszar musi być z nim połączony.
            </p>
            <div className="diagram">
                <img src={diagramImage} alt="Schemat OSPF: obszar 0 (backbone) z routerami R1, R2 (ASBR, połączony z Internetem), R3 i R4 (ABR) oraz obszary 1 (R5) i 2 (R6)" />
            </div>
            <h3>Rodzaje routerów</h3>
            <div className="table-wrapper">
                <table>
                    <tbody>
                        <tr>
                            <th>Rodzaj</th>
                            <th>Opis</th>
                        </tr>
                        <tr>
                            <td>Router wewnętrzny</td>
                            <td>Wszystkie jego interfejsy należą do jednego obszaru.</td>
                        </tr>
                        <tr>
                            <td>Router szkieletowy</td>
                            <td>Ma co najmniej jeden interfejs w obszarze 0.</td>
                        </tr>
                        <tr>
                            <td>ABR</td>
                            <td>Router graniczny obszarów (Area Border Router). Ma interfejsy w kilku obszarach i przekazuje informacje między nimi.</td>
                        </tr>
                        <tr>
                            <td>ASBR</td>
                            <td>Router graniczny systemu autonomicznego. Wprowadza do OSPF trasy z innego źródła, np. z innego protokołu routingu.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <h3>Po co obszary?</h3>
            <ul>
                <li>mniejsza baza LSDB na każdym routerze,</li>
                <li>rzadsze i szybsze obliczanie tras,</li>
                <li>zmiany w jednym obszarze mniej obciążają resztę sieci,</li>
                <li>możliwość łączenia adresów (sumaryzacji) na routerach ABR.</li>
            </ul>
            <p>
                Istnieją też obszary specjalne, np. <strong>stub</strong>, <strong>totally stubby</strong> i <strong>NSSA</strong>. Ograniczają one rodzaje informacji przesyłanych do obszaru, aby routery miały mniejsze tablice. Na początek wystarczy wiedzieć, że istnieją.
            </p>
        </Section>
    );
}

export default AreasSection;
