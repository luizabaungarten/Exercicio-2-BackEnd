AVALIAÇÃO PRÁTICA
Data: 03/11/26
Docente: Carlos Roberto da Silva Filho
Curso Técnico em Desenvolvimento de Sistemas
Unidade Curricular: Programação de Aplicativos
Turma: 2C
Estudante: Luiza Luz Baungarten

CAPACIDADES
H2 - Instalar ferramentas de acordo com requisitos de hardware, software e
parâmetro de configuração
H4 - Integrar banco de dados por meio da linguagem de programação
H5 - Aplicar métodos e técnicas de programação
H10 - Utilizar padrão de projeto para desenvolvimento de aplicativos
H11 - Utilizar técnicas de integração de aplicações com banco de dados na
estruturação do sistema
H12 - Utilizar frameworks para o desenvolvimento de aplicativos
H13 - Reconhecer especificações técnicas e paradigmas de linguagem de
programação

CONTEXTUALIZAÇÃO
Uma biblioteca municipal solicitou a 1ª de um sistema web para o
gerenciamento de seus Leitores e Livros. Você foi designado para especificar
e implementar o Back-End com um CRUD completo (cadastrar, listar,
consultar, atualizar e apagar) deste sistema. O banco de dados deve
chamar-se db_biblioteca e utilizar o ORM Sequelize com MySQL. O
Back-End deve ser em Node.js com rotas no padrão REST.

DESAFIO
O aplicativo deve registrar Leitores e Livros do acervo literário.
Os dados do leitor são: codLeitor, nome, email, telefone.
Os dados do livro são: codLivro, titulo, genero (FICCAO, TECNICO), preco,
qtdeExemplares e dataAquisicao (DATEONLY).
Os dados com o prefixo “cod” são chaves primárias.
A especificação do aplicativo deve ser realizada através do diagrama UML de
Classe, do modelo lógico do banco de dados e o modelo físico, com pelo
menos 3 registros, conforme dados de teste.
As operações de consultar, atualizar e apagar os dados devem ser realizadas
pela chave primária registrada no banco de dados.
Os dados para os 3 Registros de Teste (Leitor e Livro) são:
codUsuario, nome, email, telefone

(1, Ana, ana@gmail.com, 48-98877-6655),
(2, Bruno, bruno@gmail.com, 47-95544-3322),
(3, Diego, diego@gmail.com, 47-94488-7755);
codLivro, titulo, genero (FICCAO, TECNICO), preco, qtdeExemplares e
dataAquisicao (DATEONLY).

(1, 'Arquitetura Limpa', 'TECNICO', 45.00, 8, 2026-10-08),
(2, 'Duna: o retorno', 'FICCAO', 55.00, 7, 2026-10-09),
(3, 'O Senhor dos Anéis', 'FICCAO', 97.00, 12, 2026-10-11);

RESULTADOS E ENTREGAS
A pontuação só será validada se a funcionalidade estiver completa e
funcionando no back end.
As imagens dos diagramas UML e modelo lógico devem ser no formato “.png”.
Os dados gravados no banco devem ser feitos pelo arquivo teste.http com a
extensão “REST Client”.
Todos os arquivos, pastas e códigos devem ser compactados no formato zip
sem o node_modules.
