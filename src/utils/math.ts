export function getShapeEquation(shape: string): string {
  const eq: Record<string, string> = {
    circle: 'x\u00b2 + y\u00b2 = r\u00b2',
    ellipse: 'x\u00b2/a\u00b2 + y\u00b2/b\u00b2 = 1',
    hyperbole: 'x\u00b2/a\u00b2 \u2212 y\u00b2/b\u00b2 = 1',
    cone: 'x\u00b2 + y\u00b2 = z\u00b2',
  }
  return eq[shape] ?? ''
}

export function getShapeLabel(shape: string): string {
  const l: Record<string, string> = {
    circle: 'C\u00edrculo',
    ellipse: 'Elipse',
    hyperbole: 'Hip\u00e9rbole',
    cone: 'Cone',
  }
  return l[shape] ?? ''
}

export function getShapeColor(shape: string): string {
  const c: Record<string, string> = {
    circle: '#00d4ff',
    ellipse: '#a855f7',
    hyperbole: '#f59e0b',
    cone: '#f97316',
  }
  return c[shape] ?? '#00d4ff'
}

export interface ExplanationTopic {
  title: string
  body: string
}

export interface ShapeExplanation {
  intro: string
  topics: ExplanationTopic[]
  keywords: { term: string; meaning: string }[]
}

