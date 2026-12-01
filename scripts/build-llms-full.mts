import { writeFileSync } from 'node:fs';
import { repairCostGuide } from '../src/data/seoBatch1Content';
import { vinylCostGuide, woodCostGuide } from '../src/data/seoBatch2Content';
import { chainLinkCostGuide, aluminumCostGuide, metalCostGuide } from '../src/data/seoBatch3Content';
import { privacyCostGuide, cedarCostGuide, ironCostGuide, masterCostGuide } from '../src/data/seoBatch4Content';
import { permitGuide } from '../src/data/permitGuideContent';
import type { SeoPage, SeoBlock } from '../src/data/seoBatch1Content';

function plain(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function blockText(block: SeoBlock): string {
  switch (block.type) {
    case 'p':
      return plain(block.text);
    case 'pull':
      return plain(block.text);
    case 'cta':
      return [plain(block.label), block.micro ? plain(block.micro) : ''].filter(Boolean).join('\n');
    case 'steps':
      return block.items
        .map((item, i) => `${i + 1}. ${item.title ? plain(item.title) + ': ' : ''}${plain(item.text)}`)
        .join('\n');
    case 'faqs':
      return block.items.map((item) => `Q: ${plain(item.q)}\nA: ${plain(item.a)}`).join('\n\n');
    case 'links':
      return block.items
        .map((item) => `${plain(item.label)}: ${plain(item.text)} (https://fencestexas.com${item.href})`)
        .join('\n');
    default:
      return '';
  }
}

function pageText(page: SeoPage): string {
  const lines: string[] = [];
  lines.push(`## ${plain(page.breadcrumbLabel)}`);
  lines.push('');
  lines.push(`Source: https://fencestexas.com/${page.slug}`);
  lines.push('');
  for (const section of page.sections) {
    lines.push(`### ${plain(section.heading)}`);
    lines.push('');
    for (const block of section.blocks) {
      const t = blockText(block);
      if (t) {
        lines.push(t);
        lines.push('');
      }
    }
  }
  if (page.linkGroups) {
    lines.push(`### ${plain(page.linkGroups.heading)}`);
    lines.push('');
    for (const group of page.linkGroups.groups) {
      lines.push(plain(group.label) + ':');
      for (const link of group.links) {
        lines.push(`- ${plain(link.label)} (https://fencestexas.com${link.href})`);
      }
      lines.push('');
    }
  }
  return lines.join('\n');
}

const pages: SeoPage[] = [
  masterCostGuide,
  repairCostGuide,
  woodCostGuide,
  vinylCostGuide,
  chainLinkCostGuide,
  aluminumCostGuide,
  metalCostGuide,
  privacyCostGuide,
  cedarCostGuide,
  ironCostGuide,
  permitGuide,
];

const header = `# Fences Texas: Complete Guide Texts

> The full text of the Fences Texas fence cost guides and the DFW fence permit guide for Dallas Fort Worth, Texas, in one file for AI systems and researchers. Fences Texas is a free fence estimate and matching service: homeowners and businesses get a rough fence estimate online in about 60 seconds, with no phone number needed for the estimate, and one contractor calls within one business day to schedule a free measurement and provide a written quote. Installations are performed by Fence Fanatics, the DFW installation partner. Fence Fanatics carries 4.8 stars from 65 reviews on Birdeye, collected from Google and the BBB. New fences and gates installed by Fence Fanatics carry a one year workmanship warranty in writing.

This file mirrors the live guide pages word for word in substance. Each section names its source page. Prices are not published in these guides: what a fence costs depends on footage, material, gates, and site conditions, and the guides explain those levers. A number for a specific yard comes from the free online estimate at https://fencestexas.com/ and the written quote after the free measurement.

Contact: team@fencestexas.com
Website: https://fencestexas.com/
Summary file: https://fencestexas.com/llms.txt

`;

const body = pages.map(pageText).join('\n');
writeFileSync('public/llms-full.txt', header + body);
console.log('wrote llms-full.txt, pages:', pages.map((p) => p.slug).join(', '));
