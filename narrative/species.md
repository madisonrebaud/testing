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
**The male default appears across most animal species. **

Across the ten most frequently represented species, he/him is more common than she/her for nine of them. The imbalance is especially pronounced among foxes (89.47% he/him), dogs (80.49%), and elephants (78.95%). Birds are the exception: 51.35% of bird characters are referred to with she/her, compared with 43.24% referred to with he/him.

This suggests that the male default is widespread, but not universal. Rather than treating all animal characters as one group, comparing individual species reveals where the imbalance is strongest and where it begins to break down.

**Birds stand apart from other animal groups.**

When we combine individual species into broader animal classes, birds remain the closest to an even distribution of pronouns. Fish and marine mammals, land mammals, insects and invertebrates, and reptiles, amphibians, and dinosaurs all show a stronger preference for he/him.

The pattern suggests that pronoun representation differs across animal classes, although the categories do not explain why those differences exist. Birds are particularly interesting because they are the only one of the ten most frequent species in which she/her outnumbers he/him.

**Size does not appear to explain much of the variation.**

Unlike species and animal class, size shows relatively little variation in pronoun representation. He/him remains the most common pronoun across tiny, small, medium, and large animals. Although medium-sized animals have a slightly higher he/him share, the differences between size categories are not statistically significant in our analysis (p = 0.12).

This suggests that an animal's size alone does not explain how authors assign pronouns to it.

**Gender-neutral pronouns are uncommon.**

Across the species and categories we examine, it is consistently the least-used pronoun. Even when an animal's gender may not be obvious, authors generally choose he/him or she/her rather than a gender-neutral alternative.

This is important because it suggests that animal characters are rarely left linguistically ungendered. Instead, authors often make a gender choice, and that choice tends to favor he/him.

## Interpretation

He/him remains the dominant pronoun across nearly every animal category we examine. Even though birds offer an exception, the broader pattern suggests that children's books frequently assign gender to animal characters in ways that favor masculine pronouns.

Researchers have identified a similar tendency in how people interpret animals whose gender is not explicitly established. In their study of what they call the "Animal = Male Hypothesis," Jennifer Lambdin and her coauthors found that both children and adults were more likely to assume that gender-neutral stuffed animals were male (471–82). This suggests that the male imbalance in children's books may reflect more than the decisions individual authors make. Readers may already approach unfamiliar or ungendered animals with an expectation that they are male.

Other research suggests that this assumption can carry into the experience of reading. In their study of picture-book characters, Judy DeLoache and her coauthors found that mothers frequently referred to gender-neutral bears as boys (163–78). Jennifer Lindsay similarly found that people tended to interpret visually neutral characters in children's books as male, even when their illustrations did not provide clear gender information (119–43). Together, these studies offer one possible explanation for our findings: when a character's gender is ambiguous, both authors and readers may be more likely to default to masculine pronouns.

This tendency is especially important because animal characters are often treated as separate from human gender representation. However, research suggests that the imbalance can be even greater among animal characters. Sociologist Janice McCabe and her colleagues found that male characters were particularly overrepresented among animal protagonists in twentieth-century children's books (197–226). Jackie F. K. Lee and Andy C. O. Chin also found that while human characters in early readers were relatively balanced, animal characters were disproportionately male (52–61). Our findings build on this scholarship by showing that the imbalance is not identical across every species. Foxes, dogs, and elephants are especially male-dominated, while birds show a different pattern.

Why might birds be different? One possibility is that cultural associations surrounding particular animals influence how readers and authors imagine them. Martje Wijers and Anna Mihlic found that cultural stereotypes and a character's individuality can influence gender assignment in translated children's literature (84–99). Familiar ideas about animals may therefore shape the pronouns used to describe them. Birds, for example, may be associated with feminine qualities in some stories, while other species may be more commonly imagined as masculine. These are possible explanations rather than conclusions we can draw directly from our dataset: our analysis records pronouns, not the cultural associations or authorial intentions behind them.

The distinction between being assigned a gender and being represented equitably also matters. A greater share of she/her pronouns does not necessarily mean that female characters are portrayed as independent, complex, or free from traditional stereotypes. Likewise, our figures cannot tell us whether characters are given different personalities, activities, or narrative importance based on their gender. They show us who gets called "he," "she," or "it," but not the full stories those characters inhabit.

Taken together, our findings suggest that the male default is widespread in children's animal literature, but its strength depends on the species being represented. The pattern becomes less pronounced among birds and changes very little across size categories. Looking at these differences helps us move beyond simply counting male and female characters to ask a larger question: why do some animals seem to come with a gender already attached?
