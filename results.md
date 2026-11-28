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

<iframe src="https://public.tableau.com/views/GenderRepresentationofAnimalCharactersbySpeciesinChildrensBooks/Sheet1?:showVizHome=no&amp;:embed=true" width="100%" height="650" style="border:none;" title="Gender Representation of Animal Characters by Species"></iframe>

*Figure 1: Gender Representation of Animal Characters by Species in Children's Books. Male characters dominate most species, particularly foxes (89.47%), dogs (80.49%), and elephants (78.95%). Birds are the only species where female characters outnumber male characters, at 51.35% compared to 43.24%. These findings suggest that gender representation varies by species, with male characters generally appearing more frequently than female characters.*


## Finding 2: Relationships Between Animal Species and Gender

This network visualization examines how different animal species are connected to gendered and gender-neutral pronouns in children's books. Unlike the first visualization, which compares percentages, this graph highlights the relationships between animal species and the pronouns used to describe them.

![Relationships Between Animal Species and Gender](images/Chart2.png)

*Figure 2: Relationships Between Animal Species and Gender in Children's Books. This network graph illustrates the connections between the ten most frequently represented animal species and three pronoun categories: "he/him," "she/her," and "it." Most species are connected to both male and female pronouns, while fewer are connected to the gender-neutral pronoun "it." The visualization highlights how gender-neutral representation is less widespread across species, reinforcing the broader pattern of gendered representation observed in Figure 1.*



## Finding 3: Geographic Distribution of Children's Book Publishers

This visualization examines the geographic distribution of publishing headquarters associated with the children's books in our dataset. By mapping publisher headquarters across different cities, we can identify where publishing activity is concentrated and explore how the geographic organization of the publishing industry may influence which stories are produced and circulated.

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Digital Humanities Final Project</title>

  <!-- Step 1: Load Tableau Embedding API v3 Library -->
  <script type="module" src="https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js"></script>
</head>
<body>

  <header>
    <h1>Global Distribution of Children's Book Publisher HQs</h1>
  </header>

  <main>
    <!-- Step 2: Interactive Tableau Map Web Component -->
    <tableau-viz id="publisherMap"
      src="https://public.tableau.com:9443/views/GlobalDistributionofChildrensBookPublisherHeadquarters/HQMap?:language=en-US&publish=yes"
      toolbar="bottom"
      hide-tabs>
    </tableau-viz>
  </main>

</body>
</html>


*Figure 3: Global Distribution of Children's Book Publisher Headquarters. This map visualizes the geographic distribution of 117 publishing imprints across 17 cities. New York City accounts for the largest share, representing 69.2% (81 out of 117) of the publishing imprints and 80.0% of the catalog volume analyzed in the mapping assessment. London follows with 8.5% of imprints. Together, these two cities account for approximately 77.7% of the publishing imprints, highlighting the concentration of publishing headquarters in major Western cities.*
