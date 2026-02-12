Feature: Destaques da home do ge.globo.com

  Como pessoa que acompanha esportes
  Quero bater o olho nas principais manchetes do dia
  Para abrir rápido uma matéria completa quando algo me interessa

@teste
  Scenario Outline: Conferir a vitrine principal e abrir uma notícia
    Given que eu abro a página inicial do GE
    Then a vitrine principal deve mostrar pelo menos <minNoticias> notícias
    And a notícia da posição <indiceNoticia> deve ter título, imagem de destaque e resumo
    When eu abro a notícia da posição <indiceNoticia>
    Then devo cair na matéria completa

    Examples:
      | minNoticias | indiceNoticia |
      | 10          | 1             |
