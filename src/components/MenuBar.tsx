import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Editor } from "@tiptap/react";
import { Bold, Italic, Underline, Heading1, Heading2, Heading3, ChevronDown, List, ListOrdered, Minus, Code } from "lucide-react";
import { useEffect, useState } from "react";
import { functionSpecs } from "@/data";

interface MenuBarProps {
  editor: Editor | null;
}

export function MenuBar({ editor }: MenuBarProps) {
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isBulletList, setIsBulletList] = useState(false);
  const [isOrderedList, setIsOrderedList] = useState(false);
  const [isCode, setIsCode] = useState(false);

  useEffect(() => {
    if (!editor) return;

    const updateButtonStates = () => {
      setIsBold(editor.isActive('bold'));
      setIsItalic(editor.isActive('italic'));
      setIsUnderline(editor.isActive('underline'));
      setIsBulletList(editor.isActive('bulletList'));
      setIsOrderedList(editor.isActive('orderedList'));
      setIsCode(editor.isActive('code'));
    };

    // Update on editor changes
    editor.on('selectionUpdate', updateButtonStates);
    editor.on('transaction', updateButtonStates);

    // Initial state
    updateButtonStates();

    return () => {
      editor.off('selectionUpdate', updateButtonStates);
      editor.off('transaction', updateButtonStates);
    };
  }, [editor]);

  if (!editor) {
    return null;
  }

  return (
    <div className="border-b border-gray-200 bg-white px-4 py-2 flex items-center gap-2">
      {/* Headings Dropdown */}
      <DropdownMenu onOpenChange={(open) => {
        if (!open) {
          // When dropdown closes, refocus the editor at the current position
          const { from } = editor.state.selection;
          editor.commands.setTextSelection(from);
        }
      }}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="flex items-center gap-1">
            <Heading1 className="h-4 w-4" />
            <ChevronDown className="h-3 w-3" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem 
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          >
            <Heading1 className="h-4 w-4 mr-2" />
            Heading 1
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          >
            <Heading2 className="h-4 w-4 mr-2" />
            Heading 2
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          >
            <Heading3 className="h-4 w-4 mr-2" />
            Heading 3
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Text Formatting Buttons */}
      <div className="flex items-center gap-1">
        <Button
          variant={isBold ? 'default' : 'outline'}
          size="sm"
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editor.can().chain().focus().toggleBold().run()}
        >
          <Bold className="h-4 w-4" />
        </Button>
        
        <Button
          variant={isItalic ? 'default' : 'outline'}
          size="sm"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editor.can().chain().focus().toggleItalic().run()}
        >
          <Italic className="h-4 w-4" />
        </Button>
        
        <Button
          variant={isUnderline ? 'default' : 'outline'}
          size="sm"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          disabled={!editor.can().chain().focus().toggleUnderline().run()}
        >
          <Underline className="h-4 w-4" />
        </Button>
        
        <Button
          variant={isCode ? 'default' : 'outline'}
          size="sm"
          onClick={() => editor.chain().focus().toggleCode().run()}
          disabled={!editor.can().chain().focus().toggleCode().run()}
        >
          <Code className="h-4 w-4" />
        </Button>
      </div>

      {/* List Formatting Buttons */}
      <div className="flex items-center gap-1">
        <Button
          variant={isBulletList ? 'default' : 'outline'}
          size="sm"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          disabled={!editor.can().chain().focus().toggleBulletList().run()}
        >
          <List className="h-4 w-4" />
        </Button>
        
        <Button
          variant={isOrderedList ? 'default' : 'outline'}
          size="sm"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          disabled={!editor.can().chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="h-4 w-4" />
        </Button>
      </div>

      {/* Horizontal Rule Button */}
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="sm"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          disabled={!editor.can().chain().focus().setHorizontalRule().run()}
        >
          <Minus className="h-4 w-4" />
        </Button>
      </div>

      {/* Function Buttons */}
      <div className="flex items-center gap-1">
        {functionSpecs.map((spec) => (
          <Button
            key={spec.id}
            variant="outline"
            size="sm"
            onClick={() => {
              // Insert function placeholder as a mark
              editor.commands.setMark('functionPlaceholder', { id: spec.id });
              editor.commands.insertContent('Function Badge');
              editor.commands.unsetMark('functionPlaceholder');
            }}
          >
            {spec.function_internal_id.replace('Functions.', '')}
          </Button>
        ))}
      </div>
    </div>
  );
} 