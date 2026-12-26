'use client'

import { CaptureTip } from './CaptureTip'
import { ChangelogAnnouncement } from './ChangelogAnnouncement'
import { FeedbackFab } from './FeedbackFab'

/** The corner cards and button of the signed-in app. AppShell loads them on app pages only. */
export function AppOverlays() {
  return (
    <>
      <ChangelogAnnouncement />
      <CaptureTip />
      <FeedbackFab />
    </>
  )
}
