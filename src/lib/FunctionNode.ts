import { Node, InputRule, PasteRule } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import { FunctionBadge } from '@/components/FunctionBadge'

export const FunctionNode = Node.create({
  name: 'functionNode',
  
  group: 'inline',
  inline: true,
  
  addAttributes() {
    return {
      id: {
        default: null,
      },
    }
  },
  
  parseHTML() {
    return [
      {
        tag: 'span[data-function-id]',
        getAttrs: (node) => {
          const element = node as HTMLElement;
          const functionId = element.getAttribute('data-function-id');
          return { id: functionId };
        },
      },
    ]
  },
  
  renderHTML({ HTMLAttributes }) {
    return ['span', { 'data-function-id': HTMLAttributes.id }, 'Function Badge']
  },
  
  addNodeView() {
    return ReactNodeViewRenderer(FunctionBadge)
  },

  // Transform content during editor initialization
  onCreate() {
    // This will be called when the extension is created
    // We can use this to process initial content
    // console.log('FunctionNode: onCreate');
    return () => {
      // The actual processing will be done in the Editor component
      // but this ensures the extension is ready
      console.log('FunctionNode: onCreate');
    }
  },
  
  addInputRules() {
    console.log('FunctionNode: Setting up input rules');
    return [
      new InputRule({
        find: /<% function\s+(.+?)\s*%>/g,
        handler: ({ range, match, chain }) => {
          const id = match[1].trim();
          console.log('Function node detected (input):', id);
          
          chain()
            .deleteRange(range)
            .insertContent({
              type: 'functionNode',
              attrs: { id }
            });
        },
      }),
    ]
  },
  
  addPasteRules() {
    console.log('FunctionNode: Setting up paste rules');
    return [
      new PasteRule({
        find: /<% function\s+(.+?)\s*%>/g,
        handler: ({ range, match, chain }) => {
          const id = match[1].trim();
          console.log('Function node detected (paste):', id);
          
          chain()
            .deleteRange(range)
            .insertContent({
              type: 'functionNode',
              attrs: { id }
            });
        },
      }),
    ]
  },
}) 