ami_id= "ami-04b4f1a9cf54c11d0" // The Amazon Machine Image (AMI) ID for the instance. Choose one compatible with your region.
instance_type = "t2.micro" // The instance type (t2.micro is eligible for the AWS Free Tier)
subnet_id     = "subnet-05172bf977eca9945" // The ID of the subnet where the instance will be launched. Make sure it belongs to the same VPC.
key_name      = "key" // The name of the key pair to use for the instance.