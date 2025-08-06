# AI Script Builder - Solution Document

## Project Overview

A visual markdown editor for non-technical users to create LLM prompts. Users can visually edit content while generating markdown output that LLMs can parse.

## Tech Stack

- **React 19** + **TypeScript** - Modern frontend
- **TipTap** - Rich text editor with custom extensions
- **Tailwind CSS v4** - Styling
- **Radix UI** - Accessible components
- **Vite** - Build tool

## Core Features ✅ COMPLETED

### 1. Visual Markdown Editor
- ✅ Real-time markdown preview
- ✅ Rich text formatting (headings, bold, italic, lists, etc.)
- ✅ Parse incoming markdown and render properly
- ✅ Serialize back to markdown preserving all formatting

### 2. Function Badge System
- ✅ Interactive function badges with hover tooltips
- ✅ Dropdown menus for function selection/replacement
- ✅ Delete functionality (dropdown + delete key)
- ✅ Parse `<% function UUID %>` placeholders
- ✅ Serialize badges back to `<% function UUID %>` format
- ✅ Initial content processing on page load

### 3. Editor Features
- ✅ Visual editing (no markdown knowledge required)
- ✅ Real-time markdown output preview
- ✅ Error handling with UI feedback
- ✅ Keyboard accessibility

## Architecture

### Services
- **`PromptService`** - Handles markdown ↔ HTML conversion, could be a placeholder for api integration.
- **`FunctionService`** - Manages function specifications, also a placeholder for api integration.

### Custom TipTap Extensions
- **`FunctionNode`** - Custom node for function placeholders
- **`FunctionBadge`** - React component for interactive badges

### Content Flow

```mermaid
flowchart TD
    A[PromptService.fetch] --> B[TipTap Editor parseHTML]
    B --> C[FunctionNode Extension Creates FunctionBadge]
    C --> D[Interactive Badges with dropdowns & tooltips]
    D --> E[User Edits Visual interface]
    E --> F[PromptService.update]
    F --> G[Markdown Output with function UUID]
    
    style A fill:#e1f5fe
    style G fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#fff3e0
```

1. **Input**: Markdown with `<% function UUID %>` placeholders
2. **Processing**: Convert to HTML with `<span data-function-id="UUID">` tags
3. **Editor**: TipTap renders interactive badges
4. **Output**: Serialize back to markdown with function placeholders

## Data Models

Provided in project:

```typescript
interface FunctionSpec {
  id: string;                    // UUID
  description: string;           // Human-readable description
  function_internal_id: string;  // Internal identifier
}
```

## Sample Content

```markdown
# Simple Color Preference Script

## You are assisting a client.

1. Ask: **What is your favorite color?**
2. As soon as the user responds, <% function xyz98765-wxyz-4321-lmno-pqrstuvwxyza %>
3. If the response is **red**, <% function abc12345-def6-7890-ghij-klmnopqrstuv %>
```

## Development

```bash
npm install
npm run dev
# Open http://localhost:5175
```

## Development Workflow

This project was developed using **Cursor IDE** with a custom ruleset that guided the development process:

### Cursor Integration
- **AI-assisted development** with iterative feedback loops
- **Context-aware coding** with comprehensive project understanding
- **Minimal change philosophy** - smallest possible changes to achieve goals
- **Multi-file change protocol** - always ask permission before touching multiple files
- **Testing and validation** - run tests after changes, fix linter errors

### Development Ruleset
- **Information gathering first** - review workspace, git history, and current state
- **Iterative approach** - break tasks into manageable steps
- **Clear directives** - provide specific instructions for changes
- **Confirmation loops** - user confirms understanding before proceeding
- **Session management** - remember context and build incrementally

This workflow enabled rapid development while maintaining code quality and project structure.

## Current Status

**✅ 100% Core Features Complete**
- Visual markdown editor with real-time preview
- Function badge system with full CRUD operations
- Proper markdown serialization
- Error handling and accessibility
- Stretch features not completed because of time constraints. Also see below re pro features. We should evaluate if bespoke components just become tech debt, and if we invest in the pro plan.

## Concerns

- Two verbose libraries showdown + turndown, one for converting HTML to markdown, and another to reverse the process. This is not ideal, and we should evaluate where the "right" place is to handle serialization and deserialization. Perhaps not in our clients' browsers. 

## TipTap Pro Evaluation

Researched TipTap Pro features that could improve this implementation:

- **Markdown Import/Export**: Server-side conversion with better error handling
- **Slash Commands**: Pre-built components with accessibility features
- **Static Renderer**: Server-side content processing

**Recommendation**: For production use, evaluate TipTap Pro plan for reduced development time and better maintained components.

### Research Links
- [TipTap Conversion API](https://tiptap.dev/docs/conversion/import-export/markdown/editor-extensions)
- [Slash Command Components](https://tiptap.dev/docs/ui-components/components/slash-command-trigger-button)
- [TipTap Pro Pricing](https://tiptap.dev/pricing) 