const s3Service = require("../services/s3.service");
const documentService = require("../services/document.service");

const listFiles = async (req, res) => {
  try {
    const files = await s3Service.listFiles();

    res.json({
      success: true,
      count: files.length,
      files,
    });
  } catch (error) {
    console.error("S3 list error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to list S3 files",
      error: error.message,
    });
  }
};

const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const result = await s3Service.uploadFile(
      req.file.originalname,
      req.file.buffer,
      req.file.mimetype
    );

    const document = await documentService.createDocument(
      result.fileName,
      result.bucket
    );

    res.json({
      success: true,
      message: "File uploaded successfully",
      file: result,
      document,
    });
  } catch (error) {
    console.error("S3 upload error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to upload file",
      error: error.message,
    });
  }
};

module.exports = {
  listFiles,
  uploadFile,
};