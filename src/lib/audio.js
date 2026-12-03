// Builds the recitation audio URL for a single ayah.
// everyayah.com stores files as <reciter>/SSSAAA.mp3 (sura+ayah, zero-padded to 3).
const pad3 = (n) => String(n).padStart(3, '0')

export function ayahAudioUrl(reciterId, sura, ayah) {
  return `https://everyayah.com/data/${reciterId}/${pad3(sura)}${pad3(ayah)}.mp3`
}
