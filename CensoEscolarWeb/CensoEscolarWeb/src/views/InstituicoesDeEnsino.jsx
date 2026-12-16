import { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';



function InstituicoesDeEnsino() {
  const [IFs, setIFs] = useState([]);


  const puxarDados = () => {
    fetch('http://localhost:5000/instituicoesensino')
      .then((response) => response.json())
      .then((data) => {
        const ifs = [...data]
          .sort((a, b) => Number(b.QT_MAT_BAS) - Number(a.QT_MAT_BAS))
          .slice(0, 10);
        setIFs(ifs);
      })
      .catch((e) => console.error('erro', e));
  };

  const apagar = (id) => {
    fetch(`http://localhost:5000/instituicoesensino/${id}`, { method: 'DELETE' })
      .then((response) => {
        if (response.ok) {
          puxarDados();
        } else {
          console.error('erro rsolve ai', response.status);
        }
      })
      .catch((e) => console.error('te vira ai', e));
  };


  useEffect(() => {
    puxarDados();
  }, []);



  return (
    <>
      <h2 className="mb-3">instituições de ensino</h2>
      <h4 className="mb-3"> as 10 instituiços mais matriculadas na paraiba</h4>

      <Table striped bordered hover responsive size="sm">
        <thead>
          <tr>
            <th>posicao</th>
            <th>instituica</th>
            <th>municipio</th>
            <th>uf</th>
            <th>basica</th>
            <th>infantil</th>
            <th>fundamental</th>
            <th>medio</th>
            <th>profissional</th>
            <th>eja</th>
            <th>especial</th>
            <th>apagar</th>
          </tr>
        </thead>

        <tbody>
          {IFs.map((d, indice) => (
            <tr key={d.CO_ENTIDADE}>
              <td>{indice + 1}</td>
              <td>{d.NO_ENTIDADE}</td>
              <td>{d.NO_MUNICIPIO}</td>
              <td>{d.SG_UF}</td>
              <td>{d.QT_MAT_BAS}</td>
              <td>{d.QT_MAT_INF}</td>
              <td>{d.QT_MAT_FUND}</td>
              <td>{d.QT_MAT_MED}</td>
              <td>{d.QT_MAT_PROF}</td>
              <td>{d.QT_MAT_EJA}</td>
              <td>{d.QT_MAT_ESP}</td>
              <td>
                <Button
                  variant="danger"
                  onClick={() => apagar(d.CO_ENTIDADE)}
            >
                  banido
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>


  );
}

export default InstituicoesDeEnsino;