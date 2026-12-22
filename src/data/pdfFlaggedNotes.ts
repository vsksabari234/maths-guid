import { Medium } from '../types/quiz';

export interface PdfFlaggedItem {
  pdfRef: string;
  reason: string;
}

export const PDF_FLAGGED_NOTES: Record<number, PdfFlaggedItem[]> = {
  3: [
    {
      pdfRef: 'Bookback Q2',
      reason: 'First equation is printed as x + y - 3x = -6 (print typo for -3z), and options (1) and (4) are identical; answer follows PDF key (1).',
    },
    {
      pdfRef: 'Bookback Q19',
      reason: 'PDF answer key prints (2), whereas mathematically (3) (ii) and (iv) only is correct.',
    },
  ],
  5: [
    {
      pdfRef: 'Bookback Q14',
      reason: 'PDF answer key prints (1), whereas mathematically (2) "The slopes of two pair of opposite sides" is correct.',
    },
  ],
  6: [
    {
      pdfRef: 'Bookback Q6',
      reason: 'Printed expression "2 tan²θ + sinθ - 1" omits the square on sinθ needed for the key value 3/2 (2).',
    },
  ],
  7: [
    {
      pdfRef: 'Bookback Q6',
      reason: 'With R + r = 14, width = 4, h = 20, exact volume is 1120π cm³, while PDF prints 11200π cm³ in option (2) and key (2).',
    },
  ],
  8: [
    {
      pdfRef: 'Bookback Q4',
      reason: 'Wording says "sum of squares of all deviations" while the key 160900 (2) corresponds to sum of squares of observations.',
    },
  ],
};

export const TAMIL_PDF_FLAGGED_NOTES: Record<number, PdfFlaggedItem[]> = {
  1: [
    {
      pdfRef: 'தமிழ் வழி Q13',
      reason: 'Shuffled PDF விடைப்பட்டியலில் 1 ((2, -2)) என அச்சிடப்பட்டுள்ளது; ஆனால் கணிதப்படி (4) (3, -2) சரியான விடை.',
    },
  ],
  2: [
    {
      pdfRef: 'தமிழ் வழி Q10',
      reason: 'விருப்பம் (3)-ல் 0 என்பதற்குப் பதிலாக அச்சுப்பிழையாக 70 என உள்ளது; விடைப்பட்டியல் (3)-ஐப் பின்பற்றுகிறது.',
    },
  ],
  3: [
    {
      pdfRef: 'தமிழ் வழி Q8',
      reason: 'முதல் சமன்பாடு "+y - 3x = -6" என அச்சுப்பிழையாக உள்ளது (உண்மையில் x + y - 3z = -6); விடைப்பட்டியல் (2) x = 1, y = 2, z = 3 சரியானது.',
    },
  ],
  4: [
    {
      pdfRef: 'தமிழ் வழி Q13',
      reason: 'Shuffled PDF விடைப்பட்டியலில் 1 (BD·CD = BC²) என உள்ளது; ஆனால் கணிதப்படி (3) BD·CD = AD² சரியான விடை.',
    },
  ],
  5: [
    {
      pdfRef: 'தமிழ் வழி Q11',
      reason: 'Shuffled PDF விடைப்பட்டியலில் 4 என உள்ளது; ஆனால் கணிதப்படி (3) "இரு ஜோடி எதிர் பக்கங்களின் சாய்வுகள்" சரியான விடை.',
    },
  ],
  6: [
    {
      pdfRef: 'தமிழ் வழி Q4',
      reason: 'அச்சிடப்பட்ட சமன்பாட்டில் sin²θ என்பதற்குப் பதிலாக sinθ என உள்ளது; விடைப்பட்டியல் 3/2 (1)-ஐப் பின்பற்றுகிறது.',
    },
  ],
  7: [
    {
      pdfRef: 'தமிழ் வழி Q7',
      reason: 'R + r = 14, தடிமன் = 4, h = 20 எனில் சரியான கன அளவு 1120π; PDF-ல் 11200π க.செ.மீ (4) என அச்சிடப்பட்டுள்ளது.',
    },
  ],
  8: [
    {
      pdfRef: 'தமிழ் வழி Q12',
      reason: '"விலக்கங்களின் வர்க்கக் கூடுதல்" என அச்சிடப்பட்டிருந்தாலும் விடை 160900 (3) என்பது உறுப்புகளின் வர்க்கக் கூடுதலைக் குறிக்கிறது.',
    },
  ],
};

export function getPdfFlaggedNotes(unitId: number, medium: Medium = 'en'): PdfFlaggedItem[] {
  if (medium === 'ta') {
    return TAMIL_PDF_FLAGGED_NOTES[unitId] ?? [];
  }
  return PDF_FLAGGED_NOTES[unitId] ?? [];
}
