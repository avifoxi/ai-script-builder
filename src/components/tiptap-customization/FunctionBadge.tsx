import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import type { ReactNodeViewProps } from '@tiptap/react';
import { NodeViewWrapper } from '@tiptap/react';
import { useRef, useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { FunctionService } from '@/lib/FunctionService';
import type { FunctionSpec } from '@/data';

export function FunctionBadge({ node, updateAttributes, deleteNode }: ReactNodeViewProps) {
  const id = node.attrs.id;
  const [currentFunction, setCurrentFunction] = useState<FunctionSpec | undefined>(undefined);
  const [functionSpecs, setFunctionSpecs] = useState<FunctionSpec[]>([]);
  const badgeRef = useRef<HTMLSpanElement>(null);
  
  // Load function specs on component mount
  useEffect(() => {
    const loadFunctionSpecs = async () => {
      try {
        const specs = await FunctionService.fetchAvailable();
        setFunctionSpecs(specs);
        const current = specs.find(spec => spec.id === id);
        setCurrentFunction(current);
      } catch {
        // Silently handle error - function specs will remain empty
      }
    };

    loadFunctionSpecs();
  }, [id]); // Dependency on 'id' to re-fetch if the badge's ID changes
  
  const handleFunctionSelect = (newId: string) => {
    // Update the node attributes when function changes
    updateAttributes({ id: newId });
  };

  const handleDelete = () => {
    // Delete the function badge node
    deleteNode();
  };

  return (
    <NodeViewWrapper>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <span 
            ref={badgeRef}
            className="inline-flex items-center px-2 py-1 rounded-md bg-blue-100 text-blue-800 text-sm font-medium cursor-pointer hover:bg-blue-200 transition-colors relative group"
            title={currentFunction?.description || 'Function Badge'}
          >
            {currentFunction?.function_internal_id.replace('Functions.', '') || 'Function Badge'}
            {/* CSS-based tooltip: Radix UI tooltip conflicts with dropdown structure in TipTap editor */}
            <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              {currentFunction?.description || 'Function Badge'}
              <span className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></span>
            </span>
          </span>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content className="min-w-[200px] bg-white rounded-md shadow-lg border border-gray-200 p-1 z-50">
            <DropdownMenu.Label className="px-2 py-1 text-xs font-medium text-gray-500">
              Select Function
            </DropdownMenu.Label>
            <DropdownMenu.Separator className="h-px bg-gray-200 my-1" />
            {functionSpecs.map(spec => (
              <DropdownMenu.Item
                key={spec.id}
                className="px-2 py-1 text-sm rounded cursor-pointer hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
                onClick={() => handleFunctionSelect(spec.id)}
              >
                <div className="flex flex-col">
                  <span className="font-medium">
                    {spec.function_internal_id.replace('Functions.', '')}
                  </span>
                  <span className="text-xs text-gray-500">
                    {spec.description}
                  </span>
                </div>
              </DropdownMenu.Item>
            ))}
            <DropdownMenu.Separator className="h-px bg-gray-200 my-1" />
            <DropdownMenu.Item
              className="px-2 py-1 text-sm rounded cursor-pointer hover:bg-red-50 focus:bg-red-50 focus:outline-none text-red-600"
              onClick={handleDelete}
            >
              <div className="flex items-center gap-2">
                <Trash2 className="h-4 w-4" />
                <span>Delete Function</span>
              </div>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </NodeViewWrapper>
  );
} 