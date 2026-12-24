// Angka evaluasi dari repo Klasifikasi Sampah.

// Confusion matrix EVA-02 Small pada 413 gambar validasi lokal.
// Baris: jenis sebenarnya, kolom: tebakan model. Sumber:
// runs/eva02_small_336_lr2e-5_seed42/metrics.json
export const labels = [
  "Botol plastik",
  "Gelas plastik",
  "Kertas, kardus",
  "Saset, kemasan",
  "Styrofoam",
];
export const matrix = [
  [77, 1, 0, 0, 0],
  [0, 76, 1, 0, 1],
  [0, 2, 51, 1, 1],
  [0, 0, 0, 100, 1],
  [0, 0, 0, 0, 101],
];

// Sumber: tabel "Perbandingan backbone" di README.
export const scores = [
  { name: "EVA-02 Small", value: 0.9781 },
  { name: "CAFormer-S18", value: 0.9755 },
  { name: "ConvNeXt V2-Base", value: 0.9739 },
  { name: "TinyViT-21M", value: 0.9734 },
  { name: "ConvNeXt V2-Tiny", value: 0.9725 },
  { name: "EfficientNet V2-S", value: 0.9618 },
  { name: "DINOv2 ViT-S", value: 0.9539 },
  { name: "ResNet-34", value: 0.9408 },
];
