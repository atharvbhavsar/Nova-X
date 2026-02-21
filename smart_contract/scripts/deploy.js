const hre = require("hardhat");

async function main() {
  const SoulboundDegree = await hre.ethers.getContractFactory("SoulboundDegree");
  const soulboundDegree = await SoulboundDegree.deploy();

  await soulboundDegree.waitForDeployment();

  console.log( 
    `SoulboundDegree deployed to ${soulboundDegree.target}`
  );
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});