import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const folder = path.join(root, 'src/data/projects');
const allowed = new Set(['id', 'slug', 'title', 'description', 'image', 'cardVideo', 'tags', 'link', 'company', 'period', 'location', 'role', 'overview', 'features', 'keyAchievements', 'results', 'visualizationsLayout', 'visualizations', 'team', 'demos', 'isPublished']);
const sensitive = /YOLOv?11[mx]|RegNet[- ]?Y|Bi[- ]?GRU|Twin Delayed|Otsu|patience\s*:|RANSAC|Savitzky|CUDA\s+Streams|TensorRT\s+FP16|HSV\s*\+\s*OCR/i;
const architectureAsset = /architecture|(?:^|\/)(?:gru|gsm|TD3)\./i;
let count = 0;

for (const file of fs.readdirSync(folder).filter((name) => name.endsWith('.js') && name !== 'index.js')) {
  const record = await import(pathToFileURL(path.join(folder, file)));
  for (const project of Object.values(record)) {
    count++;
    for (const key of Object.keys(project)) assert(allowed.has(key), `${project.slug}: non-public field '${key}'`);
    assert.equal(typeof (project.overview || project.description), 'string', `${project.slug}: overview must be public prose`);
    assert(!sensitive.test(JSON.stringify(project)), `${project.slug}: implementation detail in public project data`);
    for (const media of [project.image, project.cardVideo, ...(project.visualizations || []).map((item) => item.image), ...(project.demos || []).map((item) => item.video)].filter(Boolean)) {
      assert(!architectureAsset.test(media), `${project.slug}: implementation diagram referenced`);
      assert(fs.existsSync(path.join(root, 'public', media)), `${project.slug}: missing media ${media}`);
    }
    assert(project.link === `/projects/${project.slug}`, `${project.slug}: broken project route`);
  }
}
function inspectPublicAssets(folder) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) inspectPublicAssets(full);
    else assert(!architectureAsset.test(full.replaceAll('\\', '/')), `Implementation diagram in public assets: ${entry.name}`);
  }
}
inspectPublicAssets(path.join(root, 'public/assets/img/projects'));
console.log(`Public-content checks passed for ${count} project records and their media.`);
