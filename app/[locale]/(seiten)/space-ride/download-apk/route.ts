import { SPACE_RIDE_APK_BASE64 } from './apk-data'

export const dynamic = 'force-static'

/** Download der Space-Ride-Android-Testversion (Launcher-APK 0.1.3). */
export function GET() {
  const apk = Buffer.from(SPACE_RIDE_APK_BASE64, 'base64')
  return new Response(apk, {
    headers: {
      'Content-Type': 'application/vnd.android.package-archive',
      'Content-Disposition': 'attachment; filename="Space-Ride-0.1.3.apk"',
      'Content-Length': String(apk.length),
    },
  })
}
