---
title: Results
---

[Home](./)

# Results

## Introduction to Our Findings

Our project examines how gender is represented through animal characters in children's books published across different historical periods, ranging from 1697 to 2023. Using a dataset of 841 animal-character records, we explore whether certain animal species are more frequently portrayed as male, female, or gender-neutral.

Through visualizations created using Tableau and Palladio, we investigate patterns in gender representation across animal species and examine the relationships between different animals and the pronouns used to describe them.

## Finding 1: Gender Representation by Species

This visualization examines how gender representation varies across the top ten most frequent animal species in our dataset.

<iframe src="https://public.tableau.com/views/GenderRepresentationofAnimalCharactersbySpeciesinChildrensBooks/Sheet1?:embed=yes&:showVizHome=no&:tabs=no&:toolbar=yes" width="100%" height="400" style="border:none;" title="Gender Representation of Animal Characters by Species in Children's Books"></iframe>

*Figure 1: Gender Representation of Animal Characters by Species in Children's Books. Male characters dominate most species, particularly foxes (89.47%), dogs (80.49%), and elephants (78.95%). Birds are the only species where female characters outnumber male characters, at 51.35% compared to 43.24%. These findings suggest that gender representation varies by species, with male characters generally appearing more frequently than female characters.*


## Finding 2: Relationships Between Animal Species and Gender

This network visualization examines how different animal species are connected to gendered and gender-neutral pronouns in children's books. Unlike the first visualization, which compares percentages, this graph highlights the relationships between animal species and the pronouns used to describe them.


<iframe src="{{ '/animal-pronouns-network.html' | relative_url }}" width="100%" height="720" style="border:none;" title="Interactive Network of Animal Species and Pronouns"></iframe>

*Figure 2: Relationships Between Animal Species and Gender in Children's Books. This network graph illustrates the connections between the ten most frequently represented animal species and three pronoun categories: "he/him," "she/her," and "it." Most species are connected to both male and female pronouns, while fewer are connected to the gender-neutral pronoun "it." The visualization highlights how gender-neutral representation is less widespread across species, reinforcing the broader pattern of gendered representation observed in Figure 1.*

