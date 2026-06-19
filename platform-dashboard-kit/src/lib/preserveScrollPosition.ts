function findScrollableParent(element: HTMLElement | null): HTMLElement | null {
  let current = element?.parentElement ?? null

  while (current) {
    const style = window.getComputedStyle(current)
    const overflowY = style.overflowY
    const isScrollable =
      (overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay") &&
      current.scrollHeight > current.clientHeight

    if (isScrollable) return current
    current = current.parentElement
  }

  return null
}

interface ScrollSnapshot {
  element: Element | null
  top: number
}

function snapshotScrollPositions(anchor?: HTMLElement | null): ScrollSnapshot[] {
  const scrollingElement = document.scrollingElement
  const main = document.querySelector("main")
  const scrollParent = anchor ? findScrollableParent(anchor) : null

  const snapshots: ScrollSnapshot[] = []

  if (scrollingElement) {
    snapshots.push({ element: scrollingElement, top: scrollingElement.scrollTop })
  }

  if (main instanceof HTMLElement) {
    snapshots.push({ element: main, top: main.scrollTop })
  }

  if (scrollParent) {
    snapshots.push({ element: scrollParent, top: scrollParent.scrollTop })
  }

  return snapshots
}

function restoreScrollPositions(snapshots: ScrollSnapshot[]) {
  for (const snapshot of snapshots) {
    if (snapshot.element) {
      snapshot.element.scrollTop = snapshot.top
    }
  }
}

export function preserveScrollPosition(action: () => void, anchor?: HTMLElement | null) {
  const snapshots = snapshotScrollPositions(anchor)

  action()

  const restore = () => restoreScrollPositions(snapshots)

  requestAnimationFrame(restore)
  requestAnimationFrame(() => requestAnimationFrame(restore))
  window.setTimeout(restore, 0)
  window.setTimeout(restore, 120)
}
