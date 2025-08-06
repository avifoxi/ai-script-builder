import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as Tooltip from '@radix-ui/react-tooltip';
import type { ReactNodeViewProps } from '@tiptap/react';
import { NodeViewWrapper } from '@tiptap/react';
import { functionSpecs } from '@/data';

export function FunctionBadge({ node, updateAttributes }: ReactNodeViewProps) {
  const id = node.attrs.id;
  const currentFunction = functionSpecs.find(spec => spec.id === id);
  
  const handleFunctionSelect = (newId: string) => {
    // Update the node attributes when function changes
    updateAttributes({ id: newId });
  };

  return (
    <NodeViewWrapper>
      <Tooltip.Provider>
        <Tooltip.Root>
          <Tooltip.Trigger asChild>
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <span className="inline-flex items-center px-2 py-1 rounded-md bg-blue-100 text-blue-800 text-sm font-medium cursor-pointer hover:bg-blue-200 transition-colors">
                  {currentFunction?.function_internal_id.replace('Functions.', '') || 'Function Badge'}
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
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content
              className="px-2 py-1 text-sm bg-gray-900 text-white rounded shadow-lg z-50"
              sideOffset={5}
            >
              {currentFunction?.description || 'Function Badge'}
              <Tooltip.Arrow className="fill-gray-900" />
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </Tooltip.Provider>
    </NodeViewWrapper>
  );
} 