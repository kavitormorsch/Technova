## Endpoints:

> É preciso rodar no diretorio raiz o comando `docker compose up --build` para subir a API e conseguir fazer requisições. Se o comando rodar com sucesso, a API vai estar funcionando em `http://127.0.0.1:5000`

### Criar novo post: `POST /posts`

Cria um novo post no banco de dados usando as informações no body da requisição.

Exemplo do body:

```json
{
    "title": "Title",
    "body": "Body",
    "tags": ["tag1", "tag2", "tag3"]
}
```

Todos os campos são obrigatórios e o campo `tags` necessariamente precisa ser uma lista contendo strings. 

Caso o post tenha sido criado com sucesso, o endpoint vai retornar `200` e o novo post.

Exemplo de retorno:

```json
{
    "_id": "a2524274-6c37-49c3-bc36-8ed33710c3ff",
    "body": "outro post",
    "insertedAt": "2025-10-14 17:30:33",
    "tags": [
        "post",
        "2",
        "another post",
        "outroooo"
    ],
    "title": "post 3",
    "updatedAt": "2025-10-14 17:30:33"
}
```

### Consultar post `GET /posts/<id>`

Retorna o post relacionado ao id passado na path parameter.

`200` e o corpo do post em caso de sucesso.
`404` caso o id não esteja no sistema.

### Listar posts: `GET /posts`

Lista os posts salvos no sistema, do mais novo para o mais velho.

É possivel filtar os posts listados usando a query parameter `tag`:

`GET /posts?tag=string`

A requisição acima vai retornar todos os posts que contenha a palavra `string` em sua lista de tags.

Caso nenhuma query parameter seja passada, todos os posts salvos serão retornados

Exemplo de retorno:

```json
[
    {
        "_id": "f49e7e11-c08f-4f12-ad69-7162b4ebb18a",
        "body": "outro post",
        "insertedAt": "2025-10-14 18:14:57",
        "tags": [
            "post",
            "10000000",
            "another post",
            "outroooo"
        ],
        "title": "post 10",
        "updatedAt": "2025-10-14 18:14:57"
    },
    {
        "_id": "a2524274-6c37-49c3-bc36-8ed33710c3ff",
        "body": "outro post",
        "insertedAt": "2025-10-14 17:30:33",
        "tags": [
            "post",
            "2",
            "another post",
            "outroooo"
        ],
        "title": "post 3",
        "updatedAt": "2025-10-14 17:30:33"
    },
    {
        "_id": "fa08e3ba-df8e-40e0-93a5-9691fbca078a",
        "body": "posts 2!!",
        "insertedAt": "2025-10-14 17:11:48",
        "tags": [
            "post",
            "2",
            "another post"
        ],
        "title": "post 2",
        "updatedAt": "2025-10-14 17:11:48"
    },
    {
        "_id": "608ba69b-da72-4aba-9bb6-10e2367542c6",
        "body": "posts 1",
        "insertedAt": "2025-10-14 17:11:31",
        "tags": [
            "post",
            "1"
        ],
        "title": "post 1",
        "updatedAt": "2025-10-14 17:11:31"
    }
]
```

### Atualizar post: `PATCH /posts/<id>`

Atualiza do post correspondente ao id passo na path parameter com novas informações que são passada no body da requisição.

Todos os campos de um post podem ser ou apena um deles. Por exemplo, na seguinte atualização somente o campo body vai ser modificado enquanto os outros vão permanecer com seus valores originals.

PATCH /posts/f47ac10b-58cc-4372-a567-0e02b2c3d479

```json
{
    "body": "new body"
}
```

Em caso de sucesso, o endpoint retornará `204` e resposta vazia. 

Caso o post com o id passado não seja encontrado, será retornado `404`


### Apagar post: `DELETE posts/<id>`

Deleta o post com o id passado.

Retorna `204` e resposta vazia caso o post seja deletado com sucesso.

Retorna `404` caso o id passado não seja encontrado no sistema.