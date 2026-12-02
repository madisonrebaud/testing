---
title: Methods
---

[Home](./)

### Methods

Our project, *Paws for Perspective*, explores the historical evolution and cultural execution of gender representation among animal characters in popular English-language children's picture books [1, 3-5]. While most interpretations of literature often focus on human protagonists, nonhuman characters carry deep-seated social weight in early childhood socialization, commonly serving as unspoken conduits for gender norms and societal expectations [5-7].

To analyze these patterns, our digital methodology addresses **the three levels of a Digital Humanities project**: **Sources**, **Processing**, and **Presentation**. 

#### **1. Sources (Selection & Data Circulation)**
Our primary research relies on the *Bears Will Be Boys* dataset created by researchers at *The Pudding* and *Polygraph* [3]. The sample contains **841 animal character records** across approximately **284 popular picture books** spanning from pre-1950 classics through the 2020s, accompanied by a **1,300 participant reader survey** [2, 8]. To break this down, roughly **30 books per decade** were sampled through careful selection using Goodreads community tags and review counts, the *New York Times* Children's Picture Book Bestseller List, and Miami University's Children's Book Database [3, 4].

To preserve analytical consistency across decades of publication, strict methodological boundaries and exclusions were established:
* **Excluded Formats**: Story collections and anthologies (such as *Grimm's Fairy Tales*) were excluded to focus on single picture book narratives [3].
* **Excluded Animal Categories**: Animals referenced exclusively in plural groups (e.g., "the birds") and species names that indicate biological sex (e.g., cow, hen, rooster, gander) were removed.
* **Excluded Visual & Implicit Cues**: Character gender was strictly coded from directly articulated pronouns in the text, such as he/him, she/her, and it/they [2, 8]. Non-linguistic indicators, for example, illustrations, character clothing, and names, were intentionally left out [10]. As shown by scholars focusing on visual culture, visual cues can project a "masculine default" even when text remains neutral [9-11].
* **Excluded Metadata**: Human characters, author/illustrator personal demographics, and library circulation numbers were excluded from the primary dataset.

#### **2. Processing (Data Transformation & Geocoding)**
Raw data was categorized and normalized to facilitate longitudinal and cross-species analysis:
* **Linguistic Categorization**: Character records were grouped by species (e.g., bear, dog, mouse, bird, rabbit) and pronoun type to track the ratio of masculine default pronouns ('he/him') against feminine ('she/her') and neutral ('it/they') designations across publication decades [3-5, 12, 13].
* **Institutional Spatial Geocoding**: To examine the corporate gatekeeping of children's media, we constructed a relational spatial dataset ('Publisher HQ Cities.csv') pairing **117 publishing imprints** with their corporate headquarters, street addresses, and geographic coordinates.

#### **3. Presentation (Visualization & Public Interface)**
Following digital humanities principles, our findings are integrated directly into a public-facing web narrative rather than presented as an isolated gallery:
* **Quantitative Visualizations**: Developed interactive Tableau charts - including 100% stacked bar graphs, longitudinal line graphs, scatter plots, and grouped bar charts - to map changes in gender ratios over time and measure representation against reader ratings [3-5, 7].
* Network & Spatial Mapping**: Built a network graph in **Palladio** to visualize species-pronoun connections and a proportional symbol map in **Tableau** to visualize publisher HQ concentrations. Grounded in critical cartography (J.B. Harley; David Turnbull), our spatial visualization demonstrates how cartographic design reveals institutional power - exposing how **69.2% of publishing imprints (81 out of 117)** are concentrated in New York City, reinforcing centralized editorial standards.
* **Web Architecture**: Implemented on GitHub Pages using clean HTML/Markdown for transparent navigation, responsive design, and accessible presentation.

#### Data sources
* **'kids-book-animals.csv'**: Core dataset containing 841 animal-character entries, cataloging book title, species, animal group, explicit pronoun, author, publication year/decade, publisher, ISBN, Goodreads review metrics, and book descriptions [3, 4].
* **'survey-animal-stories.csv'**: Empirical reader survey dataset collecting response from ~1,300 participants to measure how humans naturally assign gender to animal species prompts without textual context [2, 8].
* **'Publisher HQ Cities.csv'**: Custom-built spatial directory mapping 117 publisher imprints across 17 global cities to their corporate headquarters and spatial coordinates.
* **Secondary Scholarly Literature**: Academic foundation drawing on gender representation studies in children's media (e.g., Janice McCabe et al. on *symbolic annihilation* [3]; Lenore Weitzman et al. on early socialization [5]; Judy DeLoache et al. [2] and Jennifer Lambdin et al. [8] on the *Animal = Male hypothesis*; Lara A. Wood on predator/prey stereotypes [13]; Martje Wijers & Anna Mihlic on translation defaults [14]).

#### Process

1. **First Step: Sourcing, Sampling, & Boundary Definition (Sources Level)**
     Retrieved the *Bears Will Be Boys* dataset from *The Pudding*, verified sampling parameters (~30 books/decade from 1950-2020s plus historical classics), and enforced strict exclusion rules regarding anthologies, group animals, visual cues, and sex-inherent species names [3, 4].

2. **Second Step: Data Normalization, Geocoding, & Relational Modeling (Processing Level)**
     Cleaned character records into normalized species categories and decade bins [3, 4, 12]. Researched corporate addresses for all 117 publishing houses in the dataset, converted locations into latitude/longitude coordinates, and linked spatial metadata to book records via a shared publisher key in Tableau. 

3. **Third Step: Multi-Modal Visualization & Web Deployment (Presentation Level)**
     Designed Tableau visualizations (decluttering axes and applying consistent color encoding), generated a Palladio network graph of animal-pronoun relationships, and published the interactive components onto our custom GitHub Pages website ('olam-ucla.github.io/pawsforperspective/').

#### Tools

* **Tableau Desktop/Public**: Primary Software used for constructing interactive bar charts, longitudinal line graphs, scatter plots, and proportional symbol geographic maps.
* **Palladio**: Web-based digital humanities tool developed by Stanford University, used to render network graphs connecting animal species to pronoun nodes.
* **GitHub Pages & Git**: Version control system and static web hosting platform used to build and publish the public project site.
* **GPT-4o (Primary Data Collection**: Generative AI model utilized by the original *The Pudding* researchers during dataset creation to assist in identifying children's picture books featuring animal characters [3].

##### **Generative AI Use Disclosure**
In accordance with course methodology standards, our project team discloses the use of Generative AI tools during our research and web design workflow:
* **Tableau Formatting & Visualization Assistance**: Our team utilized AI assistants specifically for technical, step-by-step guidance on adjusting chart formatting, troubleshooting calculation fields, and fine-tuning visual layout settings in Tableau.
* **Verification & Evaluation**: All AI-suggested software instructions were manually tested, evaluated, and adapted directly within Tableau by team members to ensure data accuracy and visual clarity before publishing. No generative text models were used to write or replace the team's critical analytical narrative.

### References (Works Cited Index)

1. 

Software or equipment you used.
