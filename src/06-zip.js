// ───────────────────────────── reading zip files (a .docx is a zip) ─────────────────────────────

addStrings({
  en: {
    "zip.notDocx": "the file is not a valid Word document (.docx)",
    "zip.damaged": "damaged zip file",
    "zip.unsupported": "unsupported zip compression ({method})",
  },
  it: {
    "zip.notDocx": "il file non è un documento Word (.docx) valido",
    "zip.damaged": "file zip danneggiato",
    "zip.unsupported": "compressione zip non supportata ({method})",
  },
  es: {
    "zip.notDocx": "el archivo no es un documento de Word (.docx) válido",
    "zip.damaged": "archivo zip dañado",
    "zip.unsupported": "compresión zip no admitida ({method})",
  },
  fr: {
    "zip.notDocx": "le fichier n'est pas un document Word (.docx) valide",
    "zip.damaged": "fichier zip endommagé",
    "zip.unsupported": "compression zip non prise en charge ({method})",
  },
  de: {
    "zip.notDocx": "die Datei ist kein gültiges Word-Dokument (.docx)",
    "zip.damaged": "beschädigte ZIP-Datei",
    "zip.unsupported": "nicht unterstützte ZIP-Komprimierung ({method})",
  },
});

async function inflateRaw(u8) {
  const ds = new DecompressionStream("deflate-raw");
  const stream = new Blob([u8]).stream().pipeThrough(ds);
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

class ZipReader {
  constructor(buf) {
    this.u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    this.dv = new DataView(this.u8.buffer, this.u8.byteOffset, this.u8.byteLength);
    this.entries = new Map();
    this.parse();
  }

  parse() {
    const u8 = this.u8, dv = this.dv;
    let eocd = -1;
    for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error(t("zip.notDocx"));
    const count = dv.getUint16(eocd + 10, true);
    let p = dv.getUint32(eocd + 16, true);
    const utf8 = new TextDecoder("utf-8");
    for (let n = 0; n < count && p + 46 <= u8.length; n++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true);
      const csize = dv.getUint32(p + 20, true);
      const usize = dv.getUint32(p + 24, true);
      const nlen = dv.getUint16(p + 28, true);
      const elen = dv.getUint16(p + 30, true);
      const clen = dv.getUint16(p + 32, true);
      const lho = dv.getUint32(p + 42, true);
      const name = utf8.decode(u8.subarray(p + 46, p + 46 + nlen));
      this.entries.set(name, { method, csize, usize, lho });
      p += 46 + nlen + elen + clen;
    }
  }

  has(name) { return this.entries.has(name); }
  names() { return Array.from(this.entries.keys()); }

  async bytes(name) {
    const e = this.entries.get(name);
    if (!e) return null;
    const dv = this.dv;
    if (dv.getUint32(e.lho, true) !== 0x04034b50) throw new Error(t("zip.damaged"));
    const nlen = dv.getUint16(e.lho + 26, true), elen = dv.getUint16(e.lho + 28, true);
    const start = e.lho + 30 + nlen + elen;
    const data = this.u8.subarray(start, start + e.csize);
    if (e.method === 0) return data;
    if (e.method === 8) return await inflateRaw(data);
    throw new Error(t("zip.unsupported", { method: e.method }));
  }

  async text(name) {
    const b = await this.bytes(name);
    return b ? new TextDecoder("utf-8").decode(b) : null;
  }
}

function base64FromUtf8(s) {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
function utf8FromBase64(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder("utf-8").decode(bytes);
}
