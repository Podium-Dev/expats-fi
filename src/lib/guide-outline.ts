type Node = { type?: string; tag?: string; text?: string; children?: Node[] }
function textOf(node: Node): string {
  if (node.type === 'linebreak') return ' '
  return node.text ?? node.children?.map(textOf).join('') ?? ''
}

// Derive both sides of each anchor from the same heading. Keep IDs stable
// when unrelated sections are inserted and preserve repeated heading text.
export function guideOutline(nodes: Node[], jobSearch = false) {
  const anchors = new Map<object, string>()
  const used = new Set<string>()
  const sections: Array<{ id: string; label: string }> = []
  for (const node of nodes) {
    if (node.type !== 'heading' || node.tag !== 'h2') continue
    const label = textOf(node).trim().replace(/\s+/gu, ' ')
    if (!label) continue
    const words = label
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-|-$/g, '')
      .split('-')
      .slice(0, 12)
      .join('-')
    const base = jobSearch && !sections.length ? 'job-search-english' : 'topic-' + (words || 'section')
    let id = base
    let index = 1
    while (used.has(id)) id = base + '-' + ++index
    used.add(id)
    anchors.set(node, id)
    sections.push({ id, label })
  }
  return { anchors, sections }
}
