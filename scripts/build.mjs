// Regenerate the profile README and theme SVGs: node scripts/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path,root),'utf8'));
function render(profile,theme){
  const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const header=c=>`<svg xmlns="http://www.w3.org/2000/svg" width="880" height="173" viewBox="0 0 880 173" role="img" aria-label="${esc(profile.name)}">
<rect x=".5" y=".5" width="879" height="172" rx="11" fill="${c.paper}" stroke="${c.line}"/>
<g fill="${c.ink}">
<text x="32" y="30" font-family="monospace" font-size="12" letter-spacing="2.5">PERSONAL INDEX</text>
<text x="848" y="30" text-anchor="end" font-family="monospace" font-size="12" letter-spacing="1.5">R / J</text>
<path d="M32 44H848 M32 48H848" stroke="${c.line}"/>
<text x="29" y="117" font-family="Georgia, 'Times New Roman', serif" font-size="68" letter-spacing="-2">${esc(profile.name)}.</text>
<circle cx="839" cy="111" r="5" fill="${c.accent}"/>
<path d="M32 139H848" stroke="${c.line}"/>
<text x="32" y="157" font-family="monospace" font-size="10.5" letter-spacing="1.2" fill="${c.muted}">ALGORITHMS / SOFTWARE ENGINEERING</text>
<text x="848" y="157" text-anchor="end" font-family="monospace" font-size="10.5" letter-spacing="1.2" fill="${c.muted}">GITHUB PROFILE</text>
</g></svg>`;
  const artwork=c=>{
    const days=["MON","TUE","WED","THU","FRI"];
    const slots=[[0,0,2,0,"Lecture"],[1,2,2,1,"Tutorial"],[2,0,2,0,"Lecture"],[3,3,2,2,"Workshop"],[4,1,2,1,"Lab"],[0,4,1,2,"Tutorial"],[2,4,2,1,"Lab"],[4,4,1,0,"Lecture"]];
    return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="385" viewBox="0 0 880 385" role="img" aria-label="Illustration of an AlloCraft weekly timetable and preferences">
<defs><linearGradient id="surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.paper}"/><stop offset="1" stop-color="${c.frame}"/></linearGradient><linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c.window}"/><stop offset="1" stop-color="${c.toolbar}"/></linearGradient><filter id="shadow" x="-20%" y="-20%" width="140%" height="155%"><feGaussianBlur stdDeviation="11"/></filter></defs>
<rect x=".5" y=".5" width="879" height="384" rx="12" fill="url(#surface)" stroke="${c.line}"/>
<g fill="${c.ink}" font-family="monospace" font-size="11" letter-spacing="1.6"><text x="28" y="30">01 / CURRENT PROJECT</text><text x="852" y="30" text-anchor="end">TIMETABLE OPTIMIZATION</text></g>
<rect x="65" y="61" width="750" height="286" rx="13" fill="${c.shadow}" opacity=".22" filter="url(#shadow)"/>
<rect x="62" y="51" width="756" height="288" rx="12" fill="url(#chrome)" stroke="${c.line}"/>
<path d="M63 84H817" stroke="${c.line}"/>
<g><circle cx="79" cy="67" r="4" fill="#bf8079"/><circle cx="94" cy="67" r="4" fill="#c7a469"/><circle cx="109" cy="67" r="4" fill="#80a183"/></g>
<text x="440" y="71" text-anchor="middle" font-family="sans-serif" font-size="12" fill="${c.muted}">AlloCraft / Weekly planner</text>
<rect x="72" y="91" width="736" height="238" rx="6" fill="${c.window}"/>
<path d="M264 92V329" stroke="${c.line}"/>
<g font-family="sans-serif" fill="${c.ink}">
<rect x="87" y="105" width="32" height="32" rx="8" fill="${c.blocks[0]}"/>
<g stroke="${c.blockInk[0]}" stroke-width="1.6" stroke-linecap="round" fill="none"><rect x="94" y="113" width="18" height="17" rx="2"/><path d="M98 110v5m10-5v5M94 119h18m-14 5h4m3 0h3"/></g>
<text x="129" y="120" font-size="15" font-weight="bold">${esc(profile.project.name)}</text><text x="129" y="133" font-size="9.5" fill="${c.muted}">Planning workspace</text>
<text x="88" y="158" font-size="11" font-weight="bold">Your preferences</text>
${["Avoid early classes","Fewer campus days","Shared free time"].map((s,i)=>`<rect x="87" y="${168+i*30}" width="164" height="24" rx="5" fill="${c.toolbar}" stroke="${c.line}" stroke-width=".5"/><text x="95" y="${183+i*30}" font-size="10.5">${s}</text><rect x="226" y="${175+i*30}" width="17" height="10" rx="5" fill="${c.accent}"/><circle cx="238" cy="${180+i*30}" r="3" fill="${c.window}"/>`).join("")}
<rect x="87" y="265" width="164" height="26" rx="5" fill="${c.accent}"/><text x="169" y="282" text-anchor="middle" font-size="11" font-weight="bold" fill="${c.window}">Generate timetable</text>
<text x="88" y="311" fill="${c.muted}" font-size="10">Personal / group planning</text>
<text x="282" y="113" font-size="14" font-weight="bold">Weekly timetable</text><text x="791" y="113" text-anchor="end" font-size="10.5" fill="${c.muted}">Mon – Fri</text>
${days.map((d,i)=>`<text x="${350+i*96}" y="134" text-anchor="middle" font-family="monospace" font-size="10" fill="${c.muted}">${d}</text>`).join("")}
${Array.from({length:7},(_,i)=>`<path d="M302 ${143+i*28}H782" stroke="${c.grid}" stroke-width=".8"/>`).join("")}
${Array.from({length:6},(_,i)=>`<path d="M${302+i*96} 143V311" stroke="${c.grid}" stroke-width=".8"/>`).join("")}
${["08","10","12","14","16","18"].map((s,i)=>`<text x="295" y="${153+i*28}" text-anchor="end" font-size="9" fill="${c.muted}">${s}</text>`).join("")}
${slots.map(([col,row,len,k,label])=>`<rect x="${306+col*96}" y="${147+row*28}" width="88" height="${len*28-8}" rx="4" fill="${c.blocks[k]}"/><rect x="${306+col*96}" y="${147+row*28}" width="3" height="${len*28-8}" rx="1.5" fill="${c.blockInk[k]}" opacity=".55"/><text x="${315+col*96}" y="${160+row*28}" font-size="10" font-weight="bold" fill="${c.blockInk[k]}">${label}</text>${len>1?`<text x="${315+col*96}" y="${174+row*28}" font-size="8.5" fill="${c.blockInk[k]}" opacity=".8">Class session</text>`:""}`).join("")}
</g><path d="M28 357H852" stroke="${c.line}"/><text x="28" y="374" font-family="monospace" font-size="10.5" letter-spacing=".7" fill="${c.muted}">${esc(profile.project.artLabel)}</text><text x="852" y="374" text-anchor="end" font-family="monospace" font-size="10.5" fill="${c.muted}">FIG. 01</text></svg>`;
  };
  const pic=(base,alt)=>`<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="./assets/editorial/${base}-dark.svg">\n  <img alt="${esc(alt)}" src="./assets/editorial/${base}-light.svg" width="880">\n</picture>`;
  const p=profile.project;
  return {"README.md":`${pic("header",profile.name)}\n\n**${profile.school}**\n\n${profile.intro}\n\n## ${p.name}\n\n*${p.tagline}*\n\n${p.description}\n\n${pic("allocraft","Illustrative AlloCraft weekly timetable with preference controls; not a product screenshot")}\n\n${p.features.map(x=>"- "+x).join("\n")}\n\n[${p.linkLabel}](${p.url})\n`,"assets/editorial/header-light.svg":header(theme.light),"assets/editorial/header-dark.svg":header(theme.dark),"assets/editorial/allocraft-light.svg":artwork(theme.light),"assets/editorial/allocraft-dark.svg":artwork(theme.dark)};
}
for (const [path, content] of Object.entries(render(read('content/profile.json'),read('themes/editorial-skeuomorphic/tokens.json')))) {
  const target=fileURLToPath(new URL(path,root));
  mkdirSync(dirname(target),{recursive:true});
  writeFileSync(target,content+'\n');
}
