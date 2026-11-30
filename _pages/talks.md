---
layout: page
permalink: /talks/
title: talks
title_pt: palestras
description: Talks, seminars, posters, and conference presentations.
description_pt: Palestras, seminários, pôsteres e apresentações em congressos.
nav: true
nav_order: 6
---

<!-- _pages/talks.md -->

<div class="publications">
  <h2 class="bibliography">2025</h2>

  <ol class="bibliography">
    <li>
      <div class="row">
        <div class="col-sm-3 col-md-2 mb-3 mb-sm-0">
          <a href="{{ '/assets/img/talks/JmatUFPI2025.jpg' | relative_url }}" target="_blank" rel="noopener">
            <img src="{{ '/assets/img/talks/JmatUFPI2025.jpg' | relative_url }}" alt="Group photo taken after the thematic session on optimization" class="img-fluid rounded z-depth-1" width="120">
          </a>
        </div>

        <div class="col-sm-9 col-md-10">
          <div class="title">
            <span class="lang-en">Multiobjective Optimization Strategies: A Comparative Analysis Focused on Direct Vector Methods</span>
            <span class="lang-pt">Estratégias de Otimização Multiobjetivo: Uma Análise Comparativa com Foco em Métodos Diretos Vetoriais</span>
          </div>

          <div class="author">
            <span class="lang-en">13th UFPI Mathematics Conference</span>
            <span class="lang-pt">XIII Jornada de Matemática da UFPI</span>
          </div>

          <div class="periodical">
            <span class="lang-en">Piauí, Brazil, September 24, 2025.</span>
            <span class="lang-pt">Piauí, Brasil, 24 de setembro de 2025.</span>
          </div>

          <div class="links">
            <a href="https://www.overleaf.com/read/spptgvmvstgb#566438" class="btn btn-sm z-depth-0" role="button">Slides</a>
            <a class="abstract btn btn-sm z-depth-0" role="button">ABS</a>
          </div>

          <div class="abstract hidden">
            <div class="lang-en">
              <p>Multiobjective optimization addresses complex problems in which multiple, often conflicting objectives must be considered simultaneously, and the main challenge is to find solutions that represent the best trade-off among them. This talk presents an overview of the main strategies for tackling such problems, organized into three distinct approaches.</p>
              <p>We discuss Scalarization Methods, which transform multiobjective problems into single-objective problems using techniques such as weighted sums, highlighting both their simplicity and the limitation of typically producing only one solution per run.</p>
              <p>In contrast, we explore Full-Front Approximation Methods, which aim to generate a set of trade-off solutions, or a Pareto front, often using evolutionary and genetic algorithms to provide a global view of possible optimal solutions in a single run.</p>
              <p>Finally, the main focus is on Direct Vector Optimization Methods, where the problem is handled directly in vector form, without the need for scalarization or population-based strategies. We present concepts such as the generalization of the gradient to a vector of objectives and the determination of descent directions that optimize simultaneously or identify the best local compromise, with examples including the Multiobjective Gradient Method and the Multiobjective Newton Method.</p>
            </div>
            <div class="lang-pt">
              <p>A otimização multiobjetivo aborda problemas complexos nos quais múltiplos objetivos, muitas vezes conflitantes, devem ser considerados simultaneamente, sendo o principal desafio encontrar soluções que representem o melhor compromisso (trade-off) entre eles. Esta palestra apresenta uma visão geral das principais estratégias para tratar tais problemas, organizadas em três abordagens distintas.</p>
              <p>Discutimos os Métodos de Escalarização, que transformam problemas multiobjetivo em problemas de objetivo único utilizando técnicas como somas ponderadas, destacando tanto sua simplicidade quanto a limitação de normalmente produzirem apenas uma solução por execução.</p>
              <p>Em contraste, exploramos os Métodos de Aproximação Completa da Fronteira, que buscam gerar um conjunto de soluções de compromisso — a fronteira de Pareto — frequentemente utilizando algoritmos evolutivos e genéticos para fornecer uma visão global das possíveis soluções ótimas em uma única execução.</p>
              <p>Por fim, o foco principal recai sobre os Métodos Diretos de Otimização Vetorial, nos quais o problema é tratado diretamente em sua forma vetorial, sem a necessidade de escalarização ou estratégias populacionais. Apresentamos conceitos como a generalização do gradiente para um vetor de objetivos e a determinação de direções de descida que otimizam simultaneamente ou identificam o melhor compromisso local, com exemplos que incluem o Método do Gradiente Multiobjetivo e o Método de Newton Multiobjetivo.</p>
            </div>
          </div>
        </div>
      </div>
    </li>

    <li>
      <div class="row">
        <div class="col-sm-3 col-md-2 mb-3 mb-sm-0">
          <a href="https://www.ruder.io/optimizing-gradient-descent/#visualizationofalgorithms" target="_blank" rel="noopener">
            <img src="{{ '/assets/img/talks/contours_evaluation_optimizers.gif' | relative_url }}" alt="Contour plot comparing stochastic optimization methods" class="img-fluid rounded z-depth-1" width="120">
          </a>
        </div>

        <div class="col-sm-9 col-md-10">
          <div class="title">
            <span class="lang-en">Stochastic Optimization Methods</span>
            <span class="lang-pt">Métodos de Otimização Estocástica</span>
          </div>

          <div class="author">
            <span class="lang-en">Continuous Optimization Seminar - IMECC/UNICAMP</span>
            <span class="lang-pt">Seminário de Otimização Contínua - IMECC/UNICAMP</span>
          </div>

          <div class="periodical">
            <span class="lang-en">Campinas, Brazil, April 14, 2025.</span>
            <span class="lang-pt">Campinas, Brasil, 14 de abril de 2025.</span>
          </div>

          <div class="links">
            <a href="https://www.overleaf.com/read/srrnsynybcmj#7dbfb3" class="btn btn-sm z-depth-0" role="button">Slides</a>
            <a class="abstract btn btn-sm z-depth-0" role="button">ABS</a>
          </div>

          <div class="abstract hidden">
            <p class="lang-en">We will address the fundamentals and recent advances in stochastic optimization methods, essential techniques for large-scale problems. Starting from basic Stochastic Gradient Descent (SGD), we will explore its advanced variants such as Momentum, Nesterov Accelerated Gradient, and adaptive methods (Adagrad, RMSProp, and Adam). We will discuss efficient strategies for mini-batch selection and provide practical guidelines for implementation and choosing the appropriate method for different applications.</p>
            <p class="lang-pt">Abordaremos os fundamentos e avanços recentes em métodos de otimização estocástica, técnicas essenciais para problemas de grande porte. Partindo do método básico de Descida do Gradiente Estocástico (SGD), exploraremos suas variantes avançadas, como Momentum, Gradiente Acelerado de Nesterov e métodos adaptativos (Adagrad, RMSProp e Adam). Discutiremos estratégias eficientes para seleção de mini-batches e forneceremos diretrizes práticas para implementação e escolha do método adequado para diferentes aplicações.</p>
          </div>
        </div>
      </div>
    </li>

  </ol>

  <h2 class="bibliography">2023</h2>

  <ol class="bibliography">
    <li>
      <div class="row">
        <div class="col-sm-3 col-md-2 mb-3 mb-sm-0">
          <a href="{{ '/assets/img/talks/voronoi-1.jpg' | relative_url }}" target="_blank" rel="noopener">
            <img src="{{ '/assets/img/talks/voronoi-1.jpg' | relative_url }}" alt="Voronoi diagram used in an electrical impedance tomography reconstruction" class="img-fluid rounded z-depth-1" width="120">
          </a>
        </div>

        <div class="col-sm-9 col-md-10">
          <div class="title">
            <span class="lang-en">Reconstruction of Voronoi Diagrams in Electrical Impedance Tomography</span>
            <span class="lang-pt">Reconstrução de Diagramas de Voronoi em Tomografia por Impedância Elétrica</span>
          </div>

          <div class="author">
            <span class="lang-en">1st USP Postdoctoral Congress</span>
            <span class="lang-pt">1º Congresso de Pós-Doutorandos da USP</span>
          </div>

          <div class="periodical">
            <span class="lang-en">São Paulo, Brazil, October 17, 2023.</span>
            <span class="lang-pt">São Paulo, Brasil, 17 de outubro de 2023.</span>
          </div>

          <div class="links">
            <a href="https://drive.google.com/file/d/1ROyoOJb6kYS6QKzCMx0Ohb1JutW2yEM_/view?usp=sharing" class="btn btn-sm z-depth-0" role="button">
              <span class="lang-en">Poster</span><span class="lang-pt">Pôster</span>
            </a>
            <a class="abstract btn btn-sm z-depth-0" role="button">ABS</a>
            <a href="http://www.congressoposdocsusp.kinghost.net/sites/default/files/anexos-pagina/Congresso%20P%C3%B3s-Docs%20USP%202023_v2-Da%20Matriz%20Energ%C3%A9tica%20%C3%A0%20Ind%C3%BAstria%20Sustent%C3%A1vel.pdf" class="btn btn-sm z-depth-0" role="button">
              <span class="lang-en">Book of Abstracts</span><span class="lang-pt">Caderno de Resumos</span>
            </a>
          </div>

          <div class="abstract hidden">
            <p class="lang-en">The inverse problem of electrical impedance tomography (EIT), also known as the inverse conductivity or Calderón’s problem, is an active field of research with an extensive literature; see for a thorough review of the topic. The goal of electrical impedance tomography is to reconstruct the electrical conductivity inside a medium, using measurements of the electrical potential on the boundary obtained by applying boundary currents. EIT is a low cost, noninvasive, radiation free and portable imaging modality with various applications in medical imaging, geophysics, civil engineering and nondestructive testing. In the EIT literature, the conductivity is often supposed to be a relatively smooth, continuous function. However, the case where the conductivity presents discontinuities is important for applications, in particular in geophysics and civil engineering, but also in medicine. In this project we consider the particular case where the conductivity is a piecewise constant function. The domain of definition of the conductivity can then be partitioned into cells such that the conductivity is constant in each cell. In this work we also suppose that the set of cells is given by a Voronoi diagram.</p>
            <p class="lang-pt">O problema inverso da tomografia por impedância elétrica (EIT), também conhecido como problema inverso da condutividade ou problema de Calderón, é um campo ativo de pesquisa com extensa literatura. O objetivo da tomografia por impedância elétrica é reconstruir a condutividade elétrica no interior de um meio a partir de medições do potencial elétrico na fronteira, obtidas pela aplicação de correntes elétricas superficiais. A EIT é uma modalidade de imagem de baixo custo, não invasiva, livre de radiação e portátil, com diversas aplicações em imagens médicas, geofísica, engenharia civil e ensaios não destrutivos. Na literatura de EIT, frequentemente supõe-se que a condutividade seja uma função contínua e relativamente suave. Entretanto, o caso em que a condutividade apresenta descontinuidades é importante para diversas aplicações, em particular na geofísica, na engenharia civil e também na medicina. Neste projeto, consideramos o caso particular em que a condutividade é uma função constante por partes. O domínio de definição da condutividade pode então ser particionado em células tais que a condutividade seja constante em cada célula. Neste trabalho, supomos ainda que o conjunto de células é dado por um diagrama de Voronoi.</p>
          </div>
        </div>
      </div>
    </li>

    <li>
      <div class="row">
        <div class="col-sm-3 col-md-2 mb-3 mb-sm-0">
          <a href="{{ '/assets/img/talks/34CBM2023.jpg' | relative_url }}" target="_blank" rel="noopener">
            <img src="{{ '/assets/img/talks/34CBM2023.jpg' | relative_url }}" alt="Talk presentation at the 34th Brazilian Mathematics Colloquium" class="img-fluid rounded z-depth-1" width="120">
          </a>
        </div>

        <div class="col-sm-9 col-md-10">
          <div class="title">
            <span class="lang-en">A Quasi-Newton Method with Wolfe Line Searches for Multiobjective Optimization</span>
            <span class="lang-pt">Um Método Quase-Newton com Buscas Lineares de Wolfe para Otimização Multiobjetivo</span>
          </div>

          <div class="author">
            <span class="lang-en">34th Brazilian Mathematics Colloquium (IMPA)</span>
            <span class="lang-pt">34º Colóquio Brasileiro de Matemática (IMPA)</span>
          </div>

          <div class="periodical">
            <span class="lang-en">Rio de Janeiro, Brazil, July 24, 2023.</span>
            <span class="lang-pt">Rio de Janeiro, Brasil, 24 de julho de 2023.</span>
          </div>

          <div class="links">
            <a href="https://drive.google.com/file/d/1oLFNIlHDM9YcmAnSRpZbey1uEXCH28U5/view?usp=sharing" class="btn btn-sm z-depth-0" role="button">Slides</a>
            <a class="abstract btn btn-sm z-depth-0" role="button">ABS</a>
          </div>

          <div class="abstract hidden">
            <p class="lang-en">We propose a BFGS method with Wolfe line searches for unconstrained multiobjective optimization problems. The algorithm is well defined even for general nonconvex problems. Global convergence and R-linear convergence to a Pareto optimal point are established for strongly convex problems. In the local convergence analysis, if the objective functions are locally strongly convex with Lipschitz continuous Hessians, the rate of convergence is Q-superlinear. In this respect, our method exactly mimics the classical BFGS method for single-criterion optimization.</p>
            <p class="lang-pt">Propomos um método BFGS com buscas lineares de Wolfe para problemas de otimização multiobjetivo irrestrita. O algoritmo é bem definido mesmo para problemas não convexos gerais. Estabelecemos convergência global e convergência R-linear para um ponto ótimo de Pareto em problemas fortemente convexos. Na análise de convergência local, se as funções objetivo forem localmente fortemente convexas com Hessianas Lipschitz contínuas, a taxa de convergência é Q-superlinear. Nesse sentido, nosso método reproduz exatamente o comportamento do método BFGS clássico para otimização escalar.</p>
          </div>
        </div>
      </div>
    </li>

  </ol>

  <h2 class="bibliography">2022</h2>

  <ol class="bibliography">
    <li>
      <div class="row">
        <div class="col-sm-3 col-md-2 mb-3 mb-sm-0">
          <a href="{{ '/assets/img/talks/IVCBJME2022.jpg' | relative_url }}" target="_blank" rel="noopener">
            <img src="{{ '/assets/img/talks/IVCBJME2022.jpg' | relative_url }}" alt="Talk presentation at the 4th Brazilian Congress of Young Researchers in Mathematics" class="img-fluid rounded z-depth-1" width="120">
          </a>
        </div>

        <div class="col-sm-9 col-md-10">
          <div class="title">
            <span class="lang-en">A Quasi-Newton Method with Wolfe Line Searches for Multiobjective Optimization</span>
            <span class="lang-pt">Um Método Quase-Newton com Buscas Lineares de Wolfe para Otimização Multiobjetivo</span>
          </div>

          <div class="author">
            <span class="lang-en">4th Brazilian Congress of Young Researchers in Mathematics (IV CBJME, UFPB)</span>
            <span class="lang-pt">IV Congresso Brasileiro de Jovens Pesquisadores em Matemática Pura, Aplicada e Estatística (IV CBJME, UFPB)</span>
          </div>

          <div class="periodical">
            <span class="lang-en">João Pessoa, Brazil, October 6, 2022.</span>
            <span class="lang-pt">João Pessoa, Brasil, 6 de outubro de 2022.</span>
          </div>

          <div class="links">
            <a href="https://drive.google.com/file/d/1IdWPYeTfiUWiE1TQnfsMoqHeEd830-UG/view?usp=sharing" class="btn btn-sm z-depth-0" role="button">Slides</a>
            <a class="abstract btn btn-sm z-depth-0" role="button">ABS</a>
          </div>

          <div class="abstract hidden">
            <p class="lang-en">We propose a BFGS method with Wolfe line searches for unconstrained multiobjective optimization problems. The algorithm is well defined even for general nonconvex problems. Global and R-linear convergence to a Pareto optimal point are established for strongly convex problems. In the local convergence analysis, if the objective functions are locally strongly convex with Lipschitz continuous Hessians, the rate of convergence is Q-superlinear. In this respect, our method exactly mimics the classical BFGS method for single-criterion optimization.</p>
            <p class="lang-pt">Propomos um método BFGS com buscas lineares de Wolfe para problemas de otimização multiobjetivo irrestrita. O algoritmo é bem definido mesmo para problemas não convexos gerais. Estabelecemos convergência global e R-linear para um ponto ótimo de Pareto em problemas fortemente convexos. Na análise de convergência local, se as funções objetivo forem localmente fortemente convexas com Hessianas Lipschitz contínuas, a taxa de convergência é Q-superlinear. Nesse sentido, nosso método reproduz exatamente o comportamento do método BFGS clássico para otimização escalar.</p>
          </div>
        </div>
      </div>
    </li>

  </ol>

  <h2 class="bibliography">2021</h2>

  <ol class="bibliography">
    <li>
      <div class="row">
        <div class="col-sm-3 col-md-2 mb-3 mb-sm-0">
          <a href="{{ '/assets/img/talks/3-BFGS.png' | relative_url }}" target="_blank" rel="noopener">
            <img src="{{ '/assets/img/talks/3-BFGS.png' | relative_url }}" alt="Illustration of Wolfe line search conditions for multiobjective optimization" class="img-fluid rounded z-depth-1" width="120">
          </a>
        </div>

        <div class="col-sm-9 col-md-10">
          <div class="title">
            <span class="lang-en">A Quasi-Newton Method with Wolfe Line Search for Multiobjective Optimization</span>
            <span class="lang-pt">Um Método Quase-Newton com Busca Linear de Wolfe para Otimização Multiobjetivo</span>
          </div>

          <div class="author">
            <span class="lang-en">29th IME/UFG Week and 6th IME/UFG Research and Graduate Seminar</span>
            <span class="lang-pt">29ª Semana do IME/UFG e 6º Seminário de Pesquisa e Pós-Graduação do IME/UFG</span>
          </div>

          <div class="periodical">
            <span class="lang-en">Goiânia, Brazil, October 8, 2021.</span>
            <span class="lang-pt">Goiânia, Brasil, 8 de outubro de 2021.</span>
          </div>

          <div class="links">
            <a href="https://drive.google.com/file/d/1owzBlIHVX5jVOOtaDkTGK7LCfckjvtsb/view?usp=sharing" class="btn btn-sm z-depth-0" role="button">Slides</a>
            <a class="abstract btn btn-sm z-depth-0" role="button">ABS</a>
            <a href="https://drive.google.com/file/d/1tZLgyPJkL9QiYkJ0SFctSpl0ZGh6YrQ2/view?usp=sharing" class="btn btn-sm z-depth-0" role="button">
              <span class="lang-en">Proceedings</span><span class="lang-pt">Anais</span>
            </a>
          </div>

          <div class="abstract hidden">
            <p class="lang-en">We propose a BFGS method with Wolfe line search for unconstrained multiobjective optimization problems. The algorithm is well-defined even for general nonconvex problems. Global and R-linear convergence to a Pareto optimal point are established for strongly convex problems. In the local convergence analysis, if the objective functions are locally strongly convex with Lipschitz-continuous Hessians, then the convergence rate is Q-superlinear. In this sense, our method exactly reproduces the behavior of the classical BFGS method for scalar optimization.</p>
            <p class="lang-pt">Propomos um método BFGS com busca linear de Wolfe para problemas de otimização multiobjetivo irrestrita. O algoritmo é bem definido mesmo para problemas não convexos gerais. Estabelecemos convergência global e R-linear para um ponto ótimo de Pareto em problemas fortemente convexos. Na análise de convergência local, se as funções objetivo forem localmente fortemente convexas com Hessianas Lipschitz contínuas, então a taxa de convergência é Q-superlinear. Nesse sentido, nosso método reproduz exatamente o comportamento do método BFGS clássico para otimização escalar.</p>
          </div>
        </div>
      </div>
    </li>

  </ol>
</div>
