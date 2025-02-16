provider "aws" {
  region = "us-east-1" // Change this to your desired AWS region
}

resource "aws_instance" "example" {
  ami =var.ami_id // The Amazon Machine Image (AMI) ID for the instance. Choose one compatible with your region.
  instance_type = var.instance_type // The instance type (t2.micro is eligible for the AWS Free Tier)
  subnet_id =var.subnet_id // The ID of the subnet where the instance will be launched. Make sure it belongs to the same VPC.
  key_name = var.key_name // The name of the SSH key pair to connect to the instance. Ensure you have created this key pair in AWS.
  tags = {
    Name = "example-instances" // Set a friendly name for the instance
  }
}



