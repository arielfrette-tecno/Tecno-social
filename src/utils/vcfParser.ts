import { Contact } from '../types';

function decodeQuotedPrintable(input: string): string {
  try {
    const cleaned = input.replace(/=\r?\n/g, '');
    const bytes: number[] = [];
    for (let i = 0; i < cleaned.length; i++) {
      if (cleaned[i] === '=' && /^[0-9A-Fa-f]{2}$/.test(cleaned.slice(i + 1, i + 3))) {
        bytes.push(parseInt(cleaned.slice(i + 1, i + 3), 16));
        i += 2;
      } else {
        bytes.push(cleaned.charCodeAt(i));
      }
    }
    return new TextDecoder('utf-8').decode(new Uint8Array(bytes));
  } catch {
    return input;
  }
}

export function parseVCardFile(content: string): Contact[] {
  // Unfold continuation lines per RFC 6350
  const unfolded = content.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '');
  const cards = unfolded.split(/BEGIN:VCARD/i).slice(1);
  const parsed: Contact[] = [];

  for (const card of cards) {
    const lines = card.split(/\r?\n/);
    let fullName = '';
    let fallbackName = '';
    let firstPhone = '';

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || /^END:VCARD/i.test(line)) continue;

      const colonIdx = line.indexOf(':');
      if (colonIdx === -1) continue;

      const keyPart = line.slice(0, colonIdx).toUpperCase();
      let valuePart = line.slice(colonIdx + 1).trim();

      if (keyPart.includes('ENCODING=QUOTED-PRINTABLE')) {
        valuePart = decodeQuotedPrintable(valuePart);
      }

      if (keyPart === 'FN' || keyPart.startsWith('FN;')) {
        if (valuePart) fullName = valuePart;
      } else if (keyPart === 'N' || keyPart.startsWith('N;')) {
        const parts = valuePart
          .split(';')
          .map((p) => p.trim())
          .filter(Boolean);
        if (parts.length > 0) {
          // N is typically Last;First;Middle
          const ordered =
            parts.length >= 2 ? `${parts[1]} ${parts[0]}` : parts[0];
          fallbackName = ordered;
        }
      } else if (keyPart === 'TEL' || keyPart.startsWith('TEL;')) {
        if (!firstPhone && valuePart) {
          firstPhone = valuePart.replace(/^tel:/i, '').trim();
        }
      }
    }

    const finalName = (fullName || fallbackName).trim();
    if (finalName && firstPhone) {
      parsed.push({
        id: `vcf-${Date.now()}-${parsed.length}`,
        name: finalName,
        relation: 'Contacto del celular',
        phone: firstPhone,
        isFavorite: false,
      });
    }
  }

  return parsed;
}
