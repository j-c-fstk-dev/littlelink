# Como editar o site NateJorgeK

Todo o conteúdo do site fica no arquivo **`dados.yml`**: nome, bio, foto,
redes sociais, produtos da Shopee, categorias do filtro, aviso de afiliado e rodapé.
Não precisa mexer no HTML.

## Editando pelo GitHub (computador ou celular)

1. Abra o repositório no GitHub e clique no arquivo `dados.yml`.
2. Clique no ícone de lápis (**Edit this file**).
3. Faça a mudança e clique em **Commit changes**.
4. Em 1 a 2 minutos o site atualiza sozinho.

## Adicionando um produto

Copie um bloco inteiro de produto e cole embaixo do último:

```yaml
    - nome: Nome do produto
      frase: frase curtinha
      link: https://s.shopee.com.br/seu-link
      categoria: casa
      emoji: 🛍️
      cor: peach
```

Os espaços no começo das linhas precisam ficar iguais aos dos outros produtos.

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
