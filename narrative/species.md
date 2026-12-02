---
layout: default
title: Species and Gender
---

{% include navigation.html %}
<link rel="stylesheet" href="{{ '/assets/css/navigation.css' | relative_url }}">

# Species and Gender

## Does Species Influence Pronoun Representation?

Think about the last time someone pointed out a dog on the sidewalk. It’s easy to ask “What’s his name?” before you know anything about the dog. In a picture book, the author has time to make that choice, keep it, or change it. Comparing animal groups lets us see whether the word that feels like an easy first guess for one animal is equally common for another.

## What Does the Visualization Show?

This visualization examines how gender representation varies across the top ten most frequent animal species in our dataset. Figure 1 compares the ten most frequent animal groups in our dataset. Each bar shows the share of that animal's characters called "he/him," "she/her," or "it."

<iframe src="https://public.tableau.com/views/GenderRepresentationofAnimalCharactersbySpeciesinChildrensBooks/Sheet1?:embed=yes&:showVizHome=no&:tabs=no&:toolbar=yes" width="100%" height="400" style="border:none;" title="Gender Representation of Animal Characters by Species in Children's Books"></iframe>

*Figure 1: Gender Representation of Animal Characters by Species in Children's Books. Male characters dominate most species, particularly foxes (89.47%), dogs (80.49%), and elephants (78.95%). Birds are the only species where female characters outnumber male characters, at 51.35% compared to 43.24%. These findings suggest that gender representation varies by species, with male characters generally appearing more frequently than female characters.*

This network visualization examines how different animal species are connected to gendered and gender-neutral pronouns in children's books. Unlike the first visualization, which compares percentages, this graph highlights the relationships between animal species and the pronouns used to describe them.

<iframe src="{{ '/animal-pronouns-network.html' | relative_url }}" width="100%" height="720" style="border:none;" title="Interactive Network of Animal Species and Pronouns"></iframe>

*Figure 2: Relationships Between Animal Species and Gender in Children's Books. This network graph illustrates the connections between the ten most frequently represented animal species and three pronoun categories: "he/him," "she/her," and "it." Most species are connected to both male and female pronouns, while fewer are connected to the gender-neutral pronoun "it." The visualization highlights how gender-neutral representation is less widespread across species, reinforcing the broader pattern of gendered representation observed in Figure 1.*


Figures 3 and 4 zoom out. The first groups animals into broad classes, and the second groups them by size. 
<iframe src="https://public.tableau.com/views/pawsforperspective2/Sheet12?:embed=yes&:showVizHome=no&:tabs=no&:toolbar=yes" width="100%" height="400" style="border:none;" title="Distribution of Gendered and Neutral Pronouns Across Animal Groups"></iframe>
*Figure 3: Pronouns by animal class. Fish and marine mammals and reptiles, amphibians and dinosaurs are about 85% male. Birds come closest to parity, at about half "he/him."*

<iframe src="https://public.tableau.com/views/pawsforperspective3/Sheet13?:embed=yes&:showVizHome=no&:tabs=no&:toolbar=yes" width="100%" height="400" style="border:none;" title="Distribution of Gendered and Neutral Pronouns Across Animal Character Sizes"></iframe>
*Figure 4: Pronouns by animal size. "He/him" leads in every size category, with the smallest animals showing the lowest male share and the most "it" pronouns.*



## Key Findings

**Biology matters more than size.** Birds are near parity, reptiles and fish almost all male. Birds are the only group close to even (48% she/her). Reptiles, amphibians and dinosaurs (13%) and fish and marine mammals (14%) are overwhelmingly male (p < 0.001). Size alone shows little pattern. Medium animals are slightly more male, but the size differences are not statistically significant (p = 0.12). 

**Only one animal flips the default.** Birds are the one group in Figure 1 where female characters outnumber male ones. The class-level chart shows the same thing: birds are the only broad class near parity, while fish and marine mammals and reptiles, amphibians and dinosaurs skew heavily male.

**"It" is rare.** Even for animals with no obvious gender, books rarely use "it." It appears mainly for birds, elephants, cats and the smallest creatures, and it never rivals "he" or "she." Authors almost always choose a gendered pronoun, and the choice leans male.



## Interpretation

The male default is not the same across all animals. Instead, it seems to shift depending on how we already think about different species. The Pudding's analysis of this same dataset found similar differences between animals, and our results support that pattern (Walsh).

Why might some animals be more strongly associated with one gender than others? Researchers Martje Wijers and Anna Mihlic offer one possible explanation in their 2026 study of gender in translated children's books. They found that cultural stereotypes and a character's individuality can influence whether translators assign it a masculine or feminine identity (84–99). This could help explain why familiar animals, like the clever fox or loyal dog, may come with established gender associations. Birds, on the other hand, may be more likely to be associated with femininity because they are often portrayed as gentle, small, or domestic. While our data cannot confirm why these associations exist, it suggests that the way we imagine different animals may influence how authors assign them gender.

This pattern also connects to a larger history of gender imbalance in children's literature. In their study of twentieth-century children's books, sociologist Janice McCabe and her colleagues found that male characters were especially overrepresented among animal protagonists (197–226). Researchers Jackie F. K. Lee and Andy C. O. Chin found a similar pattern in early reading books: while human characters were relatively balanced, animal characters were disproportionately male (52–61). Our findings build on this research by showing that the imbalance is not consistent across every species. Some animals are overwhelmingly referred to as "he," while others show a much stronger female presence. In other words, looking at animals as one category can hide important differences between them.
