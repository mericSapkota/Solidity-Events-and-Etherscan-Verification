const { ethers } = require("hardhat");

async function main() {
  const simpleStorageFactory = await ethers.getContractFactory("SimpleStorage");
  console.log("Deploying SimpleStorage...");
  const simpleStorage = await simpleStorageFactory.deploy();
  await simpleStorage.waitForDeployment();
  console.log(`Deployed SimpleStorage to: ${simpleStorage.target}`);

  const tx = await simpleStorage.addNumber(12);
  const transactionReceipt = await tx.wait();
  console.log(transactionReceipt.logs[0].args[0].toString());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
