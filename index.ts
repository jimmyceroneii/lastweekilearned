import * as digitalocean from "@pulumi/digitalocean";

const name = "lastweekilearned-wp";
const protect = { protect: true };

const vpc = new digitalocean.Vpc("default-nyc3", {
    name: "default-nyc3",
    region: digitalocean.Region.NYC3,
    ipRange: "10.108.0.0/20",
}, protect);

const tag = new digitalocean.Tag("wp-tag", { name }, protect);

const droplet = new digitalocean.Droplet(name, {
    name,
    image: "159651797",
    region: digitalocean. Region.NYC3,
    size: digitalocean.DropletSlug.DropletS1VCPU2GB,
    vpcUuid: vpc.id,
    tags: [tag.name],
    ipv6: true,
    monitoring: true,
}, protect);

new digitalocean.Project("wp-project", {
    name,
    description: "WordPress Version of the Blog",
    purpose: "Website or blog",
    isDefault: true,
    resources: [
        droplet.dropletUrn,
        "do:reservedip:143.244.223.207",
    ],
}, protect);
