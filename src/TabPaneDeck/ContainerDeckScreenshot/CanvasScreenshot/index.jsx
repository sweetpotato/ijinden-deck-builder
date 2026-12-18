// SPDX-License-Identifier: MIT

import { useRef } from 'react'

import CanvasScreenshot from './CanvasScreenshot'

function useCanvasScreenshot() {
  const ref = useRef(null)
  const render = (deckTitle, deckMain, deckSide, spec) => {
    return (
      <CanvasScreenshot
        refCanvas={ref}
        deckTitle={deckTitle}
        deckMain={deckMain}
        deckSide={deckSide}
        spec={spec}
      />
    )
  }
  return [ref, render]
}

export default useCanvasScreenshot
