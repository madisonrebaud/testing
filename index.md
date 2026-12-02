
---
layout: default
title: Home
---

{% include navigation.html %}
<link rel="stylesheet" href="{{ '/assets/css/navigation.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/project.css' | relative_url }}">

<div class="home-hero">

  <p class="eyebrow">A DIGITAL HUMANITIES RESEARCH PROJECT</p>

  <h1>PAWS FOR PERSPECTIVE</h1>

  <p class="hero-subtitle">
    Gender, Language, and Animal Representation in Children's Literature
  </p>

  <div class="hero-question">
    Is a bear a he or a she?
    <span>And who decides?</span>
  </div>

</div>

---

## The Gender Behind the Animal

From bears and rabbits to foxes and elephants, animal characters
have long occupied an important place in children's literature.
They become protagonists, friends, family members, and
adventurers. Yet beyond their stories and illustrations, these
characters carry another layer of meaning: gender.

Whether an animal is described as "he," "she," or "it" may seem
like a small linguistic decision. But these choices raise larger
questions about how gender is assigned, represented, and
understood.

**Paws for Perspective** investigates how animal characters
are gendered in children's picture books. By examining
pronoun usage across species and historical periods, we explore
the patterns and assumptions embedded in the language of
children's literature.

Our project also considers the relationship between the gender
authors assign to animal characters and the gender readers
themselves imagine.

---

## What Are We Asking?

<div class="question-card">
  <h3>01. Who gets to be a "he" or a "she"?</h3>
  How are masculine, feminine, and gender-neutral pronouns
  distributed among animal characters in children's books?
</div>

<div class="question-card">
  <h3>02. Does an animal's species matter?</h3>
  Are certain animals more likely to be portrayed as male or
  female? Do bears, birds, rabbits, and other species follow
  different patterns?
</div>

<div class="question-card">
  <h3>03. Does representation change over time?</h3>
  How does the gendering of animal characters vary across
  publication periods, and what might these patterns reveal
  about changing cultural assumptions?
</div>

<div class="question-card">
  <h3>04. Who decides an animal's gender?</h3>
  How do the pronouns used by authors compare with the
  assumptions readers make when imagining animal characters?
</div>

---

## What Does the Data Reveal?

Our analysis of 841 animal-character records identifies a
substantial imbalance in the pronouns used to describe
animals in the books represented in our dataset.

<div class="finding-grid">

  <div class="finding-card">
    <span class="finding-number">66%</span>
    <span class="finding-label">HE / HIM</span>
    <p>Approximately two-thirds of the animal-character
    records are associated with masculine pronouns.</p>
  </div>

  <div class="finding-card">
    <span class="finding-number">31%</span>
    <span class="finding-label">SHE / HER</span>
    <p>Female pronouns account for a substantially smaller
    share of the records.</p>
  </div>

  <div class="finding-card">
    <span class="finding-number">2.6%</span>
    <span class="finding-label">OTHER</span>
    <p>Only a small proportion of records fall outside the
    masculine and feminine categories.</p>
  </div>

</div>

These percentages are approximate and reflect the overall
distribution reported in our dataset. They describe the
characters included in our sample, not every animal character
in children's literature.

---

## Explore the Project

<div class="explore-grid">

  <div class="explore-card">
    <h3>The Narrative</h3>
    Follow our research, explore our findings, and discover
    how animal species, language, and publishing intersect.

    <p><a href="{{ '/narrative/index.html' | relative_url }}">
    Explore the Narrative →</a></p>
  </div>

  <div class="explore-card">
    <h3>About & Methodology</h3>
    Learn how we collected, processed, analyzed, and presented
    our data.

    <p><a href="{{ '/about.html' | relative_url }}">
    Learn About the Project →</a></p>
  </div>

  <div class="explore-card">
    <h3>Data Critique</h3>
    Understand the limitations, assumptions, and implications
    of the dataset.

    <p><a href="{{ '/datacritique.html' | relative_url }}">
    Examine the Data →</a></p>
  </div>

  <div class="explore-card">
    <h3>Bibliography</h3>
    Explore the scholarship and research that informed our work.

    <p><a href="{{ '/references.html' | relative_url }}">
    View Our Sources →</a></p>
  </div>

</div>

---

## Try It Yourself

Picture a bear in a children's story.

Which pronoun comes to mind first?

<div class="try-it">

  <div class="pronoun-buttons">
    <button type="button" data-pronoun="he">He</button>
    <button type="button" data-pronoun="she">She</button>
    <button type="button" data-pronoun="they">They</button>
    <button type="button" data-pronoun="it">It</button>
  </div>

  <p id="pronoun-result" aria-live="polite">
    Select a pronoun to reveal a question.
  </p>

</div>

<script>
document.querySelectorAll('.pronoun-buttons button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.pronoun-buttons button').forEach(function (b) {
      b.classList.remove('active');
    });

    btn.classList.add('active');

    document.getElementById('pronoun-result').textContent =
      'You chose "' + btn.dataset.pronoun +
      '". Why did that pronoun come to mind? Was it based on the story, the animal itself, or an assumption you already had?';
  });
});
</script>

---

<div class="closing-statement">
  <h2>Sometimes, the smallest words reveal the biggest assumptions.</h2>
  <p>Look closer. Think differently. Change your perspective.</p>
</div>
