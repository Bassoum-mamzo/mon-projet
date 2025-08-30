import React from "react";

// 🔹 On définit le type des props attendues par le composant Greeting
type GreetingProps = {
  name: string; // name doit être une chaîne de caractères
};

// 🔹 Composant fonctionnel avec typage des props
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Bonjour, {name} !</div>;
};

export default Greeting;
