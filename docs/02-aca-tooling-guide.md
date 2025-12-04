# ACA Tooling Guide

## Overview

This guide helps you choose and use the right AI Coding Assistant (ACA) for different tasks in this template.

## ACA Comparison

### Cursor
**Best for**: Multi-file edits, understanding codebase structure, following patterns

**Strengths**:
- Excellent at understanding file relationships
- Great for refactoring across multiple files
- Good at following established patterns

**How to Use**:
- Reference `learning/checklists/prompt-patterns-cursor.md` for prompt templates
- Use `// ACA-TASK:` comments to guide Cursor
- Leverage the consistent file structure

### Claude Code
**Best for**: Architecture decisions, complex logic, documentation

**Strengths**:
- Strong reasoning about architecture
- Good at understanding domain boundaries
- Excellent for writing documentation

**How to Use**:
- Reference `docs/03-stack-reference.md` for architecture context
- Use domain READMEs in `features/<domain>/README.md`
- Provide prompt templates from `learning/checklists/prompt-patterns-claude.md`

### GitHub Copilot
**Best for**: Inline completions, repetitive code, quick snippets

**Strengths**:
- Fast inline suggestions
- Good at following patterns
- Great for boilerplate code

**How to Use**:
- Reference example patterns in `components/examples/`
- Maintain strict typing for better suggestions
- Use predictable component patterns

### Cody (Sourcegraph)
**Best for**: Semantic search, finding similar code, understanding patterns

**Strengths**:
- Excellent semantic search
- Good at finding similar implementations
- Understands code patterns

**How to Use**:
- Use `// PATTERN:` tags in comments
- Search for patterns like "filter-panel" or "form-with-validation"
- Reference example components

## Task-Specific Recommendations

### Creating a New Feature
1. Use Cursor to scaffold the structure
2. Use Copilot for component boilerplate
3. Use Claude for complex logic

### Refactoring
1. Use Cursor for multi-file changes
2. Use Cody to find similar patterns
3. Use Claude to verify architecture

### Debugging
1. Use Cody to find similar bugs
2. Use Cursor to understand context
3. Use Claude for complex reasoning

### Documentation
1. Use Claude for writing docs
2. Use Cursor to understand code structure
3. Use Cody to find examples

## Best Practices

1. **Be Specific**: Provide context about what you're trying to achieve
2. **Use Comments**: Mark tasks with `// ACA-TASK:` or `// CORE-TASK-XX:`
3. **Reference Patterns**: Point to example components or patterns
4. **Iterate**: Start broad, then refine based on results
5. **Verify**: Always review and test ACA-generated code

## Prompt Templates

See `learning/checklists/prompt-patterns-cursor.md` and `learning/checklists/prompt-patterns-claude.md` for specific prompt templates.

