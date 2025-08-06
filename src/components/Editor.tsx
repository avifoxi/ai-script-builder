import { Card, CardContent } from "@/components/ui/card";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { useState, useEffect } from "react";
import TurndownService from "turndown";
import showdown from "showdown";
import { MenuBar } from "./MenuBar";
import { FunctionNode } from "@/lib/FunctionNode";

const SAMPLE_SCRIPT = `# Simple Color Preference Script

## You are assisting a client.

1. Ask: **What is your favorite color?**
2. As soon as the user responds, <% function xyz98765-wxyz-4321-lmno-pqrstuvwxyza %>
3. If the response is **red**, <% function abc12345-def6-7890-ghij-klmnopqrstuv %>
`;

export function Editor() {
  const [markdownOutput, setMarkdownOutput] = useState(SAMPLE_SCRIPT);
  const [isProcessing, setIsProcessing] = useState(true);
  const [processingError, setProcessingError] = useState<string | null>(null);
  
  // Initialize Turndown service with hash-style headings
  const turndownService = new TurndownService({
    headingStyle: 'atx' // Use # style headings instead of underline style
  });

  // Add custom rule for function placeholders
  turndownService.addRule('functionPlaceholder', {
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
  const showdownConverter = new showdown.Converter();

  // Transform markdown content to process function placeholders before HTML conversion
  const transformMarkdownContent = (markdown: string): string => {
    const functionPlaceholderRegex = /<% function\s+(.+?)\s*%>/g;
    return markdown.replace(functionPlaceholderRegex, (match, id) => {
      // Replace with a special HTML structure that TipTap can parse
      return `<span data-function-id="${id.trim()}">Function Badge</span>`;
    });
  };

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: "Start writing your script...",
      }),
      FunctionNode,
    ],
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

  // Process initial markdown content after editor is ready
  useEffect(() => {
    if (!editor) return;

    try {
      setIsProcessing(true);
      setProcessingError(null);

      // Transform and convert the sample markdown
      const transformedMarkdown = transformMarkdownContent(SAMPLE_SCRIPT);
      const initialHtml = showdownConverter.makeHtml(transformedMarkdown);

      // Set the content in the editor
      editor.commands.setContent(initialHtml, {
        emitUpdate: false, // Don't trigger onUpdate during initialization
      });

      // Set initial markdown output
      setMarkdownOutput(SAMPLE_SCRIPT);
      
    } catch (error) {
      console.error('Error processing initial markdown:', error);
      setProcessingError('Failed to process initial markdown content');
    } finally {
      setIsProcessing(false);
    }
  }, [editor]);

  return (
    <div className="space-y-4">
      <Card className="rounded-lg shadow-lg">
        <MenuBar editor={editor} />
        <CardContent className="p-6">
          {isProcessing && (
            <div className="text-gray-500 text-sm mb-2">
              Processing markdown...
            </div>
          )}
          {processingError && (
            <div className="text-red-500 text-sm mb-2">
              Error: {processingError}
            </div>
          )}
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
