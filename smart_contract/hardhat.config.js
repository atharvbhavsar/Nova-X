// const { API_URL, PRIVATE_KEY } = process.env;
require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.19",
  defaultNetwork: "localhost",
  networks: {
    hardhat: {},
    localhost: {
      url: "http://127.0.0.1:8545"
    },
    // sepolia: {
    //    url: API_URL,
    //    accounts: [`0x${PRIVATE_KEY}`]
    // }
  },
};