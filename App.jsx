// import CoreConcept from './CoreConcept';
// import { Header } from './Header';

// import { useRef, useState } from 'react';
// import './App.css';
// import Example from './Example';
// import Discount from './Discount';
// import image1 from './assets/costa.jpg';
// import image2 from './assets/kam.jpg';
// import image3 from './assets/vitaly.jpg';
// import Greeting from './Greeting';
// import Counter from './Counter';
// function App(){
//   const [name, setName] = useState('Ned Stark')
//   const nameRef = useRef();

//   const submitButton = () => {
//     // setName(nameRef.current.value)
//   };

//   return (
//     <div className="App">
//       <p>{name}</p>
//       <h1>Who is your favorite Game of Thrones Character</h1>
//       {/* <Header/>
      // <section className='core-concept'>
      //   <CoreConcept title="JXK" description="Jsx is a javascript syntax extension" image={image1} />
      //   <CoreConcept title="Component" description="Component is a javascript function" image={image2} />
      //   <CoreConcept title="State" description="State is a way of updating the user Interface" image={image3} />
      // </section>
      // <Greeting/>
      // <About>
      //   <h3>This is about section</h3>
      //   <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae, consequuntur.</p>
      // </About> */}
      // {/* <Counter /> */}
      // {/* <Discount /> */}
      //   {/* <Example /> */}
//         <div>
//           <input placeholder="Enter your prefered GOT character...." ref={nameRef} type='text' />
          
//           <button type="button" onClick={submitButton}>
//             submit
//           </button>
//         </div>
//     </div>
//   );
// }

// export default App;

// import React from 'react';
// import { Navbar, Container, Nav, Card, Row, Col } from 'react-bootstrap';

// import './App.css';

// function App() {
//   return (
//     <>
//       <div className="App">
//         {/* Navbar */}
//         <Navbar bg="dark" variant="dark" expand="lg">
//           <Container>
//             <Navbar.Brand href="#">My React App</Navbar.Brand>
//             <Navbar.Toggle aria-controls="basic-navbar-nav" />
//             <Navbar.Collapse id="basic-navbar-nav">
//               <Nav className="me-auto">
//                 <Nav.Link href="#">Home</Nav.Link>
//                 <Nav.Link href="#">About</Nav.Link>
//                 <Nav.Link href="#">Contact</Nav.Link>
//               </Nav>
//             </Navbar.Collapse>
//           </Container>
//         </Navbar>

//         {/* Heading */}
//         <Container className="my-4">
//           <h1 className="text-center">Welcome to My React App</h1>
//         </Container>

//         {/* Cards */}
//         <Container>
//           <Row>
//             <Col md={4}>
//               <Card className="mb-3">
//                 <Card.Body>
//                   <Card.Title>Card 1</Card.Title>
//                   <Card.Text>This is card number 1.</Card.Text>
//                 </Card.Body>
//               </Card>
//             </Col>
//             <Col md={4}>
//               <Card className="mb-3">
//                 <Card.Body>
//                   <Card.Title>Card 2</Card.Title>
//                   <Card.Text>This is card number 2.</Card.Text>
//                 </Card.Body>
//               </Card>
//             </Col>
//             <Col md={4}>
//               <Card className="mb-3">
//                 <Card.Body>
//                   <Card.Title>Card 3</Card.Title>
//                   <Card.Text>This is card number 3.</Card.Text>
//                 </Card.Body>
//               </Card>
//             </Col>
//           </Row>
//         </Container>
//       </div>
//     </>
//   );
// }

// export default App;


import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card } from "react-bootstrap";

import Name from "./Name.jsx";
import Price from "./Price.jsx";
import Description from "./Description.jsx";
import Image from "./Image.jsx";

import profileImage from "./assets/vitaly.jpg";

const firstName = "Omolara"; 

const App = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "50px" }}>
      
      <Card style={{ width: "18rem", padding: "10px", textAlign: "center" }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <h3>Hello, {firstName ? firstName : "there!"}</h3>
        {firstName && (
          <img
            src={profileImage}
            alt="profile"
            style={{ borderRadius: "50%", marginTop: "10px", width: "100px" }}
          />
        )}
      </div>
    </div>
  );
};

export default App;