import { defineComponent, type VNodeChild } from 'vue'

// Renders a translated sentence that contains inline tags, e.g. "Read the <link>docs</link>.":
// each <name>text</name> is handed to the slot of that name as { text }, so the markup
// (links, emphasis) stays in the template and the word order stays with the translation.
export default defineComponent({
  name: 'RichText',
  props: { text: { type: String, required: true } },
  setup(props, { slots }) {
    return () => {
      const out: VNodeChild[] = []
      const re = /<(\w+)>(.*?)<\/\1>/g
      let last = 0
      for (const m of props.text.matchAll(re)) {
        if (m.index > last) out.push(props.text.slice(last, m.index))
        out.push(slots[m[1]!]?.({ text: m[2] }) ?? m[2])
        last = m.index + m[0].length
      }
      if (last < props.text.length) out.push(props.text.slice(last))
      return out
    }
  },
})
