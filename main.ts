// monday28 (revisi) — alasan terlambat paling kocak versi Senin
// Alibinya dibangun sebagai daftar ulah Senin, lalu dirangkai jadi satu kalimat.
import { mkdirSync as buatFolder, writeFileSync as tulisBerkas } from "node:fs";
import { join as gabungJalur } from "node:path";

const MAKSIMAL_KARAKTER = 160;

const ulahSenin = {
  pembuka: "Monday ate my alarm,",
  tengah: "hid my keys in yesterday's jeans,",
  puncak: "and promoted my snooze button to manager",
  pembelaan: "— I was just following orders.",
} as const;

function susunAlibi(ulah: typeof ulahSenin): string {
  return [ulah.pembuka, ulah.tengah, ulah.puncak, ulah.pembelaan].join(" ");
}

const alibiFinal = susunAlibi(ulahSenin);

const pelanggaran: string[] = [];
if (alibiFinal.trim() !== alibiFinal) pelanggaran.push("spasi di tepi");
if (/[\r\n]/.test(alibiFinal)) pelanggaran.push("mengandung line break");
if (alibiFinal.length === 0) pelanggaran.push("kosong");
if (alibiFinal.length > MAKSIMAL_KARAKTER) {
  pelanggaran.push(`${alibiFinal.length} karakter melewati batas ${MAKSIMAL_KARAKTER}`);
}
if (pelanggaran.length > 0) throw new Error(`alibi tidak valid: ${pelanggaran.join(", ")}`);

const direktoriKeluaran = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
buatFolder(direktoriKeluaran, { recursive: true });
tulisBerkas(gabungJalur(direktoriKeluaran, "entry.txt"), alibiFinal, "utf8");
console.log(`alibi ${alibiFinal.length}/${MAKSIMAL_KARAKTER}: ${alibiFinal}`);
