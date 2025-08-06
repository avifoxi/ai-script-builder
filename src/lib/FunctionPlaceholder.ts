import { Node, InputRule, PasteRule } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import { FunctionBadge } from '@/components/FunctionBadge'

export const FunctionPlaceholder = Node.create({
  name: 'functionPlaceholder',
  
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
    return () => {
      // The actual processing will be done in the Editor component
      // but this ensures the extension is ready
    }
  },
  
  addInputRules() {
    console.log('FunctionPlaceholder: Setting up input rules');
    return [
      new InputRule({
        find: /<% function\s+(.+?)\s*%>/g,
        handler: ({ range, match, chain }) => {
          const id = match[1].trim();
          console.log('Function placeholder detected (input):', id);
          
          chain()
            .deleteRange(range)
            .insertContent({
              type: 'functionPlaceholder',
              attrs: { id }
            });
        },
      }),
    ]
  },
  
  addPasteRules() {
    console.log('FunctionPlaceholder: Setting up paste rules');
    return [
      new PasteRule({
        find: /<% function\s+(.+?)\s*%>/g,
        handler: ({ range, match, chain }) => {
          const id = match[1].trim();
          console.log('Function placeholder detected (paste):', id);
          
          chain()
            .deleteRange(range)
            .insertContent({
              type: 'functionPlaceholder',
              attrs: { id }
            });
        },
      }),
    ]
  },
}) 