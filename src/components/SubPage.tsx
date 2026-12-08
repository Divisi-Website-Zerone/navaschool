import { lifeDetailOpen, lifeProgramGroups, menuPageOpen } from "@/data/fragments";
import type { LifeProgram, MenuItem } from "@/data/site";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Ganti satu <div ...> beserta isinya (dihitung dengan kedalaman tag)
 *  dengan `replacement`. Dipakai untuk blok kartu program di detail Life at. */
function replaceBalancedDiv(html: string, startMarker: string, replacement: string): string {
  const start = html.indexOf(startMarker);
  if (start < 0) return html;
  const re = /<div\b[^>]*>|<\/div>/g;
  re.lastIndex = start;
  let depth = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    if (m[0].startsWith("</")) {
      depth -= 1;
      if (depth === 0) return html.slice(0, start) + replacement + html.slice(re.lastIndex);
    } else {
      depth += 1;
    }
  }
  return html;
}

/** Isi template #menuPage (preview) dengan data satu halaman Learning/Admissions. */
export function renderMenuPage(
  groupLabel: string,
  groupKey: "learning" | "admissions",
  item: MenuItem,
  next: MenuItem,
): string {
  let s = menuPageOpen;
  s = s.replace(
    '<p class="ap-kicker" id="menuPageKicker"></p>',
    `<p class="ap-kicker" id="menuPageKicker">${esc(groupLabel)} · Nava Cendekia School</p>`,
  );
  s = s.replace(
    '<h2 class="ap-title" id="menuPageTitle" tabindex="-1"></h2>',
    `<h2 class="ap-title" id="menuPageTitle" tabindex="-1">${esc(item.title)}</h2>`,
  );
  s = s.replace(
    '<p class="ap-lead" id="menuPageLead"></p>',
    `<p class="ap-lead" id="menuPageLead">${esc(item.lead)}</p>`,
  );
  const copy =
    item.paras.map((p) => `<p>${esc(p)}</p>`).join("") +
    `<ul class="ap-chips">${item.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`;
  s = s.replace('<div class="ap-profile-copy" id="menuPageCopy"></div>', `<div class="ap-profile-copy" id="menuPageCopy">${copy}</div>`);
  s = s.replace(
    /<img id="menuPageImg" src="[^"]*" alt="" \/>/,
    `<img id="menuPageImg" src="${esc(item.img)}" alt="${esc(item.alt)}" />`,
  );
  s = s.replace(
    '<a class="ap-next" id="menuPageNext" href="/contact">',
    `<a class="ap-next" id="menuPageNext" href="/${groupKey}/${next.slug}">`,
  );
  s = s.replace('<b id="menuPageNextTitle"></b>', `<b id="menuPageNextTitle">${esc(next.title)}</b>`);
  return s;
}

/** Isi template #lifeDetail (preview) dengan data satu program Life at. */
export function renderLifeDetail(program: LifeProgram, next: LifeProgram): string {
  let s = lifeDetailOpen;
  s = s.replace(
    '<h2 id="lifeDetailTitle" tabindex="-1"></h2>',
    `<h2 id="lifeDetailTitle" tabindex="-1">${esc(program.title)}</h2>`,
  );
  s = s.replace(
    '<p class="life-detail-desc" id="lifeDetailDesc"></p>',
    `<p class="life-detail-desc" id="lifeDetailDesc">${esc(program.statement)}</p>`,
  );
  s = s.replace(
    '<ul class="life-detail-chips" id="lifeDetailChips"></ul>',
    `<ul class="life-detail-chips" id="lifeDetailChips">${program.chips.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`,
  );
  s = s.replace(
    /<img id="lifeDetailImg" src="[^"]*" alt="" \/>/,
    `<img id="lifeDetailImg" src="${esc(program.img)}" alt="${esc(program.alt)}" />`,
  );
  s = s.replace(
    '<a class="life-detail-next" id="lifeDetailNext" href="/#kehidupan">',
    `<a class="life-detail-next" id="lifeDetailNext" href="/life/${next.slug}">`,
  );
  s = s.replace('<b id="lifeDetailNextTitle"></b>', `<b id="lifeDetailNextTitle">${esc(next.title)}</b>`);
  s = s.replace('id="lifeDetail"', `id="lifeDetail" style="--detail-tint: ${program.tint}"`);
  // Kartu pilihan hanya tampil di Extracurricular, Arts, dan Sport Programme.
  // (Catatan: open_page sudah menghapus atribut hidden dari template, jadi
  //  blok kartu program di sini dicari tanpa " hidden" dan diganti utuh —
  //  hanya grup yang cocok yang dipertahankan.)
  const group = lifeProgramGroups[program.slug];
  if (group) {
    const open = group.replace(" hidden", "");
    s = replaceBalancedDiv(
      s,
      '<div class="life-program-cards" id="lifeProgramCards">',
      `<div class="life-program-cards" id="lifeProgramCards">${open}</div>`,
    );
  } else {
    s = replaceBalancedDiv(s, '<div class="life-program-cards" id="lifeProgramCards">', "");
  }
  return s;
}
