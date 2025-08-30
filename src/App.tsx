import React from "react";
import Greeting from "./Greeting";
import Counter from "./Counter";

// 🔹 Composant principal qui utilise Greeting et Counter
function App() {
  return (
    <div>
      {/* On passe une prop "name" au composant Greeting */}
      <Greeting name="Mamadou" />

      {/* On affiche le compteur */}
      <Counter />
    </div>
  );
}

export default App;
