const blockchainService = require("../services/blockchain.service");

const getBlocks = (req, res) => {
  const blocks = blockchainService.getBlocks();

  res.json({
    success: true,
    count: blocks.length,
    blocks,
  });
};

const getBlockByNumber = (req, res) => {
  const block = blockchainService.getBlockByNumber(
    req.params.number
  );

  if (!block) {
    return res.status(404).json({
      success: false,
      message: "Block not found",
    });
  }

  res.json({
    success: true,
    block,
  });
};

const getTransactionById = (req, res) => {
  const transaction =
    blockchainService.getTransactionById(req.params.txId);

  if (!transaction) {
    return res.status(404).json({
      success: false,
      message: "Transaction not found",
    });
  }

  res.json({
    success: true,
    transaction,
  });
};

const getNetworkInfo = (req, res) => {
  const networkInfo = blockchainService.getNetworkInfo();

  res.json({
    success: true,
    network: networkInfo,
  });
};

module.exports = {
  getBlocks,
  getBlockByNumber,
  getTransactionById,
  getNetworkInfo,
};