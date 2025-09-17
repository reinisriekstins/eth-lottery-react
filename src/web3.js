import Web3 from "web3";
 
window.ethereum.request({ method: "eth_requestAccounts" });

const web3 = new Web3(window.ethereum);

// Add network detection function
export const getNetwork = async () => {
  const networkId = await web3.eth.net.getId();
  let networkName;
  
  switch(networkId) {
    case 1n:
      networkName = 'Ethereum Mainnet';
      break;
    case 5n:
      networkName = 'Goerli Testnet';
      break;
    case 11155111n:
      networkName = 'Sepolia Testnet';
      break;
    case 1337n:
      networkName = 'Local Network';
      break;
    default:
      networkName = 'Unknown Network';
  }
  
  console.log(`Connected to: ${networkName} (ID: ${networkId})`);
  return { networkId, networkName };
};

export default web3;