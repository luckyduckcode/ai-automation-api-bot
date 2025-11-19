# Contributing to AutoVibe

First off, thank you for considering contributing to AutoVibe! It's people like you that make AutoVibe such a great tool.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Commit Message Guidelines](#commit-message-guidelines)

---

## Code of Conduct

This project and everyone participating in it is governed by our commitment to providing a welcoming and inspiring community for all. Please be respectful and constructive in your interactions.

### Our Standards

- **Be respectful** - Different viewpoints and experiences are valuable
- **Be constructive** - Focus on what is best for the community
- **Be collaborative** - Work together towards common goals
- **Be patient** - Remember that people have varying levels of experience

---

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

**Bug Report Template:**

```markdown
**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
 - OS: [e.g. Windows 11]
 - AutoVibe Version: [e.g. 1.0.0]
 - Ollama Version: [e.g. 0.1.20]
 - Python Version: [e.g. 3.11.0]

**Additional context**
Any other context about the problem.
```

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title** - Use a descriptive title
- **Detailed description** - Explain the enhancement and why it would be useful
- **Examples** - Provide examples of how the feature would work
- **Alternatives** - Describe alternatives you've considered

### Contributing Code

1. **Fork the repository** and create your branch from `main`
2. **Make your changes** following our coding standards
3. **Test your changes** thoroughly
4. **Update documentation** if needed
5. **Submit a pull request**

---

## Development Setup

### Prerequisites

- Node.js 18+ and npm
- Python 3.8+
- Ollama installed and running
- Git

### Setup Steps

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/autovibe.git
cd autovibe

# Navigate to app directory
cd app

# Install dependencies
npm install

# Start development server
npm start
```

### Project Structure

```
app/
├── main.js           # Electron main process
├── renderer.js       # UI logic and event handlers
├── preload.js        # Secure bridge between main and renderer
├── api-server.js     # Express API server
├── index.html        # Main UI
├── styles.css        # Application styles
└── examples/         # Example scripts
```

### Running Tests

```bash
# Run the test suite
npm test

# Run specific test file
python test_vibe_coder.py
```

---

## Pull Request Process

### Before Submitting

1. **Update documentation** - Ensure README and other docs reflect your changes
2. **Test thoroughly** - Test on your target platform(s)
3. **Follow coding standards** - Ensure code follows project conventions
4. **Update CHANGELOG** - Add a note about your changes (if applicable)

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Testing
Describe the tests you ran and how to reproduce them.

## Checklist
- [ ] My code follows the project's coding standards
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have updated the documentation accordingly
- [ ] My changes generate no new warnings
- [ ] I have tested my changes thoroughly
```

### Review Process

1. Maintainers will review your PR within 1-2 weeks
2. Address any requested changes
3. Once approved, a maintainer will merge your PR
4. Your contribution will be included in the next release!

---

## Coding Standards

### JavaScript/Node.js

- Use **ES6+ features** where appropriate
- Use **camelCase** for variables and functions
- Use **PascalCase** for classes
- Use **UPPER_SNAKE_CASE** for constants
- Add **JSDoc comments** for functions
- Keep functions **small and focused**

**Example:**

```javascript
/**
 * Generates code using the Ollama API
 * @param {string} prompt - The user's prompt
 * @param {Object} options - Generation options
 * @returns {Promise<string>} Generated code
 */
async function generateCode(prompt, options = {}) {
  // Implementation
}
```

### Python

- Follow **PEP 8** style guide
- Use **snake_case** for functions and variables
- Use **PascalCase** for classes
- Add **docstrings** to all functions and classes
- Type hints are encouraged

**Example:**

```python
def process_automation(script_path: str, timeout: int = 30) -> dict:
    """
    Process and execute an automation script.
    
    Args:
        script_path: Path to the Python script
        timeout: Maximum execution time in seconds
        
    Returns:
        Dictionary containing execution results
    """
    # Implementation
```

### CSS

- Use **kebab-case** for class names
- Group related properties together
- Add comments for complex sections
- Prefer CSS variables for theming

**Example:**

```css
/* Chat message styling */
.chat-message {
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 8px;
  
  /* Typography */
  font-size: 14px;
  line-height: 1.5;
  
  /* Colors */
  background: var(--message-bg);
  color: var(--message-text);
}
```

---

## Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Code style changes (formatting, missing semi-colons, etc)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **chore**: Changes to build process or auxiliary tools

### Examples

```
feat(api): add endpoint for model switching

Add new POST /api/models/switch endpoint to allow dynamic
model switching without restarting the application.

Closes #123
```

```
fix(editor): resolve syntax highlighting issue

Fixed CodeMirror not properly highlighting Python f-strings
in certain edge cases.

Fixes #456
```

```
docs(readme): update installation instructions

Added troubleshooting section and clarified Ollama setup steps.
```

---

## Areas We Need Help

- 🐛 **Bug fixes** - Check the issues labeled `bug`
- ✨ **New features** - Check issues labeled `enhancement`
- 📝 **Documentation** - Improve guides, add examples
- 🧪 **Testing** - Write tests, improve test coverage
- 🎨 **UI/UX** - Design improvements, accessibility
- 🌍 **Internationalization** - Add language support

---

## Questions?

- **GitHub Discussions** - For general questions and discussions
- **GitHub Issues** - For bug reports and feature requests
- **Email** - [your-email@example.com] for private inquiries

---

## Recognition

Contributors will be recognized in:
- The project README
- Release notes
- Our contributors page (coming soon)

Thank you for contributing to AutoVibe! 🎉
