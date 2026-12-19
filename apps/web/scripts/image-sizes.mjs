/**
 * 이미지 예시컷의 실제 크기를 읽어 lib/image-prompt-sizes.ts를 만든다.
 * `node scripts/image-sizes.mjs` (apps/web에서 실행)
 *
 * 왜 필요한가: <img>에 width/height가 없으면 브라우저가 로드 전 공간을 잡지 못해
 * 이미지가 뜰 때마다 아래 내용이 밀린다(CLS). 50장의 비율이 1:1·4:3·3:4·9:16으로
 * 제각각이라 코드에 한 값을 박을 수 없어, 빌드 때 실측해 맵으로 굳힌다.
 * 새 예시컷을 넣었으면 이 스크립트를 다시 돌린다.
 */
import { readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const DIR = "public/image-prompts";
const files = (await readdir(DIR)).filter((f) => f.endsWith(".webp")).sort();

const rows = await Promise.all(
  files.map(async (f) => {
    const { width, height } = await sharp(`${DIR}/${f}`).metadata();
    return `  "${f.replace(/\.webp$/, "")}": [${width}, ${height}],`;
  }),
);

await writeFile(
  "lib/image-prompt-sizes.ts",
  `/** 예시컷 실제 크기 [가로, 세로] — scripts/image-sizes.mjs가 생성한다. 손으로 고치지 않는다.
 *  <img>의 width/height에 넣어 로드 전 자리를 잡는다(이미지 로딩 중 아래가 밀리는 것 방지). */
export const IMAGE_SIZES: Record<string, [number, number]> = {
${rows.join("\n")}
};
`,
);

console.log(`생성: lib/image-prompt-sizes.ts (${files.length}장)`);