export function getShapeExplanation(shape: string): ShapeExplanation {
  const data: Record<string, ShapeExplanation> = {
    circle: {
      intro:
        'Essa \u00e9 a equa\u00e7\u00e3o reduzida da circunfer\u00eancia com centro na origem (0,0) e raio **r**. ' +
        'Ela descreve o conjunto de todos os pontos (x,y) que est\u00e3o a uma dist\u00e2ncia fixa do centro.',
      topics: [
        {
          title: 'Significado dos Termos',
          body:
            'O termo **x\u00b2 + y\u00b2** \u00e9 a soma dos quadrados das coordenadas (x,y) de qualquer ponto sobre a curva. ' +
            'O valor **r\u00b2** \u00e9 o quadrado do raio \u2014 a constante que define o tamanho da circunfer\u00eancia. ' +
            'Quanto maior **r**, maior a curva.',
        },
        {
          title: 'Simetria Radial',
          body:
            'Os coeficientes de **x\u00b2** e **y\u00b2** s\u00e3o id\u00eanticos (ambos 1), ' +
            'o que garante simetria perfeita em rela\u00e7\u00e3o aos eixos X, Y e \u00e0 origem. ' +
            'A circunfer\u00eancia \u00e9 invariante por rota\u00e7\u00e3o: gir\u00e1-la n\u00e3o altera sua forma.',
        },
        {
          title: 'Comportamento Geom\u00e9trico',
          body:
            'Todos os pontos da circunfer\u00eancia est\u00e3o \u00e0 mesma dist\u00e2ncia **r** do centro. ' +
            'Essa dist\u00e2ncia constante \u00e9 a propriedade fundamental que define a forma fechada e cont\u00ednua da curva. ' +
            'Qualquer escala uniforme mant\u00e9m a propor\u00e7\u00e3o da figura.',
        },
      ],
      keywords: [
        { term: 'r', meaning: 'Raio da circunfer\u00eancia' },
        { term: 'x\u00b2 + y\u00b2', meaning: 'Soma dos quadrados das coordenadas' },
      ],
    },

    ellipse: {
      intro:
        'Essa \u00e9 a equa\u00e7\u00e3o reduzida da elipse com centro na origem e eixos alinhados aos eixos coordenados. ' +
        'A elipse \u00e9 o conjunto de pontos onde a soma das dist\u00e2ncias a dois focos \u00e9 constante.',
      topics: [
        {
          title: 'Significado dos Termos',
          body:
            'O termo **x\u00b2/a\u00b2** controla o alongamento horizontal: **a** \u00e9 o semieixo maior, ' +
            'metade da largura total da elipse. O termo **y\u00b2/b\u00b2** controla o alongamento vertical: ' +
            '**b** \u00e9 o semieixo menor, metade da altura total.',
        },
        {
          title: 'Alongamento e Deforma\u00e7\u00e3o',
          body:
            'A elipse \u00e9 uma circunfer\u00eancia deformada por escalas diferentes nos eixos X e Y. ' +
            'Quando **a > b**, a forma \u00e9 mais larga que alta. Quando **a < b**, \u00e9 mais alta que larga. ' +
            'Quanto maior a diferen\u00e7a entre **a** e **b**, mais alongada \u00e9 a elipse.',
        },
        {
          title: 'Rela\u00e7\u00e3o com o C\u00edrculo',
          body:
            'Se **a = b**, a equa\u00e7\u00e3o se reduz a **x\u00b2 + y\u00b2 = a\u00b2**, ' +
            'que \u00e9 exatamente a equa\u00e7\u00e3o de uma circunfer\u00eancia de raio **a**. ' +
            'O c\u00edrculo \u00e9 um caso particular da elipse onde os dois eixos s\u00e3o iguais.',
        },
      ],
      keywords: [
        { term: 'a', meaning: 'Semieixo maior (horizontal)' },
        { term: 'b', meaning: 'Semieixo menor (vertical)' },
        { term: 'x\u00b2/a\u00b2', meaning: 'Componente horizontal' },
        { term: 'y\u00b2/b\u00b2', meaning: 'Componente vertical' },
      ],
    },

    hyperbole: {
      intro:
        'Essa \u00e9 a equa\u00e7\u00e3o reduzida da hip\u00e9rbole com centro na origem (0,0) ' +
        'e eixo real horizontal, localizado sobre o eixo X. ' +
        'A hip\u00e9rbole \u00e9 o conjunto de pontos onde a diferen\u00e7a das dist\u00e2ncias a dois focos \u00e9 constante.',
      topics: [
        {
          title: 'Significado dos Sinais',
          body:
            'O sinal **positivo** em **x\u00b2/a\u00b2** indica que os ramos se abrem para a esquerda e para a direita, ' +
            'ao longo do eixo X. O sinal **negativo** em **y\u00b2/b\u00b2** \u00e9 o que diferencia a hip\u00e9rbole da elipse: ' +
            'em vez de uma curva fechada, temos uma curva aberta com dois ramos.',
        },
        {
          title: 'Eixos Real e Imagin\u00e1rio',
          body:
            'O valor **a** \u00e9 o semieixo real: dist\u00e2ncia do centro at\u00e9 cada v\u00e9rtice. ' +
            'O valor **b** \u00e9 o semieixo imagin\u00e1rio: n\u00e3o aparece como dist\u00e2ncia f\u00edsica na curva, ' +
            'mas controla a abertura dos ramos. Quanto maior **b**, mais abertos s\u00e3o os ramos.',
        },
        {
          title: 'Comportamento Geom\u00e9trico',
          body:
            'A hip\u00e9rbole possui dois ramos sim\u00e9tricos separados pelo centro. ' +
            'As **ass\u00edntotas** (retas y = \u00b1(b/a)x) funcionam como guias: ' +
            'os ramos se aproximam delas \u00e0 medida que se afastam da origem, sem nunca toc\u00e1-las.',
        },
      ],
      keywords: [
        { term: 'a', meaning: 'Semieixo real (dist\u00e2ncia ao v\u00e9rtice)' },
        { term: 'b', meaning: 'Semieixo imagin\u00e1rio (abertura)' },
        { term: '+', meaning: 'Define abertura horizontal dos ramos' },
        { term: '\u2212', meaning: 'Separa os dois ramos da curva' },
      ],
    },

    cone: {
      intro:
        'Essa \u00e9 a equa\u00e7\u00e3o do cone circular reto com v\u00e9rtice na origem (0,0,0) ' +
        'e eixo de simetria no eixo Z. ' +
        'O cone \u00e9 gerado por retas (geratrizes) que passam pelo v\u00e9rtice e percorrem uma base circular.',
      topics: [
        {
          title: 'Significado dos Termos',
          body:
            'O termo **x\u00b2 + y\u00b2** representa o quadrado da dist\u00e2ncia do ponto (x,y,z) ao eixo Z, ' +
            'ou seja, o raio **r\u00b2** da se\u00e7\u00e3o transversal. O termo **z\u00b2** \u00e9 a altura ao quadrado. ' +
            'A igualdade entre eles expressa a propor\u00e7\u00e3o direta entre raio e altura.',
        },
        {
          title: 'Rela\u00e7\u00e3o Raio-Altura',
          body:
            'A equa\u00e7\u00e3o pode ser reescrita como **r\u00b2 = z\u00b2**, ou simplesmente **r = |z|**. ' +
            'Isso significa que o raio cresce linearmente com a altura: a cada unidade que subimos no eixo Z, ' +
            'o raio da se\u00e7\u00e3o transversal aumenta na mesma propor\u00e7\u00e3o.',
        },
        {
          title: 'Se\u00e7\u00f5es C\u00f4nicas',
          body:
            'As curvas obtidas pela interse\u00e7\u00e3o de um plano com este cone geram as **se\u00e7\u00f5es c\u00f4nicas**: ' +
            'c\u00edrculo (plano horizontal), elipse (plano inclinado), par\u00e1bola e hip\u00e9rbole (planos com inclina\u00e7\u00f5es espec\u00edficas). ' +
            'Todas as formas geom\u00e9tricas desta aplica\u00e7\u00e3o derivam diretamente do cone.',
        },
      ],
      keywords: [
        { term: 'x\u00b2 + y\u00b2', meaning: 'Quadrado do raio da se\u00e7\u00e3o' },
        { term: 'z\u00b2', meaning: 'Quadrado da altura' },
        { term: 'r = |z|', meaning: 'Rela\u00e7\u00e3o linear raio-altura' },
      ],
    },
  }

  return data[shape] ?? data.circle
}

