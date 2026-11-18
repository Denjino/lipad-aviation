// Fetches the photography set at build time and writes optimised WebP into public/images/n/.
// If a download fails (offline build, expired link) the named local fallback is used instead,
// so every path the pages reference always exists. Drop a finished file into public/images/n/
// and commit it to make that image permanent; committed files are never re-fetched.
import { mkdir, access, copyFile } from 'node:fs/promises';
import sharp from 'sharp';

const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_31NdLbImEBgVxAYUI0TPFxcYFE8/';
const set = {
  sky: ['hf_20261118_000109_16f12ecc-88c5-47aa-a534-2d90922922cd', 'window'],
  apron: ['hf_20261117_222601_aa92c2a1-7c2f-40ea-8053-d02cf7ec9d57', 'hero'],
  arrival: ['hf_20261118_000111_8c4fb7e3-5bf7-484f-92c1-83e2a9e097d3', 'family'],
  door: ['hf_20261118_115700_a826ac3e-ceec-4c62-8335-97d52c8de546', 'chauffeur'],
  terminal: ['hf_20261118_115700_70ef3862-ddf3-4356-b6c2-6483fd5922b1', 'hangar'],
  cabin: ['hf_20261118_115728_b8f52569-af31-4d71-a6e6-7c88bcf8a5ab', 'tea'],
  lunch: ['hf_20261118_115729_df68f107-120a-43b9-850f-1bd364265831', 'terrace'],
  heli: ['hf_20261118_115727_23f8627d-af7f-4c36-b278-1f4fec5288d0', 'chalet'],
  cars: ['hf_20261118_115659_c4c314c8-50a8-4fd6-aa82-a7e2634a50aa', 'chauffeur'],
  hotel: ['hf_20261118_115700_0870efe6-2bbc-4445-9603-957b21658107', 'resort'],
  villa: ['hf_20261118_115700_6fa0cfb6-bb24-4555-b1f9-a37cda1d2ca4', 'terrace'],
  launch: ['hf_20261118_115700_326963a1-26af-4d33-94ab-f10239b411c1', 'harbour'],
  harbour: ['hf_20261118_115729_2c6e7a72-e10d-464b-9bce-738c40a0a9f2', 'harbour'],
  hangar: ['hf_20261118_115659_80fc8f79-208e-4b48-84c9-9b67ebea3d83', 'hangar'],
  work: ['hf_20261118_115659_b608deb5-a906-428d-9552-f6980d1250e5', 'tea'],
  family: ['hf_20261118_115742_5ea4cebb-a672-4801-ba82-77fb2932a39f', 'family'],
  fbo: ['hf_20261118_115743_469cd01e-1b06-418f-885d-7e97ea97b32e', 'hangar'],
  taxi: ['hf_20261118_115741_bfb1eaae-90bf-4b21-8128-ce8e77eeb8cf', 'hero'],
  desk: ['hf_20261118_115742_755105b2-479e-4549-b7a8-58b52ce235d8', 'tea'],
  london: ['hf_20261118_115742_93d416ce-788e-4a57-a0c7-22deede9aef2', 'window'],
};
const out = 'public/images/n';
await mkdir(out, { recursive: true });
const has = (p) => access(p).then(() => true, () => false);
let got = 0, fell = 0;
await Promise.all(Object.entries(set).map(async ([name, [id, fb]]) => {
  const big = `${out}/${name}.webp`, small = `${out}/${name}-900.webp`;
  if (await has(big) && await has(small)) return;
  try {
    const res = await fetch(`${CDN}${id}.png`, { signal: AbortSignal.timeout(25000) });
    if (!res.ok) throw new Error(String(res.status));
    const buf = Buffer.from(await res.arrayBuffer());
    await sharp(buf).resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 80 }).toFile(big);
    await sharp(buf).resize({ width: 900 }).webp({ quality: 78 }).toFile(small);
    got++;
  } catch (e) {
    await copyFile(`public/images/${fb}.webp`, big);
    await copyFile(`public/images/${fb}-900.webp`, small);
    fell++;
  }
}));
console.log(`images: ${got} fetched, ${fell} fell back to local`);
