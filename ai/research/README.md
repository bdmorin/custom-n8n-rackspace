# n8n Community Nodes Documentation

This directory contains the complete documentation for n8n Community Nodes, crawled from the official n8n documentation at https://docs.n8n.io/integrations/community-nodes/.

All files have been processed to remove navigation elements and contain only the main content.

## File Index

### Installation Documentation

| File | Description | Source URL |
|------|-------------|------------|
| `clean/installation-raw-clean.md` | General installation and management overview | https://docs.n8n.io/integrations/community-nodes/installation/ |
| `clean/installation-verified-install-clean.md` | Installing verified community nodes | https://docs.n8n.io/integrations/community-nodes/installation/verified-install/ |
| `clean/installation-gui-install-clean.md` | GUI-based installation process | https://docs.n8n.io/integrations/community-nodes/installation/gui-install/ |
| `clean/installation-manual-install-clean.md` | Manual installation procedures | https://docs.n8n.io/integrations/community-nodes/installation/manual-install/ |

### Usage and Management

| File | Description | Source URL |
|------|-------------|------------|
| `clean/usage-clean.md` | How to use community nodes | https://docs.n8n.io/integrations/community-nodes/usage/ |
| `clean/troubleshooting-clean.md` | Troubleshooting community node issues | https://docs.n8n.io/integrations/community-nodes/troubleshooting/ |

### Security and Risk Management

| File | Description | Source URL |
|------|-------------|------------|
| `clean/risks-clean.md` | Understanding risks of community nodes | https://docs.n8n.io/integrations/community-nodes/risks/ |
| `clean/blocklist-clean.md` | Community node blocklist | https://docs.n8n.io/integrations/community-nodes/blocklist/ |

### Development

| File | Description | Source URL |
|------|-------------|------------|
| `clean/build-community-nodes-clean.md` | Building and creating community nodes | https://docs.n8n.io/integrations/community-nodes/build-community-nodes/ |

### Node Development Resources (New!)

| File | Description | Source URL |
|------|-------------|------------|
| `clean/creating-nodes-overview-clean.md` | Complete overview of node creation process | https://docs.n8n.io/integrations/creating-nodes/ |
| `clean/declarative-style-node-clean.md` | **CRITICAL** - Declarative style node tutorial | https://docs.n8n.io/integrations/creating-nodes/build/declarative-style-node |
| `clean/programmatic-style-node-clean.md` | **CRITICAL** - Programmatic style node tutorial | https://docs.n8n.io/integrations/creating-nodes/build/programmatic-style-node |
| `clean/n8n-nodes-starter-clean.md` | Starter repository documentation and examples | https://github.com/n8n-io/n8n-nodes-starter |

## Key Information for Building Custom n8n Community Nodes

Based on the documentation, here are the essential requirements for building a community node for your n8n installation at https://n8n.provisioniam.app:

### Package Requirements

1. **Package naming**: Must start with `n8n-nodes-` or `@<scope>/n8n-nodes-`
2. **Keywords**: Must include `n8n-community-node-package` in package.json keywords
3. **n8n attribute**: Must add nodes and credentials to the `package.json` file inside the `n8n` attribute

### Development Resources

- **Starter template**: [n8n-nodes-starter](https://github.com/n8n-io/n8n-nodes-starter) (see `clean/n8n-nodes-starter-clean.md`)
- **Examples**: [n8n's own nodes](https://github.com/n8n-io/n8n/tree/master/packages/nodes-base/nodes)
- **Documentation**: [Building your own nodes](https://docs.n8n.io/integrations/creating-nodes/overview/) (see `clean/creating-nodes-overview-clean.md`)

### Node Building Approaches (Critical for Development)

1. **Declarative Style** (`clean/declarative-style-node-clean.md`):
   - JSON-based configuration
   - Easier to build and maintain
   - Suitable for most API integrations
   - Step-by-step NASA API tutorial included

2. **Programmatic Style** (`clean/programmatic-style-node-clean.md`):
   - Full TypeScript/JavaScript control
   - More flexibility for complex logic
   - Required for advanced node features
   - Complete webhook node tutorial included

### Quality Assurance

- Use the n8n linter to check your node
- Test locally before deployment
- Follow n8n's community node standards

### Deployment Options

- **NPM Registry**: For public community nodes
- **Manual Installation**: For private/internal nodes (suitable for your ProvisionIAM setup)

### Quick Start for ProvisionIAM n8n

Based on the crawled documentation, for your setup at https://n8n.provisioniam.app:

1. **Choose Approach**: Start with declarative style unless you need complex logic
2. **Use Starter**: Clone n8n-nodes-starter repository
3. **Follow Tutorial**: Use the NASA API example as a template
4. **Package Name**: Use `@provisioniam/n8n-nodes-rackspace` or similar
5. **Install Manually**: Copy to n8n's custom nodes directory
6. **Test Locally**: Use n8n's linter and local testing

## File Generation Details

- **Generated**: $(date)
- **Crawling method**: crawl4ai CLI tool
- **Processing**: Automated extraction to remove navigation and keep main content
- **Total files**: 13 clean documentation files
- **Added resources**: Node development tutorials, starter repository, and both declarative/programmatic approaches

## Notes for LLM Reference

These files contain comprehensive information about:
- Community node installation methods (verified, GUI, manual)
- Security considerations and risk management
- Development standards and requirements
- Troubleshooting common issues
- Node building and submission processes
- **Complete node development tutorials** (declarative vs programmatic approaches)
- **Starter repository examples** and project setup
- **Step-by-step guides** for building real-world integrations

### Recommended Reading Order for Development:

1. `clean/creating-nodes-overview-clean.md` - Understand the basics
2. `clean/n8n-nodes-starter-clean.md` - Set up your development environment
3. `clean/declarative-style-node-clean.md` - **Start here for most nodes**
4. `clean/programmatic-style-node-clean.md` - Advanced functionality
5. `clean/build-community-nodes-clean.md` - Publishing standards
6. `clean/installation-manual-install-clean.md` - Local deployment

All content has been optimized for LLM consumption with navigation elements removed and only essential documentation preserved.