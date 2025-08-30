import React, { Component } from "react";

// 🔹 On définit le type de l'état du composant Counter
type CounterState = {
  count: number; // state "count" est un nombre
};

// 🔹 Pas de props ici, donc on met {} pour le premier type générique
class Counter extends Component<{}, CounterState> {
  // 🔹 Initialisation de l'état
  state: CounterState = {
    count: 0,
  };

  // 🔹 Méthode pour incrémenter le compteur
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
