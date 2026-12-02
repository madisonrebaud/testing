---

---
layout: default
title: About & Methodology
---

{% include navigation.html %}
<link rel="stylesheet" href="{{ '/assets/css/navigation.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/project.css' | relative_url }}">

# About the Project

## Our Mission

Paws for Perspective is a Digital Humanities project investigating
how animal characters are gendered in children's picture books.

We examine the language used to describe animals, particularly
the pronouns assigned to them, and explore how these patterns
vary across species and historical periods.

Our project is interested in a seemingly simple question:
why are some animals more likely to be described as "he,"
while others are more frequently described as "she" or "it"?

By combining data analysis, visualization, and critical
interpretation, we investigate how language can reflect
broader cultural assumptions about gender.

Our goal is not simply to count animal characters, but to
consider what those counts reveal, what they leave out,
and how digital methods can help us ask new questions
about familiar stories.

---

# Project Methodology

Our project follows three interconnected levels of
Digital Humanities research: **Sources, Processing, and
Presentation.**

Each level involves decisions that influence the final
research. These decisions are not neutral. The sources we
select, the categories we create, and the ways we visualize
our findings all shape what our audience is able to see.

## 1. Sources: Where Does Our Data Come From?

Our primary source is *Bears Will Be Boys*, a project by
The Pudding that investigates gender representation among
animal characters in children's picture books.

We use two datasets from the project:

- `kids-book-animals.csv`: Records of animal characters
  appearing in children's books, including book information,
  animal species, pronouns, publication dates, and publisher
  information.
- `survey-animal-stories.csv`: Survey responses collected
  from participants asked to imagine and complete stories
  involving animal characters.

The book dataset contains 841 animal-character records
associated with approximately 284 unique books. The
publication dates represented in the dataset range from
1697 to 2023.

The original project drew on popular children's books and
resources including Goodreads, the New York Times
Children's Picture Book Bestseller List, and Miami
University's Children's Book Database.

We selected these sources because they allow us to examine
both the language used in published literature and the
assumptions people make when imagining animals themselves.

However, the dataset represents a particular selection of
English-language children's literature rather than every
children's book ever published. Its emphasis on popular
books also means that less widely circulated and
independently published works may be underrepresented.

## 2. Processing: How Did We Work With the Data?

After identifying our sources, we organized and transformed
the information to make comparisons possible.

### Organizing animal characters

We examined the pronouns associated with animal characters
and organized them into three broad categories:

- He/him
- She/her
- Gender-neutral or other pronouns, including it and they

We then compared these categories across different animal
species and publication periods.

This allowed us to examine whether certain animals were
consistently associated with particular pronouns and whether
the distribution changed over time.

### Creating additional categories

The original dataset does not include every variable
necessary for our research questions.

To explore whether animal characteristics might relate
to gender representation, we developed additional
classifications for animal groups.

These included:

- Predator
- Prey / herbivore
- Omnivore / scavenger

We also developed size classifications for the animals.

These categories were assigned through our own research
and judgment rather than taken directly from the original
dataset.

As a result, they should be understood as analytical
interpretations rather than objective or universally
accepted biological classifications.

### Geographic processing

We also developed an additional dataset containing
information about publishing imprints and their
headquarters.

This involved connecting 117 publishing imprints with
their associated headquarters locations and geographic
coordinates.

We used these records to create a spatial visualization
examining where the publishers represented in our dataset
are geographically concentrated.

This was an additional research decision made by our team.
The original animal-character dataset does not directly
contain all of this geographic information.

### Data limitations

Throughout processing, we had to make decisions about
missing information, inconsistent categories, and the
interpretation of ambiguous records.

We recognize that every additional classification introduces
assumptions. For this reason, we distinguish between
information directly included in the original dataset and
categories developed by our team.

For a more detailed examination of these limitations,
see our [Data Critique](../datacritique.html).

## 3. Presentation: How Do We Communicate Our Findings?

The final level of our project concerns how we present
our research to an audience.

Rather than presenting our findings as a collection of
unconnected charts, we use a website to integrate our
data, visualizations, and written interpretation into
a broader narrative.

We use several digital tools and methods:

**Tableau**

We use Tableau to create interactive visualizations
that help readers explore gender representation across
species, categories, and other variables.

**Palladio and network visualization**

We use network visualization to illustrate relationships
between animal species and the pronouns associated with
them.

**Spatial visualization**

We map publishing headquarters to examine the geographic
concentration of publishing imprints represented in
our research.

**HTML, CSS, and GitHub Pages**

We use HTML and CSS to structure and style the website,
while GitHub Pages provides the platform through which
our project is publicly accessible.

These presentation choices allow readers to engage
with the data directly while also providing written
interpretation and critical context.

We believe that an effective Digital Humanities project
should not simply make information available. It should
help readers understand why the information matters.

---

# Meet the Team

Our project was developed collaboratively, with each
team member contributing to different aspects of the
research, analysis, and website.

## Olive

**Project Manager**

Olive is a Statistics & Data Science major with a Film
minor (2029). She is from Canada and enjoys sewing.

Her primary role is coordinating the project, organizing
team responsibilities, and overseeing the overall
research process.

## Spoorthi

**Data Specialist**

Spoorthi is a second-year Statistics and Data Science
major with a Data Science Engineering minor. She is
from Charlotte, North Carolina, and loves kombucha.

Her primary role is working with the dataset and
supporting the data organization and analytical process.

## Anika

**Data Visualization Specialist**

Anika is a third-year Statistics and Data Science major
with a History minor. She is from San Jose, California.

Her primary role is developing the visualizations
that communicate the project's findings.

## Madison

**Web Designer**

Madison is a third-year Art History major with a French
minor. She is from San Francisco, California, and
enjoys getting lost in museums.

Her primary role is contributing to the visual design
and presentation of the website.

## Murad

**Content Developer**

Murad is a second-year Digital Humanities major from
Stockton, California. He enjoys exploring fashion,
music, and entrepreneurship, and hopes to start his
own creative business someday.

His primary role is developing and organizing the
written content that supports the project's argument.

## Vivienne

**Editor**

Vivienne is a Sociology major with a Public Affairs
minor. She is from Santa Clarita, California, and
has been dancing since she was five.

Her primary role is reviewing and editing the project's
written content for clarity, consistency, and quality.

---

# GenAI Use Disclosure

Transparency about the use of generative artificial
intelligence is important to our research process.

**[Complete this section based on the tools actually used
by your team.]**

If generative AI tools were used, identify:

- The name of each tool.
- Which parts of the project it assisted with.
- Whether it was used for brainstorming, coding, data
  organization, writing, or another purpose.
- How the team reviewed, fact-checked, and revised
  its output.

AI-generated material was not treated as an independent
source of evidence. Research claims, statistics, citations,
and interpretations must be checked against the original
sources and the team's own analysis.

If no generative AI tools were used, replace this section
with a statement confirming that.

---

# Acknowledgments

We would like to thank our instructor and teaching
assistants in Digital Humanities 101 for their guidance
throughout the quarter.

We are also grateful to The Pudding and Polygraph for
making their research and datasets available to the public.

Finally, we would like to acknowledge the researchers,
writers, and scholars whose work informed our understanding
of gender representation in children's literature.

**[Add the names of your instructor, teaching assistants,
and any additional individuals who directly assisted
your team.]**
