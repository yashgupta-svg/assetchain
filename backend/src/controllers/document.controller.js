const documentService = require("../services/document.service");
const s3Service = require("../services/s3.service");

const getDocuments = async (req, res) => {
  try {
    const documents = await documentService.getDocuments();

    res.json({
      success: true,
      count: documents.length,
      documents,
    });
  } catch (error) {
    console.error("Documents fetch error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch documents",
      error: error.message,
    });
  }
};

const downloadDocument = async (req, res) => {
  try {
    const document = await documentService.getDocumentById(
      req.params.id
    );

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const result = await s3Service.downloadFile(
      document.file_name,
      document.s3_bucket
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${document.file_name}"`
    );

    if (result.ContentType) {
      res.setHeader("Content-Type", result.ContentType);
    }

    result.Body.pipe(res);
  } catch (error) {
    console.error("Document download error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to download document",
      error: error.message,
    });
  }
};

module.exports = {
  getDocuments,
  downloadDocument,
};