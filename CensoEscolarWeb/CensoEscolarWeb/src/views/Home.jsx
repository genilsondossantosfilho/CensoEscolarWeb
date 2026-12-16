import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Carrossel from '../components/Carrossel';
import Cards from '../components/Cards';


function Home() {

  return (
    <>
      <Carrossel />
      <Row className="mt-4 g-3">
        <Col md={4}>
          <Cards/>
        </Col>
        <Col md={4}>
          <Cards/>
        </Col>
        <Col md={4}>
          <Cards/>
        </Col>
      </Row>
    </>
  );
}

export default Home;
