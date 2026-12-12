import { DM_HELP_TIPS } from '@/lib/components/help/dmTips'
import { HELP_TIPS, HELP_TOPIC_IDS } from '@/lib/help/topics'
import { HELP_TIP_ID_PATTERN } from '@/lib/preferences/schema'

describe('DM_HELP_TIPS', () => {
  const entries = Object.entries(DM_HELP_TIPS)

  it('T3: has 15 valid, unique bindings', () => {
    expect(entries).toHaveLength(15)
    const ids = new Set<string>()
    for (const [, tip] of entries) {
      expect(HELP_TOPIC_IDS).toContain(tip.topicId)
      const copy = HELP_TIPS[tip.topicId] as {
        summary: string
        anchors: Record<string, { tip: string }>
      }
      if (tip.anchor !== undefined) {
        expect(copy.anchors[tip.anchor].tip.length).toBeGreaterThan(0)
      } else {
        expect(copy.summary.length).toBeGreaterThan(0)
      }
      expect(tip.tipId).toMatch(HELP_TIP_ID_PATTERN)
      ids.add(tip.tipId as string)
    }
    expect(ids.size).toBe(15)
  })
})
