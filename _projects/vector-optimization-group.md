---
layout: page
title: Vector Optimization Group
description: An open source Julia initiative for vector and multiobjective optimization.
description_pt: Uma iniciativa open source em Julia para otimização vetorial e multiobjetivo.
img: assets/img/KW2image.jpg
importance: 1
category: work
featured: true
search: true
---

<div class="lang-en" markdown="1">

<div class="row align-items-start">
   <div class="col-md-6 mb-3">
    {% include figure.liquid loading="eager" path="assets/img/KW2image.jpg" alt="Illustration of an objective space for a multiobjective optimization problem KW2" caption="Illustration of an objective space for a multiobjective optimization problem KW2." class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-md-6">
    <p>
      The <a href="https://github.com/VectorOptimizationGroup"><strong>Vector Optimization Group</strong></a> is an early-stage GitHub organization dedicated to open source Julia software for vector and multiobjective optimization. It provides a space for hosting packages, organizing code, and, over time, attracting contributions from colleagues interested in developing Julia tools for multiobjective optimization.
    </p>
  </div>
</div>

## Motivation

Several mature tools for multiobjective optimization are available in languages such as Python and MATLAB. The corresponding Julia ecosystem is still more limited. The Vector Optimization Group was created as an attempt to help fill this gap while supporting the gradual development of reusable and openly available software.

The first idea was to integrate vector optimization problems into established Julia ecosystems such as [JuliaSmoothOptimizers](https://github.com/JuliaSmoothOptimizers) or [JuMP](https://jump.dev/). In particular, general collections such as [OptimizationProblems.jl](https://github.com/JuliaSmoothOptimizers/OptimizationProblems.jl) seemed like natural candidates for hosting multiobjective test problems. However, their current infrastructure relies heavily on the [NLPModels.jl](https://github.com/JuliaSmoothOptimizers/NLPModels.jl) API, which is designed for scalar optimization problems and does not directly support multiple objectives. This limitation motivated a separate structure for organizing problems, solvers, and evaluation metrics for multiobjective optimization.

JuMP deserves separate consideration. Its ecosystem already provides a well-designed structure for multiobjective models and solvers. In particular, [MultiObjectiveAlgorithms.jl](https://github.com/jump-dev/MultiObjectiveAlgorithms.jl) implements several algorithms for multiobjective optimization, together with support for multiple solutions and related information such as ideal points. These methods are valuable, but they generally follow techniques that are different from the direct vector-optimization methods considered in this project. JuMP's support has also continued to evolve: although practical support for nonlinear multiobjective models has historically been more limited than support for linear models, the current MathOptInterface documentation includes a [`VectorNonlinearFunction`](https://jump.dev/JuMP.jl/stable/moi/reference/standard_form/#MathOptInterface.VectorNonlinearFunction) representation. The applicability of each solver still depends on the problem class and algorithm. Given this current support, one of the next objectives of the Vector Optimization Group is to express selected multiobjective problems using the JuMP/MathOptInterface structure and develop a compatibility interface for the group's packages. In the longer term, the goal is to support interfaces compatible with both the JuMP/MathOptInterface ecosystem and the JuliaSmoothOptimizers/NLPModels ecosystem.

## Packages

The organization develops complementary tools for benchmark problems, line searches, solvers, and experimental evaluation.

### MultiObjectiveProblems.jl

[MultiObjectiveProblems.jl](https://github.com/VectorOptimizationGroup/MultiObjectiveProblems.jl), previously named MOProblems.jl, is a curated library of benchmark problems for multiobjective optimization. It provides a consistent evaluation API, analytical derivatives for supported problems, and metadata-based catalog queries. The package is now registered in Julia's General registry and can be installed by name:

```julia
import Pkg
Pkg.add("MultiObjectiveProblems")
```

The [documentation](https://vectoroptimizationgroup.github.io/MultiObjectiveProblems.jl/stable/) includes mathematical formulations, usage examples, an API reference, and bibliographic sources.

### MultiObjectiveLineSearches.jl

[MultiObjectiveLineSearches.jl](https://github.com/VectorOptimizationGroup/MultiObjectiveLineSearches.jl) provides reusable line searches for multiobjective optimization. Its current method, `BackTracking`, uses an Armijo-type sufficient decrease condition on all objectives, with safeguarded quadratic interpolation.

I developed this independent package by refactoring the line-search implementation previously included in MOSolvers.jl. I describe the refactoring and the use of AI coding tools in a [research update]({% link _posts/2026-10-17-julia-packages-for-multiobjective-optimization.md %}). Its [documentation](https://vectoroptimizationgroup.github.io/MultiObjectiveLineSearches.jl/dev/) covers usage, mathematical formulations, the API, and literature references.

The package is public but is not yet registered in General. It can be installed directly from GitHub:

```julia
import Pkg
Pkg.add(url = "https://github.com/VectorOptimizationGroup/MultiObjectiveLineSearches.jl")
```

### MultiObjectiveMetrics.jl

[MultiObjectiveMetrics.jl](https://github.com/VectorOptimizationGroup/MultiObjectiveMetrics.jl) provides performance indicators for multiobjective optimization — Purity, Γ-spread, Δ-spread, Covering, and exact hypervolume — built on dominance with an explicit tolerance. Its [documentation](https://vectoroptimizationgroup.github.io/MultiObjectiveMetrics.jl/dev/) covers mathematical definitions, edge-case conventions, performance profiles, and the API reference.

The package is public and can be installed directly from GitHub:

```julia
import Pkg
Pkg.add(url = "https://github.com/VectorOptimizationGroup/MultiObjectiveMetrics.jl")
```

### Solvers

- [MOSolvers.jl](https://github.com/VectorOptimizationGroup/MOSolvers.jl): solvers for multiobjective optimization.

## People

The Vector Optimization Group was co-founded by [Danilo R. Souza](https://github.com/Souza-DR), [L. F. Prudente](https://github.com/lfprudente), and [Pedro Assuncao Filho](https://github.com/pedroassuncaofilho).

</div>

<div class="lang-pt" markdown="1">

<div class="row align-items-start">
   <div class="col-md-6 mb-3">
    {% include figure.liquid loading="eager" path="assets/img/KW2image.jpg" alt="Ilustração do espaço de objetivos para um problema de otimização multiobjetivo KW2" caption="Ilustração do espaço de objetivos para um problema de otimização multiobjetivo KW2." class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-md-6">
    <p>
      O <a href="https://github.com/VectorOptimizationGroup"><strong>Vector Optimization Group</strong></a> é uma organização no GitHub dedicada a softwares open source em Julia para otimização vetorial e multiobjetivo. Seu objetivo é oferecer um espaço para hospedar pacotes, organizar códigos e, ao longo do tempo, atrair contribuições de colegas interessados no desenvolvimento de ferramentas em Julia para otimização multiobjetivo.
    </p>
  </div>
</div>

## Motivação

Diversas ferramentas maduras para otimização multiobjetivo estão disponíveis em linguagens como Python e MATLAB. O ecossistema correspondente em Julia ainda é mais limitado. O Vector Optimization Group foi criado com o intuito de ajudar a preencher essa lacuna, apoiando o desenvolvimento gradual de softwares reutilizáveis e abertos.

A primeira ideia foi integrar problemas de otimização vetorial em ecossistemas Julia já consolidados, como o [JuliaSmoothOptimizers](https://github.com/JuliaSmoothOptimizers) ou o [JuMP](https://jump.dev/). Em particular, coleções gerais como o [OptimizationProblems.jl](https://github.com/JuliaSmoothOptimizers/OptimizationProblems.jl) pareciam candidatas naturais para hospedar problemas de teste multiobjetivo. No entanto, sua infraestrutura atual depende fortemente da API do [NLPModels.jl](https://github.com/JuliaSmoothOptimizers/NLPModels.jl), que foi projetada para problemas de otimização escalar e não suporta diretamente múltiplos objetivos. Essa limitação motivou a criação de uma estrutura própria para organizar problemas, solvers e métricas de avaliação para otimização multiobjetivo.

O JuMP merece uma consideração à parte. Seu ecossistema já oferece uma estrutura bem projetada para modelos e solvers multiobjetivo. Em particular, o [MultiObjectiveAlgorithms.jl](https://github.com/jump-dev/MultiObjectiveAlgorithms.jl) implementa diversos algoritmos para otimização multiobjetivo, com suporte a múltiplas soluções e informações relacionadas, como pontos ideais. Esses métodos são valiosos, mas geralmente seguem técnicas distintas dos métodos diretos de otimização vetorial considerados neste projeto. O suporte do JuMP também tem evoluído continuamente: embora o suporte prático a modelos multiobjetivo não lineares tenha sido historicamente mais restrito do que para modelos lineares, a documentação atual do MathOptInterface inclui a representação [`VectorNonlinearFunction`](https://jump.dev/JuMP.jl/stable/moi/reference/standard_form/#MathOptInterface.VectorNonlinearFunction). A aplicabilidade de cada solver ainda depende da classe do problema e do algoritmo. Diante desse suporte atual, um dos próximos objetivos do Vector Optimization Group é expressar problemas multiobjetivo selecionados utilizando a estrutura JuMP/MathOptInterface e desenvolver uma interface de compatibilidade para os pacotes do grupo. No longo prazo, a meta é oferecer interfaces compatíveis tanto com o ecossistema JuMP/MathOptInterface quanto com o ecossistema JuliaSmoothOptimizers/NLPModels.

## Pacotes

A organização desenvolve ferramentas complementares para problemas de benchmark, buscas lineares, solvers e avaliação experimental.

### MultiObjectiveProblems.jl

O [MultiObjectiveProblems.jl](https://github.com/VectorOptimizationGroup/MultiObjectiveProblems.jl), anteriormente chamado MOProblems.jl, é uma biblioteca curada de problemas de benchmark para otimização multiobjetivo. Ele fornece uma API de avaliação consistente, derivadas analíticas para problemas suportados e consultas ao catálogo baseadas em metadados. O pacote já está registrado no repositório General da linguagem Julia e pode ser instalado pelo nome:

```julia
import Pkg
Pkg.add("MultiObjectiveProblems")
```

A [documentação](https://vectoroptimizationgroup.github.io/MultiObjectiveProblems.jl/stable/) inclui formulações matemáticas, exemplos de uso, referência da API e fontes bibliográficas.

### MultiObjectiveLineSearches.jl

O [MultiObjectiveLineSearches.jl](https://github.com/VectorOptimizationGroup/MultiObjectiveLineSearches.jl) fornece buscas lineares reutilizáveis para otimização multiobjetivo. Seu método atual, `BackTracking`, utiliza uma condição de decréscimo suficiente do tipo Armijo em todos os objetivos, com interpolação quadrática salvaguardada.

Desenvolvi este pacote independente refatorando a implementação de busca linear que antes fazia parte do MOSolvers.jl. Descrevo essa refatoração e o uso de ferramentas de IA em uma [postagem no blog]({% link _posts/2026-10-17-julia-packages-for-multiobjective-optimization.md %}). Sua [documentação](https://vectoroptimizationgroup.github.io/MultiObjectiveLineSearches.jl/dev/) aborda o uso, as formulações matemáticas, a API e as referências da literatura.

O pacote é público, mas ainda não está registrado no General. Ele pode ser instalado diretamente a partir do GitHub:

```julia
import Pkg
Pkg.add(url = "https://github.com/VectorOptimizationGroup/MultiObjectiveLineSearches.jl")
```

### MultiObjectiveMetrics.jl

O [MultiObjectiveMetrics.jl](https://github.com/VectorOptimizationGroup/MultiObjectiveMetrics.jl) fornece indicadores de desempenho para otimização multiobjetivo — Purity, Γ-spread, Δ-spread, Covering e hipervolume exato — baseados em dominância com tolerância explícita. Sua [documentação](https://vectoroptimizationgroup.github.io/MultiObjectiveMetrics.jl/dev/) apresenta definições matemáticas, convenções para casos extremos, perfis de desempenho (performance profiles) e a referência da API.

O pacote é público e pode ser instalado diretamente a partir do GitHub:

```julia
import Pkg
Pkg.add(url = "https://github.com/VectorOptimizationGroup/MultiObjectiveMetrics.jl")
```

### Solvers

- [MOSolvers.jl](https://github.com/VectorOptimizationGroup/MOSolvers.jl): solvers para otimização multiobjetivo.

## Pessoas

O Vector Optimization Group foi cofundado por [Danilo R. Souza](https://github.com/Souza-DR), [L. F. Prudente](https://github.com/lfprudente) e [Pedro Assuncao Filho](https://github.com/pedroassuncaofilho).

</div>