export function getProfessorContent(shape: string) {
  const p: Record<string, { detail: string; applications: string[]; transformNote: string }> = {
    circle: {
      detail:
        'O c\u00edrculo \u00e9 definido como o conjunto de todos os pontos em um plano que est\u00e3o a uma dist\u00e2ncia fixa (raio) de um ponto central. ' +
        'Sua equa\u00e7\u00e3o param\u00e9trica \u00e9 (r\u00b7cos \u03b8, r\u00b7sen \u03b8) com \u03b8 em [0, 2\u03c0]. ' +
        'O c\u00edrculo \u00e9 um caso particular da elipse onde os dois eixos s\u00e3o iguais (a = b = r).',
      applications: [
        'Engenharia mec\u00e2nica: engrenagens e rolamentos',
        'Astronomia: \u00f3rbitas circularmente aproximadas',
        'Arquitetura: arcos e c\u00fapulas',
        'Navega\u00e7\u00e3o: sistemas de radar',
      ],
      transformNote:
        'A escala uniforme mant\u00e9m a propor\u00e7\u00e3o do c\u00edrculo.',
    },
    ellipse: {
      detail:
        'A elipse \u00e9 o conjunto de pontos onde a soma das dist\u00e2ncias a dois pontos fixos (focos) \u00e9 constante. ' +
        'Sua equa\u00e7\u00e3o can\u00f4nica \u00e9 x\u00b2/a\u00b2 + y\u00b2/b\u00b2 = 1, onde a e b s\u00e3o os semi-eixos maior e menor. ' +
        'A excentricidade e = \u221a(1 - b\u00b2/a\u00b2) mede o quanto a elipse se desvia de um c\u00edrculo.',
      applications: [
        '\u00d3rbitas planet\u00e1rias (1\u00aa Lei de Kepler)',
        'Refletores el\u00edpticos: som e luz',
        'Engenharia civil: arcos el\u00edpticos em pontes',
        'Medicina: litotripsia por ondas de choque',
      ],
      transformNote:
        'Escalas diferentes em X e Y deformam o c\u00edrculo em uma elipse.',
    },
    hyperbole: {
      detail:
        'A hip\u00e9rbole \u00e9 o conjunto de pontos onde a diferen\u00e7a das dist\u00e2ncias a dois focos \u00e9 constante. ' +
        'Sua equa\u00e7\u00e3o can\u00f4nica \u00e9 x\u00b2/a\u00b2 - y\u00b2/b\u00b2 = 1, formando dois ramos sim\u00e9tricos. ' +
        'As ass\u00edntotas y = \u00b1(b/a)x definem a dire\u00e7\u00e3o de abertura da curva.',
      applications: [
        'Sistemas de navega\u00e7\u00e3o (LORAN)',
        '\u00d3rbitas de cometas (trajet\u00f3ria hiperb\u00f3lica)',
        'Telesc\u00f3pios: espelhos hiperb\u00f3licos',
        'F\u00edsica de part\u00edculas: trajet\u00f3rias em campos',
      ],
      transformNote:
        'A escala altera a abertura e curvatura dos dois ramos.',
    },
    cone: {
      detail:
        'O cone \u00e9 uma superf\u00edcie tridimensional gerada por retas (geratrizes) que passam por um v\u00e9rtice fixo e percorrem uma curva diretriz. ' +
        'Sua equa\u00e7\u00e3o \u00e9 x\u00b2 + y\u00b2 = z\u00b2, representando um cone circular reto com v\u00e9rtice na origem. ' +
        'As se\u00e7\u00f5es c\u00f4nicas (c\u00edrculo, elipse, par\u00e1bola, hip\u00e9rbole) surgem da interse\u00e7\u00e3o de um plano com este cone.',
      applications: [
        'Engenharia: funis, reservat\u00f3rios c\u00f4nicos',
        '\u00d3ptica: refletores parab\u00f3licos',
        'Aeron\u00e1utica: cones de nariz de foguetes',
        'Geometria descritiva: proje\u00e7\u00f5es c\u00f4nicas',
      ],
      transformNote:
        'A altura e o raio da base controlam a inclina\u00e7\u00e3o das geratrizes.',
    },
  }
  return p[shape] ?? p.circle
}
