---
layout: default
title: Project methodology
---

# Project methodology

*Paws for Perspective* compares two ways an animal acquires a gendered label. One is through the language of a published picture book. The other is through a writer’s choice while finishing a short story. Keeping those sources separate shapes what we count, which comparisons we make, and how we present them.

## Sources

Melanie Walsh and her collaborators at *The Pudding* compiled popular English-language picture books using Goodreads, the *New York Times* bestseller list, and Miami University’s Children’s Book Database. They used tags, descriptions, GPT-4o screening, and manual review to identify relevant books, then selected roughly 30 titles with the most Goodreads ratings in each decade from 1950 onward, with a separate group of older classics. Their released book file contains 841 animal-character appearances and 284 distinct Goodreads links. Repeat appearances can occur across books. Textual labels include gendered titles and family roles as well as pronouns. [Original essay and methods](https://pudding.cool/2025/07/kids-books/) and [data files and codebook](https://github.com/the-pudding/kids-book-animals/tree/main/static/assets/data).

The second file contains 1,327 short stories from a 2025 survey distributed through The Pudding’s newsletter and social media. The prompt supplied the opening of a story and varied the animal. Age and gender were optional. We chose these stories because respondents supplied their own words. The survey offers no direct record of an individual child reading one of the selected books.

Catherine D’Ignazio and Lauren F. Klein ask whose experiences become visible through data collection. Here, recent Goodreads users help determine which older books enter the sample. A family’s much-loved book can leave little trace in those ratings. We therefore describe the collection as popular English-language picture books and identify the community that helped make them visible ([D’Ignazio and Klein, ch. 1](../references.html#dignazio-klein)).

## Processing

- **Animal groups.** We use the original group field, which combines some animal names. Each appearance has one of three released book labels (“he/him,” “she/her,” or “it”). Each bar in Figure 1 divides by all records for that animal group. Figure 2 draws one connection for each nonzero combination of group and label. We retain repeat appearances because our question concerns representations across books.
- **Class, size, and role.** The team added broad animal classes, four sizes, and one primary ecological role per animal group. These describe typical real animals. They apply across a species’ appearances, even if a fictional character behaves differently. The heatmap divides the “she/her” count in each role–size cell by the number of appearances in that cell. The comparisons are descriptive.
- **Publication periods.** We use the populated publication-year field to construct decades beginning in 1950. The final period ends in 2023. We divide character counts by all appearances in each period, keeping “it” in the denominator. This avoids treating a missing value in the separate decade field as a missing publication year.
- **Publisher geography.** Our directory pairs publisher strings with researched HQ labels and, where available, addresses and coordinates. We matched case and straight/curly apostrophes when joining publisher names to the book CSV, then counted unique Goodreads links for book totals. The map preserves the original location labels. We explicitly combine Brooklyn and New York only for the citywide comparison. One Brooklyn entry has a city but no coordinates, so it contributes to city totals without supplying its own map point.
- **Survey comparisons.** Figure 9 includes 780 stories with a recorded pronoun and one of the three respondent-gender values shown. Within-group totals are 447, 301, and 32. Figure 10 uses all survey respondents with “he” or “she,” regardless of respondent gender, and book records from 1950–1999 for the same seven animal groups. Within each animal and source, the share is the “she” count divided by “he” plus “she.” We used the released CSV’s animal labels, which include rabbit. The essay’s prompt list says duck.

## Presentation

Tableau’s stacked bars show relative frequencies within groups of different sizes. The heatmap crosses two classifications, while the two networks answer different questions. The interactive book network uses the vis-network JavaScript library to expose individual counts. The books-and-survey network uses line width to show the “she” share in each source. The historical figure shows decade-level proportions calculated from the book CSV. We give counts beside the figures so readers can see the difference between a large percentage and a large sample.

Alberto Cairo explains how a chart’s design can invite a stronger inference than its data support. That concern guided our use of a common denominator for the historical lines, an explicit end year for the final period, and counts beside the small survey groups ([Cairo](../references.html#cairo)). J. B. Harley’s discussion of cartographic choices also helps explain our choice of location. An office address locates an institution. The author’s home and the story’s setting are different places ([Harley](../references.html#harley)).

We built the site in Markdown, HTML, and CSS with Jekyll on GitHub Pages. Readers can follow the chapters in sequence, open a Tableau view separately, or use the captions and data tables alongside the figures. [Read the data critique](../datacritique.html), [meet the team](team.html), or [visit the annotated bibliography](../references.html).

## Acknowledgments and AI use

We thank our instructor, Dr. Wendy Kurtz, and our teaching assistant, Pietro Santachiara, for their guidance in UCLA’s Introduction to Digital Humanities. We thank Walsh and the team at The Pudding and Polygraph for sharing their data and methods.

We used ChatGPT for Tableau troubleshooting, drafting and revising website text, checking calculations and citations, and editing the GitHub Pages site. Tableau instructions were tested in the software. During the site review, percentages were recomputed from the original CSVs, figure descriptions were compared with the published visuals, and citations were checked against the works they describe. Those checks led to a corrected heatmap caption and a new historical chart with an explicit denominator. The original researchers’ use of GPT-4o to help identify candidate books was a separate part of their data collection ([Walsh](../references.html#walsh)).
