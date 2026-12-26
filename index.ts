import * as digitalocean from "@pulumi/digitalocean";
const protect = { protect: true };

const vpc = new digitalocean.Vpc(
  "default-nyc3",
  {
    name: "default-nyc3",
    region: digitalocean.Region.NYC3,
    ipRange: "10.108.0.0/20",
  },
  protect,
);

const setupGhostDroplet = ({
  name,
  projectName,
  tagName,
  description,
}: {
  name: string;
  projectName: string;
  tagName: string;
  description: string;
}) => {
  const tag = new digitalocean.Tag(tagName, { name }, protect);

  const droplet = new digitalocean.Droplet(
    name,
    {
      name,
      image: "159651797",
      region: digitalocean.Region.NYC3,
      size: digitalocean.DropletSlug.DropletS1VCPU2GB,
      vpcUuid: vpc.id,
      tags: [tag.name],
      ipv6: true,
      monitoring: true,
    },
    protect,
  );

  new digitalocean.Project(
    projectName,
    {
      name,
      description,
      purpose: "Website or blog",
      isDefault: true,
      resources: [droplet.dropletUrn, "do:reservedip:143.244.223.207"],
    },
    protect,
  );
};

setupGhostDroplet({
  name: "lastweekilearned-wp",
  tagName: "wp-tag",
  projectName: "wp-project",
  description: "WordPress Version of the Blog",
});

setupGhostDroplet({
  name: "lwil-ghost",
  tagName: "ghost",
  projectName: "lwil",
  description: "ghost version of the blog",
});
