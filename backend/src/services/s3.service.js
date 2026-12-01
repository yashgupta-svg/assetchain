const {
  PutObjectCommand,
  ListObjectsV2Command,
  GetObjectCommand,
} = require("@aws-sdk/client-s3");

const { s3 } = require("../config/aws");

const BUCKET = process.env.AWS_S3_BUCKET;

const uploadFile = async (fileName, fileBuffer, contentType) => {
  const command = new PutObjectCommand({
    Bucket: BUCKET,
    Key: fileName,
    Body: fileBuffer,
    ContentType: contentType,
  });

  await s3.send(command);

  return {
    fileName,
    bucket: BUCKET,
  };
};

const listFiles = async () => {
  const command = new ListObjectsV2Command({
    Bucket: BUCKET,
  });

  const result = await s3.send(command);

  return result.Contents || [];
};

const downloadFile = async (fileName, bucket) => {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: fileName,
  });

  const result = await s3.send(command);

  return result;
};

module.exports = {
  uploadFile,
  listFiles,
  downloadFile,
};