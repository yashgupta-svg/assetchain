const blocks = [
  {
    blockNumber: 1842,
    transactionId: "TX-8A21F9",
    assetId: "A1001",
    action: "Create Asset",
    user: "admin",
    status: "VALID",
  },
  {
    blockNumber: 1843,
    transactionId: "TX-8A22C4",
    assetId: "A1002",
    action: "Transfer Asset",
    user: "manager1",
    status: "VALID",
  },
  {
    blockNumber: 1844,
    transactionId: "TX-8A23D8",
    assetId: "A1003",
    action: "Create Asset",
    user: "admin",
    status: "VALID",
  },
  {
    blockNumber: 1845,
    transactionId: "TX-8A24E1",
    assetId: "A1001",
    action: "Transfer Request",
    user: "user1",
    status: "VALID",
  },
];

const getBlocks = () => {
  return blocks;
};

const getBlockByNumber = (blockNumber) => {
  return blocks.find(
    (block) => block.blockNumber === Number(blockNumber)
  );
};

const getTransactionById = (transactionId) => {
  return blocks.find(
    (block) => block.transactionId === transactionId
  );
};

const getNetworkInfo = () => {
  return {
    network: "AssetChain",
    channel: "mychannel",
    organizations: ["Org1MSP", "Org2MSP"],
    consensus: "Raft",
    chaincode: "asset-contract",
  };
};

module.exports = {
  getBlocks,
  getBlockByNumber,
  getTransactionById,
  getNetworkInfo,
};