import { Card, CardContent } from "@/components/ui/card";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { useState, useEffect } from "react";
import { MenuBar } from "./MenuBar";
import { FunctionNode } from "@/components/tiptap-customization/FunctionNode";
import { PromptService } from "@/lib/PromptService";

export function Editor() {
  const [markdownOutput, setMarkdownOutput] = useState('');
  const [isProcessing, setIsProcessing] = useState(true);
  const [processingError, setProcessingError] = useState<string | null>(null);
  
  // Initialize PromptService
  const promptService = new PromptService();

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: "Start writing your script...",
      }),
      FunctionNode,
    ],
    onUpdate: async ({ editor }) => {
      // Get the HTML content from the editor
      const html = editor.getHTML();
      
      // Convert HTML to markdown using PromptService
      try {
        const markdown = await promptService.update(html);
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

    const initializeContent = async () => {
      try {
        setIsProcessing(true);
        setProcessingError(null);

        // Fetch HTML content from PromptService (no ID = sample script)
        const html = await promptService.fetch();

        // Set the content in the editor
        editor.commands.setContent(html);
        
      } catch (error) {
        console.error('Error processing initial markdown:', error);
        setProcessingError('Failed to process initial markdown content');
      } finally {
        setIsProcessing(false);
      }
    };

    initializeContent();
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
