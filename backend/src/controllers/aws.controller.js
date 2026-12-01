const awsService = require("../services/aws.service");

const getAWSStatus = async (req, res) => {
  try {
    const status = await awsService.getAWSStatus();

    res.json({
      success: true,
      aws: status,
    });
  } catch (error) {
    console.error("AWS status error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to check AWS status",
    });
  }
};

const getAWSServices = async (req, res) => {
  try {
    const services = await awsService.getAWSServices();

    res.json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    console.error("AWS services error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to check AWS services",
    });
  }
};

module.exports = {
  getAWSStatus,
  getAWSServices,
};