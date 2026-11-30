---
layout: page
permalink: /repositories/
title: repositories
title_pt: repositórios
description: Scientific software and code repositories related to my research.
description_pt: Softwares científicos e repositórios de código relacionados à minha pesquisa.
nav: true
nav_order: 4
---

{% for group in site.data.repositories.repository_groups %}

<h2>{% if group.title_pt %}<span class="lang-en">{{ group.title }}</span><span class="lang-pt">{{ group.title_pt }}</span>{% else %}{{ group.title }}{% endif %}</h2>

{% if group.description %}

<div class="lang-en">{{ group.description | markdownify }}</div>
{% if group.description_pt %}
<div class="lang-pt">{{ group.description_pt | markdownify }}</div>
{% else %}
<div class="lang-pt">{{ group.description | markdownify }}</div>
{% endif %}
{% endif %}

{% if group.people %}

<p>
  <strong>{% if group.people_label_pt %}<span class="lang-en">{{ group.people_label }}:</span><span class="lang-pt">{{ group.people_label_pt }}:</span>{% else %}{{ group.people_label }}:{% endif %}</strong>
  {% for person in group.people -%}
    <a href="{{ person.url }}">{{ person.name }}</a>{% unless forloop.last %}, {% endunless %}
  {%- endfor %}
</p>
{% endif %}

{% for repo in group.repositories %}

<div class="pb-3 mb-3 border-bottom">
  <h3 class="h5 mb-1">
    {% if repo.url %}
      <a href="{{ repo.url }}">{{ repo.name }}</a>
    {% else %}
      {{ repo.name }}
    {% endif %}
  </h3>

{% if repo.summary %}

<p class="mb-1">{% if repo.summary_pt %}<span class="lang-en">{{ repo.summary }}</span><span class="lang-pt">{{ repo.summary_pt }}</span>{% else %}{{ repo.summary }}{% endif %}</p>
{% endif %}

{% if repo.related_title %}

<p class="mb-1">
<strong><span class="lang-en">Related work:</span><span class="lang-pt">Trabalho relacionado:</span></strong>
<a href="{{ repo.related_url | relative_url }}">{{ repo.related_title }}</a>
</p>
{% endif %}

{% if repo.docs_url %}

<p class="mb-1"><a href="{{ repo.docs_url }}"><span class="lang-en">Documentation</span><span class="lang-pt">Documentação</span></a></p>
{% endif %}

{% if repo.status %}

<p class="mb-0"><strong>Status:</strong> {% if repo.status_pt %}<span class="lang-en">{{ repo.status }}</span><span class="lang-pt">{{ repo.status_pt }}</span>{% else %}{{ repo.status }}{% endif %}</p>
{% endif %}

</div>
{% endfor %}

{% endfor %}
