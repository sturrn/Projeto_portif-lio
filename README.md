Portifólio 
Equipe: Gabriela Simões, Ian Souza e Isabela Dias 


Descrição do Projeto 

O projeto Portfólio foi desenvolvido com o objetivo de criar uma plataforma voltada à divulgação e comercialização de artes produzidas por artistas independentes, com foco na realização de commissions (encomendas de arte). 

Na plataforma, os artistas podem realizar seu cadastro, fazer login, editar seu perfil e publicar suas artes, criando um portfólio digital para divulgar seus trabalhos. Os clientes, por sua vez, podem visualizar os perfis dos artistas, conhecer suas publicações e entrar em contato para solicitar encomendas. 

A negociação é realizada diretamente entre cliente e artista por meio do e-mail ou das redes sociais disponibilizadas pelo artista em seu perfil, permitindo uma comunicação mais próxima e personalizada. O cadastro da plataforma é destinado aos artistas, que podem gerenciar suas informações pessoais, divulgar seus serviços e administrar suas publicações. 

Design da Logo e Variações de Cores 

Durante a fase de planejamento do projeto foram desenvolvidas duas versões do protótipo da plataforma. Entretanto, apenas a primeira versão foi utilizada como base para o desenvolvimento do sistema. 

A segunda versão permaneceu apenas como uma proposta de redesign, não sendo implementada nesta etapa do projeto. Da mesma forma, as propostas de tema claro e de novas variações de cores permaneceram apenas como conceitos de design, podendo ser implementadas em versões futuras da plataforma. 


Diretrizes da Plataforma 

O Portfólio é uma comunidade baseada no respeito, na confiança e na valorização do trabalho artístico. Para garantir uma experiência segura e agradável para todos os usuários, artistas e clientes devem agir com profissionalismo, manter uma comunicação respeitosa e cumprir os acordos estabelecidos durante as negociações. 

Os artistas são responsáveis por entregar os trabalhos dentro dos prazos combinados e conforme as condições acordadas com seus clientes. Da mesma forma, os clientes devem realizar os pagamentos nos valores e prazos previamente definidos durante a contratação do serviço. 

Não serão tolerados comportamentos abusivos, assédio, discriminação, tentativas de fraude ou qualquer ação que prejudique outros usuários da plataforma. 

Além disso, é estritamente proibida a publicação, divulgação ou comercialização de conteúdos classificados como Not Safe For Work (NSFW) ou Not Safe For Life (NSFL), bem como materiais que promovam violência explícita, discurso de ódio, atividades ilegais ou qualquer outro conteúdo inadequado para o ambiente da comunidade. 

Ao utilizar a plataforma, todos os usuários concordam em seguir essas diretrizes, contribuindo para um espaço seguro, profissional e acolhedor para artistas independentes e seus clientes. 


Protótipo 

O projeto encontra-se em uma fase avançada de desenvolvimento, possuindo um protótipo funcional bastante próximo da versão final da aplicação. 

Atualmente, o sistema possui as seguintes funcionalidades implementadas: 

Página Inicial, exibindo os perfis dos artistas cadastrados e permitindo a pesquisa por nome; 

Cadastro de artistas; 

Login de artistas; 

Perfil do artista, permitindo a edição de informações pessoais e da biografia; 

Feed contendo as publicações realizadas pelos artistas; 

Página de perfil onde são exibidas as artes publicadas por cada artista; 

Área administrativa responsável pelo gerenciamento dos perfis cadastrados. 

Além dessas funcionalidades, o projeto utiliza um servidor desenvolvido em Node.js, responsável pela comunicação entre o frontend e um banco de dados MySQL, onde são armazenadas as informações dos usuários, perfis e publicações. 

 
Implementações 1.1 

As principais implementações realizadas nesta etapa foram: 

Implementação completa das operações CRUD (Create, Read, Update e Delete); 

Desenvolvimento das funcionalidades do frontend no arquivo dropdead.js; 

