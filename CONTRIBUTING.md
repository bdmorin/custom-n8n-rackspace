# Contributing to Custom n8n Rackspace Node

Thank you for your interest in contributing! This document provides guidelines and information for contributors.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing](#testing)
- [Documentation](#documentation)

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating, you agree to uphold this code. Please report unacceptable behavior to [@bdmorin](https://github.com/bdmorin).

## Getting Started

### Prerequisites

- Node.js >= 18.17.0
- npm or yarn
- Git
- Basic understanding of:
  - TypeScript/JavaScript
  - n8n workflows and nodes
  - REST APIs
  - Rackspace Cloud services (helpful but not required)

### Development Setup

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/custom-n8n-rackspace.git
   cd custom-n8n-rackspace
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/bdmorin/custom-n8n-rackspace.git
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Run the development setup**:
   ```bash
   npm run dev
   ```

## Development Workflow

### Branching Strategy

We use a GitHub Flow-based strategy:

- `main` - Production ready code
- `develop` - Integration branch for features
- `feature/*` - New features
- `bugfix/*` - Bug fixes
- `hotfix/*` - Critical production fixes
- `release/*` - Release preparation

### Creating a Feature Branch

```bash
# Update your local main branch
git checkout main
git pull upstream main

# Create and checkout feature branch
git checkout -b feature/your-feature-name

# Push branch to your fork
git push -u origin feature/your-feature-name
```

### Making Changes

1. **Follow n8n standards**: Reference the [n8n community node documentation](ai/research/README.md)
2. **Write tests** for new functionality
3. **Update documentation** as needed
4. **Run linter** before committing:
   ```bash
   npm run lint
   npm run lint:fix  # Auto-fix issues
   ```
5. **Test your changes**:
   ```bash
   npm test
   npm run test:watch  # For development
   ```

## Coding Standards

### TypeScript/JavaScript

- Use **TypeScript** for all new code
- Follow **ESLint** and **Prettier** configurations
- Use **camelCase** for variables and functions
- Use **PascalCase** for classes and types
- Use **kebab-case** for file names

### n8n Node Standards

- Follow [n8n's node building guidelines](ai/research/clean/build-community-nodes-clean.md)
- Use **declarative style** unless programmatic is required
- Implement proper **error handling**
- Add appropriate **parameter validation**
- Include **helpful descriptions** for all properties

### File Structure

```
nodes/
├── Rackspace/
│   ├── Rackspace.node.ts          # Main node file
│   ├── RackspaceDescription.ts    # Node description
│   └── GenericFunctions.ts       # Shared functions
credentials/
├── RackspaceApi.credentials.ts    # API credentials
```

## Commit Guidelines

We use [Conventional Commits](https://www.conventionalcommits.org/) specification:

### Format

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code changes that neither fix bugs nor add features
- `perf`: Performance improvements
- `test`: Adding or modifying tests
- `chore`: Maintenance tasks
- `ci`: CI/CD changes

### Examples

```bash
git commit -m "feat(rackspace): add cloud server management node"
git commit -m "fix(credentials): handle invalid API key gracefully"
git commit -m "docs: update installation instructions"
git commit -m "chore: update dependencies to latest versions"
```

## Pull Request Process

### Before Submitting

1. **Sync with upstream**:
   ```bash
   git checkout main
   git pull upstream main
   git checkout your-feature-branch
   git rebase main
   ```

2. **Run all checks**:
   ```bash
   npm run lint
   npm test
   npm run build
   ```

3. **Update documentation** if needed

### Creating the PR

1. **Push your branch** to your fork
2. **Create a Pull Request** from your fork to the upstream repository
3. **Fill out the PR template** completely
4. **Link related issues** using keywords (e.g., "Fixes #123")

### PR Requirements

- [ ] Code follows project standards
- [ ] Tests pass
- [ ] Documentation updated
- [ ] Conventional commit messages
- [ ] No merge conflicts
- [ ] Approved by maintainer(s)

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- --testNamePattern="RackspaceNode"
```

### Writing Tests

- Use **Jest** testing framework
- Place test files adjacent to source files with `.test.ts` suffix
- Test both **happy paths** and **error cases**
- Mock external API calls
- Aim for **>80% code coverage**

### Test Structure

```typescript
describe('RackspaceNode', () => {
  beforeEach(() => {
    // Setup
  });

  describe('server operations', () => {
    it('should create a new server successfully', async () => {
      // Test implementation
    });

    it('should handle API errors gracefully', async () => {
      // Error case testing
    });
  });
});
```

## Documentation

### Types of Documentation

1. **Code Comments**: Inline documentation for complex logic
2. **README Updates**: Keep the main README current
3. **API Documentation**: Document node inputs, outputs, and behaviors
4. **Changelog**: Update for all user-facing changes

### Documentation Standards

- Use **clear, concise language**
- Include **code examples** where helpful
- Keep documentation **up-to-date** with code changes
- Use **Markdown** formatting consistently

## Release Process

Releases are managed by maintainers using semantic versioning:

- **Patch** (1.0.x): Bug fixes, documentation updates
- **Minor** (1.x.0): New features, backwards compatible
- **Major** (x.0.0): Breaking changes

## Getting Help

- **Documentation**: Check [ai/research/README.md](ai/research/README.md) for n8n development guides
- **Issues**: Search existing [GitHub Issues](https://github.com/bdmorin/custom-n8n-rackspace/issues)
- **Discussions**: Ask questions in [GitHub Discussions](https://github.com/bdmorin/custom-n8n-rackspace/discussions)
- **Maintainer**: Tag [@bdmorin](https://github.com/bdmorin) for urgent issues

## Recognition

All contributors will be recognized in:
- Repository contributors page
- Release notes for significant contributions
- README acknowledgments section

Thank you for contributing to making this project better! 🚀