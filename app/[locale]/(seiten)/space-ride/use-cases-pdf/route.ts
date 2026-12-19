import { USE_CASES_PDF_BASE64 } from './pdf-data'

export const dynamic = 'force-static'

/** Download der Space-Ride-Use-Cases als PDF (alle 11 Sprachen, mit Inhaltsverzeichnis). */
export function GET() {
  const pdf = Buffer.from(USE_CASES_PDF_BASE64, 'base64')
  return new Response(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Space_Ride_Use_Cases_alle_Sprachen.pdf"',
      'Content-Length': String(pdf.length),
    },
  })
}
