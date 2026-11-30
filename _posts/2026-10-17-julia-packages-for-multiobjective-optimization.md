---
layout: post
published: true
title: Reusable Julia packages for multiobjective problems and line searches
title_pt: Pacotes Julia reutilizáveis para problemas multiobjetivo e buscas lineares
date: 2026-10-17
description: Registering MultiObjectiveProblems.jl and extracting MultiObjectiveLineSearches.jl from research code.
description_pt: Registrando o MultiObjectiveProblems.jl e extraindo o MultiObjectiveLineSearches.jl a partir de códigos de pesquisa.
tags: julia multiobjective-optimization scientific-software
categories: research
related_posts: false
---

<div class="lang-en" markdown="1">

Two recent developments in my work with the [Vector Optimization Group]({% link _projects/vector-optimization-group.md %}) make our Julia tools for multiobjective optimization easier to access and reuse: the registration of MultiObjectiveProblems.jl and the release of MultiObjectiveLineSearches.jl as an independent package.

## Benchmark problems available through General

[MultiObjectiveProblems.jl](https://github.com/VectorOptimizationGroup/MultiObjectiveProblems.jl), previously named MOProblems.jl, is now registered in Julia's General registry. Users can install it directly by name:

```julia
import Pkg
Pkg.add("MultiObjectiveProblems")
```

The package collects benchmark problems for multiobjective optimization behind a consistent evaluation API. It includes analytical derivatives for supported problems and catalog queries based on problem metadata. Its [documentation](https://vectoroptimizationgroup.github.io/MultiObjectiveProblems.jl/stable/) brings together usage examples, mathematical formulations, API details, and references.

For my research, this provides a common foundation for organizing numerical experiments and comparing methods on documented test problems.

## From solver code to a line-search package

The starting point for [MultiObjectiveLineSearches.jl](https://github.com/VectorOptimizationGroup/MultiObjectiveLineSearches.jl) was an existing line-search implementation in [MOSolvers.jl](https://github.com/VectorOptimizationGroup/MOSolvers.jl). I refactored that implementation into a separate package and developed dedicated documentation, with assistance from Claude Code and coding agents.

The motivation was to make this numerical component reusable across solver implementations. A line search takes a point and a search direction and seeks an acceptable step size. The currently available method, `BackTracking`, applies an Armijo-type sufficient decrease condition to all objectives and uses safeguarded quadratic interpolation.

The package is public but is not yet registered in General. Installation currently uses its GitHub URL:

```julia
import Pkg
Pkg.add(url = "https://github.com/VectorOptimizationGroup/MultiObjectiveLineSearches.jl")
```

The [documentation](https://vectoroptimizationgroup.github.io/MultiObjectiveLineSearches.jl/dev/) covers installation, usage, mathematical formulations with literature references, and the API.

## Building reusable research software

These packages address complementary parts of a numerical experiment: MultiObjectiveProblems.jl supplies benchmark problems, MultiObjectiveLineSearches.jl supplies step-size searches, and MOSolvers.jl provides optimization methods. Separating these responsibilities makes it possible to reuse and develop each component independently.

The use of AI coding tools was part of the refactoring and documentation process. The mathematical methods and the existing implementation supplied the starting point; the work focused on organizing that implementation as a package and documenting its interface and mathematical context.

</div>

<div class="lang-pt" markdown="1">

Dois desenvolvimentos recentes no meu trabalho com o [Vector Optimization Group]({% link _projects/vector-optimization-group.md %}) tornam nossas ferramentas em Julia para otimização multiobjetivo mais fáceis de acessar e reutilizar: o registro do MultiObjectiveProblems.jl e o lançamento do MultiObjectiveLineSearches.jl como um pacote independente.

## Problemas de benchmark disponíveis no registro General

O [MultiObjectiveProblems.jl](https://github.com/VectorOptimizationGroup/MultiObjectiveProblems.jl), anteriormente chamado MOProblems.jl, agora está registrado no repositório General da linguagem Julia. Os usuários podem instalá-lo diretamente pelo nome:

```julia
import Pkg
Pkg.add("MultiObjectiveProblems")
```

O pacote reúne problemas de benchmark para otimização multiobjetivo sob uma API de avaliação consistente. Ele inclui derivadas analíticas para os problemas suportados e consultas ao catálogo com base nos metadados dos problemas. Sua [documentação](https://vectoroptimizationgroup.github.io/MultiObjectiveProblems.jl/stable/) reúne exemplos de uso, formulações matemáticas, detalhes da API e referências.

Para a minha pesquisa, isso oferece uma base comum para organizar experimentos numéricos e comparar métodos em problemas de teste documentados.

## Do código de solvers para um pacote de buscas lineares

O ponto de partida para o [MultiObjectiveLineSearches.jl](https://github.com/VectorOptimizationGroup/MultiObjectiveLineSearches.jl) foi uma implementação de busca linear existente no [MOSolvers.jl](https://github.com/VectorOptimizationGroup/MOSolvers.jl). Refatorei essa implementação em um pacote separado e desenvolvi uma documentação dedicada, com o auxílio do Claude Code e de agentes de programação.

A motivação foi tornar esse componente numérico reutilizável entre diferentes implementações de solvers. Uma busca linear recebe um ponto e uma direção de busca e procura um tamanho de passo aceitável. O método atualmente disponível, `BackTracking`, aplica uma condição de decréscimo suficiente do tipo Armijo a todos os objetivos e utiliza interpolação quadrática salvaguardada.

O pacote é público, mas ainda não está registrado no General. A instalação atualmente é feita por meio de sua URL no GitHub:

```julia
import Pkg
Pkg.add(url = "https://github.com/VectorOptimizationGroup/MultiObjectiveLineSearches.jl")
```

A [documentação](https://vectoroptimizationgroup.github.io/MultiObjectiveLineSearches.jl/dev/) aborda instalação, uso, formulações matemáticas com referências da literatura e a API.

## Construindo software científico reutilizável

Esses pacotes atendem a partes complementares de um experimento numérico: o MultiObjectiveProblems.jl fornece os problemas de benchmark, o MultiObjectiveLineSearches.jl fornece as buscas de tamanho de passo e o MOSolvers.jl disponibiliza os métodos de otimização. Separar essas responsabilidades permite reutilizar e desenvolver cada componente de forma independente.

O uso de ferramentas de programação com IA fez parte do processo de refatoração e documentação. Os métodos matemáticos e a implementação já existente forneceram o ponto de partida; o trabalho concentrou-se em organizar essa implementação como um pacote e documentar sua interface e contexto matemático.

</div>
