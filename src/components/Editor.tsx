import { Card, CardContent } from "@/components/ui/card";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { useState } from "react";
import TurndownService from "turndown";
import showdown from "showdown";
import { MenuBar } from "./MenuBar";
import { FunctionPlaceholder } from "@/lib/FunctionPlaceholder";

const SAMPLE_SCRIPT = `# Simple Color Preference Script

## You are assisting a client.

1. Ask: **What is your favorite color?**
2. As soon as the user responds, <% function xyz98765-wxyz-4321-lmno-pqrstuvwxyza %>
3. If the response is **red**, <% function abc12345-def6-7890-ghij-klmnopqrstuv %>
`;

export function Editor() {
  const [markdownOutput, setMarkdownOutput] = useState(SAMPLE_SCRIPT);
  
  // Initialize Turndown service with hash-style headings
  const turndownService = new TurndownService({
    headingStyle: 'atx' // Use # style headings instead of underline style
  });

  // Add custom rule for function placeholders
  turndownService.addRule('functionPlaceholder', {
    filter: (node) => {
      return node.nodeType === 1 && 
             node.tagName === 'SPAN' && 
             (node as HTMLElement).hasAttribute('data-function-id');
    },
    replacement: (_, node) => {
      const functionId = (node as HTMLElement).getAttribute('data-function-id');
      return `<% function ${functionId} %>`;
    }
  });

  // Initialize Showdown for markdown-to-HTML conversion
  const showdownConverter = new showdown.Converter();

  // Transform markdown content to process function placeholders before HTML conversion
  const transformMarkdownContent = (markdown: string): string => {
    const functionPlaceholderRegex = /<% function\s+(.+?)\s*%>/g;
    return markdown.replace(functionPlaceholderRegex, (match, id) => {
      // Replace with a special HTML structure that TipTap can parse
      return `<span data-function-id="${id.trim()}">Function Badge</span>`;
    });
  };

  // Convert transformed markdown to HTML for initial content
  const transformedMarkdown = transformMarkdownContent(SAMPLE_SCRIPT);
  const initialHtml = showdownConverter.makeHtml(transformedMarkdown);
  console.log('Initial HTML content:', initialHtml);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: "Start writing your script...",
      }),
      FunctionPlaceholder,
    ],
    content: initialHtml,
    onUpdate: ({ editor }) => {
      // Get the HTML content from the editor
      const html = editor.getHTML();
      
      // Convert HTML to markdown using Turndown
      try {
        const markdown = turndownService.turndown(html);
        setMarkdownOutput(markdown);
      } catch (error) {
        console.error('Error converting HTML to markdown:', error);
        setMarkdownOutput(html); // Fallback to HTML if conversion fails
      }
    },
  });

  return (
    <div className="space-y-4">
      <Card className="rounded-lg shadow-lg">
        <MenuBar editor={editor} />
        <CardContent className="p-6">
          <EditorContent editor={editor} />
        </CardContent>
      </Card>
      
      {/* Work-in-progress markdown output */}
      <Card className="rounded-lg shadow-lg border-dashed border-2 border-gray-300">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-3 text-gray-700">Work-in-Progress Markdown Output</h3>
          <textarea
            value={markdownOutput}
            readOnly
            className="w-full h-48 p-3 border border-gray-300 rounded-md bg-gray-50 font-mono text-sm resize-none"
            placeholder="Markdown output will appear here as you edit..."
          />
        </CardContent>
      </Card>
    </div>
  );
}
