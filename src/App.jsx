// import "./App.css";
// import Counter from "./Counter";
// // import Button from "./Button"
// // import { Welcome } from "./Button";
// // import { Button } from "./Button";
// // import { Composition } from "./Composition";

// function App() {
//   return (
//     <div>
//       <h1>Salom</h1>
//       <Counter />
//       {/* <Button text='click me' type='button'/> */}
//       {/* <Button isLoggedIn={true}/> */}
//       {/* <Welcome isLoggedIn={true}/> */}
//       {/* <Button>
//         salom
//       </Button>

//       <Button>
//         <span>blue</span>
//         Men yangi buttonman
//       </Button>

//       <Composition>
//         Men yangi Compostionman
//         <p>paragraph</p>
//       </Composition> */}

//     </div>
//   );
// };

// export default App;

import { Card } from "./Card";
import { Alert } from "./Alert";
function App() {
  return (
    <div className="app">
      <Card title="Sarlavha">
        <Alert>
          <p>xatolik yuz berdi</p>
        </Alert>
      </Card>

      <Card title="Sarlavha 2">
        <Alert type='success'>
          <p>Hammasi o'xshadi</p>
        </Alert>
      </Card>
    </div>
  );
}

export default App;
