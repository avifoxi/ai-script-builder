import TurndownService from "turndown";
import showdown from "showdown";

export class PromptService {
  private turndownService: TurndownService;
  private showdownConverter: showdown.Converter;

  // Sample script content
  static readonly SAMPLE_SCRIPT = `# Simple Color Preference Script

## You are assisting a client.

1. Ask: **What is your favorite color?**
2. As soon as the user responds, <% function xyz98765-wxyz-4321-lmno-pqrstuvwxyza %>
3. If the response is **red**, <% function abc12345-def6-7890-ghij-klmnopqrstuv %>
`;

  constructor() {
    // Initialize Turndown service with hash-style headings
    this.turndownService = new TurndownService({
      headingStyle: 'atx' // Use # style headings instead of underline style
    });

    // Add custom rule for function placeholders
    this.turndownService.addRule('functionPlaceholder', {
      filter: (node) => {
        const isSpan = node.nodeType === 1 && node.tagName === 'SPAN';
        const hasFunctionId = (node as HTMLElement).hasAttribute('data-function-id');
        return isSpan && hasFunctionId;
      },
      replacement: (_, node) => {
        const functionId = (node as HTMLElement).getAttribute('data-function-id');
        return `<% function ${functionId} %>`;
      }
    });

    // Initialize Showdown for markdown-to-HTML conversion
    this.showdownConverter = new showdown.Converter();
  }

  // Transform markdown content to process function placeholders before HTML conversion
  private transformMarkdownContent(markdown: string): string {
    const functionPlaceholderRegex = /<% function\s+(.+?)\s*%>/g;
    return markdown.replace(functionPlaceholderRegex, (match, id) => {
      // Replace with a special HTML structure that TipTap can parse
      return `<span data-function-id="${id.trim()}">Function Badge</span>`;
    });
  }

  // Fetch initial content - convert markdown to HTML for editor
  async fetch(id?: string): Promise<string> {
    try {
      let markdown: string;
      
      if (id) {
        console.log('TODO: fetch from service by ID');
        // For now, return sample script even with ID
        markdown = PromptService.SAMPLE_SCRIPT;
      } else {
        markdown = PromptService.SAMPLE_SCRIPT;
      }

      const transformedMarkdown = this.transformMarkdownContent(markdown);
      const html = this.showdownConverter.makeHtml(transformedMarkdown);
      return html;
    } catch (error) {
      console.error('Error in PromptService.fetch:', error);
      throw new Error('Failed to process markdown content');
    }
  }

  // Update content - convert HTML back to markdown
  async update(html: string): Promise<string> {
    try {
      const markdown = this.turndownService.turndown(html);
      return markdown;
    } catch (error) {
      console.error('Error in PromptService.update:', error);
      throw new Error('Failed to convert HTML to markdown');
    }
  }
} 