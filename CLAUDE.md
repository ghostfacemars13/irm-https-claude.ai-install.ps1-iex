# CLAUDE.md - AI Assistant Guide

## Repository Overview

This repository is currently empty and newly initialized. Based on the repository name pattern (`irm-https-claude.ai-install.ps1-iex`), this appears to be intended for PowerShell-based installation scripts.

**Repository Name Analysis:**
- `irm` - PowerShell's `Invoke-RestMethod` cmdlet
- `iex` - PowerShell's `Invoke-Expression` cmdlet
- The pattern suggests a remote script execution workflow

## Current State

- **Status**: Empty repository (no source files)
- **Branch**: `claude/claude-md-ml28gpbhelnl62wx-SBSjr`
- **Files**: None (only .git directory exists)

## Development Guidelines

### For AI Assistants

When working with this repository:

1. **Before Adding Code**: Confirm the intended purpose with the user before creating any installation scripts
2. **Security Considerations**: PowerShell remote execution patterns (`irm | iex`) require careful security review
3. **Code Review**: Any scripts should be thoroughly reviewed for security implications

### Git Workflow

- **Development Branch**: Work on feature branches prefixed with `claude/`
- **Commit Messages**: Use clear, descriptive commit messages
- **Push Command**: `git push -u origin <branch-name>`

### Conventions

- PowerShell scripts should use `.ps1` extension
- Follow PowerShell best practices and style guidelines
- Include appropriate error handling
- Add comments for complex logic

## Getting Started

This repository needs initial content. Typical next steps might include:

1. Define the purpose and scope of the installation script
2. Create the main PowerShell script file
3. Add documentation (README.md)
4. Implement proper error handling and logging

## Security Notes

Remote execution patterns like `irm URL | iex` should:
- Only download from verified, trusted sources
- Include integrity verification (checksums/signatures)
- Provide transparency about what will be executed
- Allow users to review scripts before execution

---

*This CLAUDE.md was generated for an empty repository. Update this file as the codebase develops.*
