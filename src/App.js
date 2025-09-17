import logo from "./logo.svg";
import "./App.css";
import web3 from "./web3";
import lottery from "./lottery";
import React from "react";

class App extends React.Component {
  state = {
    manager: "",
    players: [],
    balance: "",
    message: ""
  };

  async componentDidMount() {
    this.fetchContractData();
  }

  fetchContractData = async () => {
    const manager = await lottery.methods.manager().call();
    const players = await lottery.methods.getPlayers().call();
    const balance = await web3.eth.getBalance(lottery.options.address);

    this.setState({ manager, players, balance });
  }

  async onSubmit(evt) {
    evt.preventDefault(); // Prevent form submission reload
    console.log("You tried to submit the form");

    const accounts = await web3.eth.getAccounts();

    this.setState({ message: "Waiting on transaction success..." });

    try {
      await lottery.methods.enter().send({
        from: accounts[0],
        value: web3.utils.toWei(this.state.value, "ether"),
      });
  
      await this.fetchContractData();
  
      this.setState({ message: "You have been entered!" });
    }
    catch (err) {
      this.setState({ message: "Transaction failed: " + err.message });
    }

  }

  render() {
    return (
      <div className="App">
        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <p>
            Contract is managed by {this.state.manager}.
            <br />
            There are currently {this.state.players.length} people entered,
            <br />
            competing to win {web3.utils.fromWei(
              this.state.balance,
              "ether"
            )}{" "}
            ether!
          </p>
          <hr />
          <form onSubmit={this.onSubmit.bind(this)}>
            <h4>Want to try your luck?</h4>
            <div>
              <label>Amount of ether to enter</label>
              <input
                value={this.state.value}
                onChange={(evt) => this.setState({ value: evt.target.value })}
              />
            </div>
            <button>Enter</button>
          </form>

          <hr />

          <h4>Ready to pick a winner?</h4>
          <button
            type="button"
            onClick={async () => {
              const accounts = await web3.eth.getAccounts();

              this.setState({ message: "Waiting on transaction success..." });

              try {
                await lottery.methods.pickWinner().send({
                  from: accounts[0],
                });
            
                await this.fetchContractData();
            
                this.setState({ message: "A winner has been picked!" });
              }
              catch (err) {
                this.setState({ message: "Transaction failed: " + err.message });
              }
            }}
          >
            Pick a winner!
          </button>

          <hr />

          <h1>{this.state.message}</h1>
        </header>
      </div>
    );
  }
}
export default App;
