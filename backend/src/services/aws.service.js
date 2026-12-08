const {
  STSClient,
  GetCallerIdentityCommand,
} = require("@aws-sdk/client-sts");

const {
  S3Client,
  HeadBucketCommand,
} = require("@aws-sdk/client-s3");

const region = process.env.AWS_REGION || "ap-south-1";
const bucket = process.env.AWS_S3_BUCKET;

const sts = new STSClient({
  region,
});

const s3 = new S3Client({
  region,
});

const getAWSStatus = async () => {
  try {
    const identity = await sts.send(
      new GetCallerIdentityCommand({})
    );

    return {
      connected: true,
      region,
      account: identity.Account,
      arn: identity.Arn,
      bucket,
    };
  } catch (error) {
    console.error("AWS connection check failed:");
    console.error("Name:", error.name);
    console.error("Message:", error.message);
    console.error("Code:", error.code);

    return {
      connected: false,
      region,
      bucket,
      error: error.message,
    };
  }
};

const getAWSServices = async () => {
  let s3Status = "ERROR";

  try {
    await s3.send(
      new HeadBucketCommand({
        Bucket: bucket,
      })
    );

    s3Status = "ACTIVE";
  } catch (error) {
    console.error("S3 bucket check failed:");
    console.error("Name:", error.name);
    console.error("Message:", error.message);
    console.error("Code:", error.code);
  }

  return [
    {
      name: "S3",
      status: s3Status,
      purpose: "Document storage",
      bucket,
    },
    {
      name: "IAM",
      status: "ACTIVE",
      purpose: "AWS access control",
    },
  ];
};

module.exports = {
  getAWSStatus,
  getAWSServices,
};