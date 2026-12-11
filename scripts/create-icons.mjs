import sharp from "sharp";
for (const size of [192, 512])
  await sharp("public/icon.svg")
    .resize(size, size)
    .png()
    .toFile(`public/icon-${size}.png`);
await sharp("public/icon.svg")
  .resize(360, 360)
  .extend({ top: 76, bottom: 76, left: 76, right: 76, background: "#30443c" })
  .png()
  .toFile("public/icon-maskable.png");
