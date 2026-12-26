# lastweekilearned
My little blog and experiments that go with it. 

## Setup

Eventually want to turn these into more of a script... But for now, assuming Digital Ocean:

- Configure Pulumi
  - Digital Ocean: https://www.pulumi.com/registry/packages/digitalocean/ 
  - Assumes local DIY backend: https://www.pulumi.com/docs/iac/operations/stack-management/using-a-diy-backend/
- Deploy with Pulumi: `pulumi preview` then `pulumi up`
- DigitalOcean Setup
  - Setup `doctl` locally: https://docs.digitalocean.com/reference/doctl/how-to/install/
  - Setup `ssh` for accessing the droplet: https://docs.digitalocean.com/platform/teams/how-to/upload-ssh-keys/
- Ghost Setup: https://docs.ghost.org/install/ubuntu

## Next Steps

- Migrate to Docker setup:
  - Install Docker: https://docs.docker.com/engine/install/
  - Setup ghost with docker: https://docs.ghost.org/install/docker
