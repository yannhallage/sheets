import { useEffect, useRef } from 'react'
import { createUniver, LocaleType, mergeLocales } from '@univerjs/presets'
import { UniverSheetsCorePreset } from '@univerjs/presets/preset-sheets-core'
import UniverPresetSheetsCoreFrFR from '@univerjs/preset-sheets-core/locales/fr-FR'
import { greenTheme } from '@univerjs/themes'
import '@univerjs/preset-sheets-core/lib/index.css'
import workerURL from '@univerjs/preset-sheets-core/lib/es/worker.js?url'

export function UniverSheetApp() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const { univerAPI } = createUniver({
      theme: greenTheme,
      locale: LocaleType.FR_FR,
      locales: {
        [LocaleType.FR_FR]: mergeLocales(UniverPresetSheetsCoreFrFR),
      },
      presets: [
        UniverSheetsCorePreset({
          container: el,
          workerURL,
          ribbonType: 'classic',
          header: false,
          toolbar: true,
          formulaBar: true,
          footer: {
            sheetBar: true,
            statisticBar: false,
            zoomSlider: false,
            menus: true,
          },
        }),
      ],
    })

    univerAPI.createWorkbook({
      name: 'Feuille de calcul sans titre',
    })

    return () => {
      univerAPI.dispose()
    }
  }, [])

  return (
    <div className="proton-univer-host">
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100%',
          minHeight: 0,
        }}
      />
    </div>
  )
}
