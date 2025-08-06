import { Mark, InputRule, PasteRule } from '@tiptap/core'

export const FunctionPlaceholder = Mark.create({
  name: 'functionPlaceholder',
  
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
  
  addInputRules() {
    return [
      new InputRule({
        find: /<% function\s+(.+?)\s*%>/g,
        handler: ({ range, match, chain }) => {
          const id = match[1].trim();
          console.log('Function placeholder detected (input):', id);
          
          chain()
            .deleteRange(range)
            .setMark('functionPlaceholder', { id })
            .insertContent('Function Badge')
            .unsetMark('functionPlaceholder');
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
          console.log('Function placeholder detected (paste):', id);
          
          chain()
            .deleteRange(range)
            .setMark('functionPlaceholder', { id })
            .insertContent('Function Badge')
            .unsetMark('functionPlaceholder');
        },
      }),
    ]
  },
}) 