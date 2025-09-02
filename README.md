# Custom n8n Rackspace Node

A custom n8n community node for Rackspace Cloud integrations, designed for the ProvisionIAM n8n instance.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.17.0-brightgreen)](https://nodejs.org/)
[![n8n Version](https://img.shields.io/badge/n8n-latest-orange)](https://n8n.io/)

## Overview

This repository contains custom n8n nodes for integrating with Rackspace Cloud services. Built following n8n's community node standards and designed specifically for internal use at ProvisionIAM.

## Features

- **Rackspace Cloud Integration**: Direct API integration with Rackspace services
- **n8n Compatible**: Built using n8n's declarative node architecture
- **Type Safe**: Full TypeScript support with proper type definitions
- **Well Documented**: Comprehensive documentation following FOSS best practices

## Installation

### For ProvisionIAM n8n Instance

This node is designed for manual installation on your private n8n instance:

```bash
# Clone the repository
git clone https://github.com/bdmorin/custom-n8n-rackspace.git
cd custom-n8n-rackspace

# Install dependencies
npm install

# Build the node
npm run build

# Install to your n8n instance (adjust path as needed)
cp -r dist/* /path/to/n8n/custom-nodes/
```

### For Development

```bash
# Clone and setup
git clone https://github.com/bdmorin/custom-n8n-rackspace.git
cd custom-n8n-rackspace
npm install

# Link for development
npm link
# Then in your n8n installation directory:
npm link custom-n8n-rackspace
```

## Development

This project follows n8n's community node standards and uses their recommended development workflow.

### Prerequisites

- Node.js >= 18.17.0
- npm or yarn
- TypeScript knowledge
- Basic understanding of n8n workflows

### Quick Start

```bash
# Setup development environment
npm run dev

# Run linter
npm run lint

# Run tests
npm test

# Build for production
npm run build
```

### Project Structure

```
├── nodes/                 # n8n node definitions
├── credentials/           # Credential definitions
├── dist/                  # Built output
├── ai/                    # AI research and documentation
│   └── research/         # n8n development documentation
├── package.json          # Node.js package configuration
└── tsconfig.json         # TypeScript configuration
```

## Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating, you agree to uphold this code.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Follow our coding standards (enforced by linter)
4. Add tests for new functionality
5. Commit using conventional commits
6. Push to your branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Documentation

- [n8n Community Node Documentation](ai/research/README.md) - Complete development reference
- [API Documentation](docs/api.md) - Rackspace API integration details
- [Changelog](CHANGELOG.md) - Version history and changes

## Support

- **Issues**: Report bugs and request features via [GitHub Issues](https://github.com/bdmorin/custom-n8n-rackspace/issues)
- **Discussions**: Community discussions on [GitHub Discussions](https://github.com/bdmorin/custom-n8n-rackspace/discussions)

## Acknowledgments

- Built using [n8n's node starter template](https://github.com/n8n-io/n8n-nodes-starter)
- Follows [n8n community node standards](https://docs.n8n.io/integrations/community-nodes/build-community-nodes/)
- Documentation crawled and processed using [crawl4ai](https://github.com/unclecode/crawl4ai)

## Roadmap

See our [project roadmap](https://github.com/bdmorin/custom-n8n-rackspace/projects/1) for planned features and improvements.

---

**Note**: This is a private community node designed for ProvisionIAM's n8n instance. It follows FOSS principles but is not intended for public npm registry distribution.