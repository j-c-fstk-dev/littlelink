# Como editar o site NateJorgeK

Todo o conteúdo do site fica no arquivo **`dados.yml`**: nome, bio, foto,
redes sociais, seções de produtos (com miniaturas e filtros), aviso de afiliado e rodapé.
Não precisa mexer no HTML.

## Editando pelo GitHub (computador ou celular)

1. Abra o repositório no GitHub e clique no arquivo `dados.yml`.
2. Clique no ícone de lápis (**Edit this file**).
3. Faça a mudança e clique em **Commit changes**.
4. Em 1 a 2 minutos o site atualiza sozinho.

## Seções

As seções ficam na lista `secoes:` e aparecem no site na mesma ordem.
Hoje existem duas: **nossos produtos** e **achadinhos da Shopee**.

Cada seção pode ter um de dois estilos:
- `estilo: cards`: cards grandes com a miniatura em cima, 2 por linha no celular.
- `estilo: lista`: uma linha por item, com a miniatura pequena do lado e o botão à direita.

### Criando uma seção nova

Copie uma seção inteira (do `- titulo:` até o último item dela) e cole no
final da lista `secoes:`, trocando título, texto e itens. Exemplo:

```yaml
  - titulo: parceiros
    texto: Marcas que a gente ama.
    estilo: lista
    botao: conhecer →
    itens:
      - nome: Nome do parceiro
        frase: cupom NATE10
        link: https://site-do-parceiro.com
        foto: images/produtos/parceiro.jpg
```

Para apagar uma seção, apague o bloco dela inteiro.
Uma seção sem itens não aparece no site.

## Adicionando um item numa seção

Copie um item inteiro (do `- nome:` até o último campo dele) e cole embaixo
do último item da mesma seção:

```yaml
      - nome: Nome do produto
        frase: frase curtinha
        preco: "R$ 49,90"
        link: https://s.shopee.com.br/seu-link
        categoria: casa
        emoji: 🛍️
        cor: peach
```

Os espaços no começo das linhas precisam ficar iguais aos dos outros itens.

## Colocando foto em um produto

1. No GitHub, entre na pasta `images/produtos/` e use **Add file → Upload files**.
   Prefira fotos quadradas e leves (até uns 200 KB).
2. No produto, troque a linha `emoji:` por `foto: images/produtos/nome-da-foto.jpg`.

## Se o site mostrar "Ops, não conseguimos carregar os links"

Geralmente é um erro de formatação no `dados.yml`: um espaço a mais ou a menos
no começo da linha, ou um texto com `:` ou `#` sem aspas. Desfaça a última
mudança (no GitHub: **History** do arquivo) ou confira os espaços.

## O que não está no dados.yml

O título da aba, a descrição para o Google e a prévia de compartilhamento
(WhatsApp/Instagram) ficam no começo do `index.html`, porque esses serviços
não leem o `dados.yml`.
