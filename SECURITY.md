# Security Policy

## Supported Versions

We release patches for security vulnerabilities for the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take the security of AutoVibe seriously. If you believe you have found a security vulnerability, please report it to us as described below.

### Where to Report

**Please do NOT report security vulnerabilities through public GitHub issues.**

Instead, please report them via email to: **[your-security-email@example.com]**

You should receive a response within 48 hours. If for some reason you do not, please follow up via email to ensure we received your original message.

### What to Include

Please include the following information in your report:

- Type of issue (e.g., buffer overflow, SQL injection, cross-site scripting, etc.)
- Full paths of source file(s) related to the manifestation of the issue
- The location of the affected source code (tag/branch/commit or direct URL)
- Any special configuration required to reproduce the issue
- Step-by-step instructions to reproduce the issue
- Proof-of-concept or exploit code (if possible)
- Impact of the issue, including how an attacker might exploit it

### What to Expect

- We will acknowledge receipt of your vulnerability report within 48 hours
- We will send you regular updates about our progress
- We will notify you when the vulnerability is fixed
- We will publicly disclose the vulnerability after a fix is released (with credit to you if desired)

## Security Best Practices for Users

### API Key Security

- **Never commit API keys** to version control
- Store API keys in `api-config.json` (which is gitignored)
- Rotate API keys regularly
- Use environment variables for sensitive data

### Running Generated Code

- **Review all AI-generated code** before execution
- Run scripts in isolated environments when possible
- Be cautious with scripts that:
  - Access the network
  - Modify files
  - Execute system commands
  - Handle sensitive data

### Network Security

- The API server binds to `localhost` by default
- Only expose the API to your network if necessary
- Use strong API keys (generated via Settings)
- Consider using a reverse proxy with authentication for remote access

### Ollama Security

- Keep Ollama updated to the latest version
- Review Ollama's security recommendations
- Be aware that local models can still be exploited with malicious prompts

## Known Security Considerations

### Local AI Models

- AI models can be prompted to generate malicious code
- Always review generated code before execution
- Models may inadvertently include sensitive data from training

### Electron Security

- We follow Electron security best practices
- Context isolation is enabled
- Node integration is disabled in renderer processes
- Remote module is disabled

### API Server

- API authentication is required by default
- CORS is configured to allow only localhost
- Input validation is performed on all endpoints

## Security Updates

Security updates will be released as soon as possible after a vulnerability is confirmed. Users will be notified via:

- GitHub Security Advisories
- Release notes
- Email (if subscribed to notifications)

## Bug Bounty Program

We currently do not have a bug bounty program. However, we greatly appreciate security researchers who responsibly disclose vulnerabilities and will publicly acknowledge your contribution (if desired).

## Disclosure Policy

- We will investigate all legitimate reports
- We will keep you informed of the progress
- We will publicly disclose vulnerabilities after they are fixed
- We will credit researchers who report vulnerabilities (unless they prefer to remain anonymous)

## Comments on This Policy

If you have suggestions on how this process could be improved, please submit a pull request or open an issue.

---

**Last Updated**: 2025-11-18
