---
layout: default
title: Data critique
---

# Data critique

A “she/her” entry for Duck in *Little Bear* tells us that the story identifies Duck as female. It does not record who made the birthday soup, how Duck was drawn, or whether a child remembered her afterward. Those differences shaped how we read the files behind this project.

## What the records contain

In Walsh’s book file, one row is an appearance of an animal character in a particular book. The 841 rows have 284 distinct Goodreads links and publication years from 1697 to 2023. Fields identify the animal and its broader group, coded label, title, author, publication information, publisher, ISBN, description, cover link, and Goodreads ratings and reviews. The released labels are “he/him” (556), “she/her” (263), and “it” (22). These counts describe appearances. One recurring character can enter the file through several books.

The survey file contains 1,327 short stories, each with a prompt animal, the response text, and a pronoun field. Respondents could supply their age and gender. The dataset distinguishes “he,” “she,” “it,” “they,” and a missing pronoun. A missing value can mean that somebody wrote a complete story using the animal’s name throughout. The two files therefore encode different kinds of absence. [Walsh’s data and documentation](https://github.com/the-pudding/kids-book-animals/tree/main/static/assets/data).

## Which books and readers become visible?

The original researchers looked for popular English-language picture books featuring at least one anthropomorphized animal important to the story. Goodreads visibility, bestseller lists, and a children’s book database helped determine which works were considered. Recent rating counts then helped choose books within each period. Anthologies and animals mentioned only as groups were excluded. A once-popular book that lost its readership could disappear from a historical comparison, while a classic that continues to circulate may contribute several familiar characters.

Goodreads counts tell us about activity on one platform. They do not measure sales, how many children heard a story, or which books educators selected for a classroom. Likewise, volunteers who saw The Pudding’s survey online cannot stand in for all readers. Respondents received an animal prompt, but they chose whether to volunteer and whether to give demographic information. A random prompt does not make the participants a random sample.

## What the categories make visible

The researchers used textual evidence such as honorifics and family terms as well as pronouns. They avoided assigning a gender from a bow, a name, or an illustration alone. The downloadable book file retains particular kinds of textual identification. Characters known only by name can disappear from the count altogether. The 22 “it” records consequently measure one way of referring to animals. They cannot measure all characters readers might understand as neutral or nonbinary.

The dataset’s ontology determines what can be counted as an animal group, a character, or a gendered appearance. A bird named only as “the bird” may elude our pronoun analysis. A duck who has one line and a bear who carries the entire story each contribute one appearance if they meet the inclusion criteria. Repeated across books, these choices make some kinds of representation easy to compare and leave differences in narrative importance largely invisible. As [D’Ignazio and Klein](references.html#dignazio-klein) argue, examining who or what disappears from data is part of interpreting the result.

Classification can also change a specific finding. The Pudding’s published species comparison removes repeat appearances and applies a minimum-book threshold. Our character-level count retains repeat appearances. In our full file, cats have 28 “he/him,” 26 “she/her,” and three “it” entries. A difference between our results and a result in the original essay can arise from counting different things ([Walsh](references.html#walsh)).

## What changed during our analysis

Building the species chart made us look more carefully at the size of each group. A single character means more in a group of 19 fox appearances than in 95 bear appearances. Characters can also come from the same book or series. The historical figures describe this collection, and the role and size comparisons depend on classifications our team added. The workbook does not record what a fox actually does in a story.

The book file lacks 38 ISBN values, 33 entries in the decade field, and 11 full publication dates. Publication year is available throughout, which is why we used it for the historical figure and Goodreads links for the book-level count. Mapping publisher names introduced another choice. Using headquarters as our location makes institutional concentration visible while telling us little about where a book was written, read, or set.

The dataset can support comparisons across animal groups, periods, and writing contexts. Questions about why an author chose a label, how a child interpreted a drawing, or whether female characters had authority in a scene call for different evidence. Our [conclusion](narrative/conclusion.html) returns to one such scene.
