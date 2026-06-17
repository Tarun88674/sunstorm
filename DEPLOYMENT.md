# Deployment Instructions

This guide explains how and where to deploy the SUNSTORM ticket booking website.

---

## 📋 Deployment Parameters

The site is hosted on AWS using S3 static website hosting and CloudFront CDN.

- **AWS Account ID:** `912243546333`
- **AWS CLI Profile Name:** `sunstorm-prod`
- **S3 Bucket Name:** `sunstorm-website-2026`
- **CloudFront Distribution ID:** `E26JWD73YL6P6I`
- **Live Site Domain:** [www.sun-storm.in](http://www.sun-storm.in)

---

## 🚀 How to Deploy

To push local updates to the live site, execute the following three commands in sequence from your project root:

### 1. Build the Production Bundle
Compile and optimize the React/Vite assets:
```bash
npm run build
```

### 2. Upload to S3
Synchronize the compiled `dist/` folder with your S3 bucket, deleting any old, unused assets:
```bash
aws s3 sync dist/ s3://sunstorm-website-2026 --delete --profile sunstorm-prod
```

### 3. Invalidate the CloudFront Cache
Clear the CloudFront CDN cache so that users receive the fresh build immediately:
```bash
aws cloudfront create-invalidation --distribution-id E26JWD73YL6P6I --paths "/*" --profile sunstorm-prod
```

---

## 🛠 Prerequisites

Before deploying, ensure you have:
1. The **AWS CLI** installed.
2. The `sunstorm-prod` IAM credentials configured on your local machine under `~/.aws/credentials`. You can verify your connection by running:
   ```bash
   aws sts get-caller-identity --profile sunstorm-prod
   ```