Desenvolvimento das funcionalidades do backend no arquivo server.js, responsável pela comunicação com o banco de dados e pelas operações da aplicação; 

Criação da página de publicação de artes; 

Desenvolvimento da página de perfil do artista, onde são exibidas todas as artes publicadas; 

Implementação da funcionalidade de Drag & Drop, permitindo o envio de imagens por meio do arrastar e soltar ou da seleção de arquivos diretamente do dispositivo; 

Desenvolvimento de uma interface de Login e Cadastro mais interativa, incluindo um botão de retorno para facilitar a navegação; 

Reorganização da estrutura dos arquivos HTML, CSS e JavaScript, tornando o projeto mais organizado e de fácil manutenção; 

Implementação das requisições GET, POST, PUT e DELETE para comunicação entre frontend e backend; 

Integração da aplicação com o banco de dados MySQL para armazenamento das informações. 



Implementações 1.2 

Durante esta etapa do desenvolvimento foram realizadas diversas melhorias e novas implementações na plataforma. 

Na área administrativa foram adicionadas novas funcionalidades para facilitar o gerenciamento dos perfis cadastrados e das informações armazenadas no sistema. 

O perfil do artista recebeu melhorias que permitem a edição da biografia (bio), além de um gerenciamento mais completo das publicações realizadas. 

Também foi implementada uma lógica no server.js que associa cada publicação ao respectivo artista por meio do banco de dados, garantindo que cada usuário visualize apenas as artes pertencentes ao seu próprio perfil. 

Outra funcionalidade implementada foi a exibição dos perfis dos artistas cadastrados na página inicial da plataforma, proporcionando maior visibilidade aos usuários. Também foi adicionada uma barra de pesquisa que permite localizar artistas por meio de seus perfis. 

No backend, foram realizadas melhorias na integração com o banco de dados utilizando consultas SQL para recuperar, cadastrar, editar e excluir informações de usuários, perfis e publicações. 

O arquivo server.js recebeu diversas otimizações estruturais, incluindo melhorias na comunicação com o banco de dados MySQL, criação automática das tabelas necessárias para o funcionamento da aplicação e ajustes que possibilitam a hospedagem do servidor na plataforma Render. 

Além das funcionalidades implementadas, o projeto passou por uma reorganização da estrutura de arquivos e pastas, tornando o código mais organizado, legível e de fácil manutenção. 

O projeto também foi disponibilizado em um repositório no GitHub, permitindo o controle de versões e facilitando o desenvolvimento colaborativo. 

Como etapa final do desenvolvimento, está prevista a publicação completa da aplicação utilizando o Render para hospedar o servidor desenvolvido em Node.js e o Aiven para hospedar o banco de dados MySQL, tornando a plataforma acessível pela internet. 

Conclusão 

Ao longo do desenvolvimento, o projeto Portfólio passou por diversas mudanças, correções e aprimoramentos, evoluindo de um protótipo inicial para uma aplicação funcional. 

Foram implementadas melhorias tanto no frontend quanto no backend, incluindo novas funcionalidades, reorganização da estrutura do projeto, integração com um banco de dados MySQL e desenvolvimento de um servidor em Node.js responsável pela comunicação entre a aplicação e o banco de dados. 

O sistema conta atualmente com cadastro e login de artistas, gerenciamento de perfis, publicação de artes, pesquisa de artistas, área administrativa e operações completas de CRUD, além da associação das publicações aos respectivos usuários. 

Como etapa final, o projeto será disponibilizado publicamente por meio do GitHub, utilizando o Render para hospedar o servidor da aplicação e o Aiven para hospedar o banco de dados MySQL, tornando a plataforma acessível aos usuários pela internet. 

O desenvolvimento da plataforma também foi estruturado de forma que novas funcionalidades possam ser adicionadas futuramente, como temas alternativos, novas categorias de artes, sistema de favoritos, mensagens internas entre artistas e clientes e outras melhorias que contribuam para a evolução contínua do projeto. 

 
