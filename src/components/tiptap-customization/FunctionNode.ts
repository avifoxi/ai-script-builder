import { Node, InputRule, PasteRule } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import { FunctionBadge } from './FunctionBadge'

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
    // Node created
  },
  
  addInputRules() {
    return [
      new InputRule({
        find: /<% function\s+(.+?)\s*%>/g,
        handler: ({ range, match, chain }) => {
          const id = match[1].trim();
          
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
    return [
      new PasteRule({
        find: /<% function\s+(.+?)\s*%>/g,
        handler: ({ range, match, chain }) => {
          const id = match[1].trim();
          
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