[animal_gender_bias.html](https://github.com/user-attachments/files/35629336/animal_gender_bias.html)
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Gender Bias in Children’s Book Animals</title>
<style>
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);--bg:#fbf8f3;--fg:#2b2a28;--mut:#6f6a62;--he:#3b6ea5;--she:#d9693f;--it:#a39e94;--card:#fff;--line:#e4ddd0}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#1c1b19;--fg:#ece8e1;--mut:#a39e94;--he:#6ea0d6;--she:#ec8a63;--it:#7d786f;--card:#262522;--line:#3a3833}}
:root[data-theme="dark"]{--bg:#1c1b19;--fg:#ece8e1;--mut:#a39e94;--he:#6ea0d6;--she:#ec8a63;--it:#7d786f;--card:#262522;--line:#3a3833}
html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 Georgia,'Times New Roman',serif}
main{max-width:860px;margin:0 auto;padding:28px 18px 60px}h1{font-size:1.7rem;margin:.2em 0}h2{font-size:1.2rem;margin:0 0 4px}p{margin:.3em 0 .8em}.sub,.note{color:var(--mut);font-size:.9rem}
section{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px;margin:18px 0}
.leg{display:flex;gap:16px;font-size:.88rem;margin:8px 0}.leg i{display:inline-block;width:11px;height:11px;border-radius:2px;margin-right:5px}
.row{display:grid;grid-template-columns:150px 1fr 52px;align-items:center;gap:8px;margin:6px 0;font-size:.88rem}.bar{display:flex;height:24px;border-radius:4px;overflow:hidden}.bar div{display:flex;align-items:center;justify-content:center;color:#fff;font-size:.72rem;font-family:system-ui,sans-serif}
.n{color:var(--mut);text-align:right;font-family:system-ui,sans-serif}.lab{font-family:system-ui,sans-serif}
.wrap{overflow-x:auto}table{border-collapse:collapse;font-family:system-ui,sans-serif;font-size:.85rem;width:100%;min-width:480px}th,td{padding:8px;text-align:center}td.c{color:#1c1b19;font-weight:600;border:2px solid var(--card)}
</style></head><body><main>
<h1>Who gets to be “he”? Gender, predators and prey in children’s books</h1>
<p class="sub">841 animal-character records from children’s books, 1697–2023. Bars show the share of characters described with he/him, she/her or “it”.</p>
<div class="leg"><span><i style="background:var(--he)"></i>he/him</span><span><i style="background:var(--she)"></i>she/her</span><span><i style="background:var(--it)"></i>it</span></div>
<section><h2>1. Predators are the most male-coded</h2><p>Predators are 23% female vs. 38% for omnivores. The difference is statistically significant (χ² p = 0.003).</p><div id="role"></div></section>
<section><h2>2. Biology matters more than size: birds near parity, reptiles and fish almost all male</h2><p>Birds are the only group close to even (48% she/her). Reptiles, amphibians and dinosaurs (13%) and fish and marine mammals (14%) are overwhelmingly male (p &lt; 0.001).</p><div id="cls"></div></section>
<section><h2>3. Size alone shows little pattern</h2><p>Medium animals are slightly more male, but the size differences are not statistically significant (p = 0.12).</p><div id="size"></div></section>
<section><h2>4. Predator × size: where female characters are scarcest</h2><p>Percent of characters who are female. Darker = fewer. Medium and large predators are the most male-dominated (16–21% female).</p><div class="wrap"><table id="hm"></table></div></section>
<p class="note"><b>Method.</b> The dataset has no predator/prey, size or class columns, so each of the 119 animal groups was coded by hand: <i>Predator</i> (hunts other animals), <i>Prey / herbivore</i>, <i>Omnivore / scavenger</i>; size as Tiny (insect-size, mice), Small (cats, rabbits, birds), Medium (dogs, pigs, wolves), Large (bears, elephants, lions). Judgement calls (e.g. dogs and frogs as predators, dinosaurs as large predators) affect the numbers, so check the coding before citing. Groups with few records make cell percentages unstable; counts are shown at right.</p>
</main><script>
const D={"role": [{"g": "Omnivore / scavenger", "he/him": 183, "it": 5, "she/her": 115, "n": 303}, {"g": "Predator", "he/him": 205, "it": 11, "she/her": 66, "n": 282}, {"g": "Prey / herbivore", "he/him": 168, "it": 6, "she/her": 82, "n": 256}], "size": [{"g": "Large", "he/him": 130, "it": 3, "she/her": 58, "n": 191}, {"g": "Medium", "he/him": 136, "it": 3, "she/her": 50, "n": 189}, {"g": "Small", "he/him": 215, "it": 9, "she/her": 114, "n": 338}, {"g": "Tiny (insect-size)", "he/him": 75, "it": 7, "she/her": 41, "n": 123}], "cls": [{"g": "Bird", "he/him": 44, "it": 2, "she/her": 42, "n": 88}, {"g": "Fish / marine mammal", "he/him": 18, "it": 0, "she/her": 3, "n": 21}, {"g": "Insect / invertebrate", "he/him": 41, "it": 8, "she/her": 21, "n": 70}, {"g": "Land mammal", "he/him": 394, "it": 11, "she/her": 188, "n": 593}, {"g": "Reptile / amphibian / dinosaur", "he/him": 59, "it": 1, "she/her": 9, "n": 69}], "cross": [{"role": "Omnivore / scavenger", "size": "Large", "he": 60, "she": 37, "it": 1, "n": 98}, {"role": "Omnivore / scavenger", "size": "Medium", "he": 49, "she": 21, "it": 0, "n": 70}, {"role": "Omnivore / scavenger", "size": "Small", "he": 58, "she": 49, "it": 3, "n": 110}, {"role": "Omnivore / scavenger", "size": "Tiny (insect-size)", "he": 16, "she": 8, "it": 1, "n": 25}, {"role": "Predator", "size": "Large", "he": 34, "she": 9, "it": 0, "n": 43}, {"role": "Predator", "size": "Medium", "he": 51, "she": 10, "it": 2, "n": 63}, {"role": "Predator", "size": "Small", "he": 106, "she": 42, "it": 5, "n": 153}, {"role": "Predator", "size": "Tiny (insect-size)", "he": 14, "she": 5, "it": 4, "n": 23}, {"role": "Prey / herbivore", "size": "Large", "he": 36, "she": 12, "it": 2, "n": 50}, {"role": "Prey / herbivore", "size": "Medium", "he": 36, "she": 19, "it": 1, "n": 56}, {"role": "Prey / herbivore", "size": "Small", "he": 51, "she": 23, "it": 1, "n": 75}, {"role": "Prey / herbivore", "size": "Tiny (insect-size)", "he": 45, "she": 28, "it": 2, "n": 75}], "N": 841};
function bars(id,rows,order){const el=document.getElementById(id);rows=order?order.map(o=>rows.find(r=>r.g==o)):rows;
el.innerHTML=rows.map(r=>{const p=k=>r[k]/r.n*100;const seg=(k,c)=>`<div style="width:${p(k)}%;background:var(${c})">${p(k)>=8?Math.round(p(k))+'%':''}</div>`;
return `<div class="row"><span class="lab">${r.g}</span><div class="bar">${seg('he/him','--he')}${seg('she/her','--she')}${seg('it','--it')}</div><span class="n">n=${r.n}</span></div>`}).join('')}
bars('role',D.role,['Predator','Prey / herbivore','Omnivore / scavenger']);
bars('cls',D.cls,['Bird','Land mammal','Insect / invertebrate','Fish / marine mammal','Reptile / amphibian / dinosaur']);
bars('size',D.size,['Tiny (insect-size)','Small','Medium','Large']);
const roles=['Predator','Prey / herbivore','Omnivore / scavenger'],sizes=['Tiny (insect-size)','Small','Medium','Large'];
let h='<tr><th></th>'+sizes.map(s=>`<th>${s}</th>`).join('')+'</tr>';
roles.forEach(r=>{h+=`<tr><th style="text-align:left">${r}</th>`+sizes.map(s=>{const x=D.cross.find(c=>c.role==r&&c.size==s);const f=x.she/x.n*100;const a=Math.min(1,f/46);
return `<td class="c" style="background:rgba(217,105,63,${0.15+0.85*a})">${Math.round(f)}%<br><span style="font-weight:400;font-size:.72rem">n=${x.n}</span></td>`}).join('')+'</tr>'});
document.getElementById('hm').innerHTML=h;
</script></body></html>


## Finding 3: Geographic Distribution of Children's Book Publishers

This visualization examines the geographic distribution of publishing headquarters associated with the children's books in our dataset. By mapping publisher headquarters across different cities, we can identify where publishing activity is concentrated and explore how the geographic organization of the publishing industry may influence which stories are produced and circulated.

<iframe src="https://public.tableau.com/views/GlobalDistributionofChildrensBookPublisherHeadquarters/HQMap?:embed=yes&:showVizHome=no&:tabs=no&:toolbar=yes" width="100%" height="720" style="border:none;" title="Global Distribution of Children's Book Publisher Headquarters"></iframe>

*Figure 3: Global Distribution of Children's Book Publisher Headquarters. This map visualizes the geographic distribution of 117 publishing imprints across 17 cities. New York City accounts for the largest share, representing 69.2% (81 out of 117) of the publishing imprints and 80.0% of the catalog volume analyzed in the mapping assessment. London follows with 8.5% of imprints. Together, these two cities account for approximately 77.7% of the publishing imprints, highlighting the concentration of publishing headquarters in major Western cities.*
