# Requisitos não funcionais

- Versão: 1.0
- Data: 2026-12-20

Os critérios que dependem de ferramentas, como o aparelho de referência e a forma de medir, são detalhados na Estratégia de Testes (fase 9). As decisões técnicas que estes requisitos pedem, como a estratégia offline e as versões mínimas de sistema, ficam para os ADRs da fase 4.

## Características de qualidade (ISO/IEC 25010:2023)

Use esta lista para não esquecer nenhuma dimensão. Nem todas precisam ter requisitos.

| Característica | Pergunta que ela responde |
| --- | --- |
| Adequação funcional | As funções fazem o que devem, de forma completa e correta? |
| Eficiência de desempenho | Responde rápido e usa recursos (memória, bateria, rede) com moderação? |
| Compatibilidade | Convive e troca dados com outros sistemas e versões? |
| Capacidade de interação (antiga usabilidade) | É fácil de aprender e usar, inclusive por pessoas com deficiência? |
| Confiabilidade | Fica disponível, tolera falhas e se recupera sem perder dados? |
| Segurança (*security*) | Protege dados contra acesso e alteração indevidos? |
| Manutenibilidade | É fácil de entender, testar e modificar? |
| Flexibilidade (antiga portabilidade) | Adapta-se a outros ambientes, dispositivos e versões de sistema? |
| Proteção contra danos (*safety*) | Evita causar danos às pessoas, ao negócio ou ao ambiente? |

## Requisitos

### RNF-01. Registro rápido de um gasto

- **Característica:** Capacidade de interação
- **Requisito:** registrar um gasto deve ser rápido o bastante para ser feito na hora em que ele acontece.
- **Justificativa:** é uma das métricas de sucesso do Documento de Visão. Se registrar for demorado, o usuário deixa para depois e volta ao problema da planilha.
- **Critério de aceitação:** no teste de usabilidade da fase 3 e na homologação, pelo menos 4 de 5 participantes registram um gasto avulso em menos de 15 segundos, contados a partir do painel do mês aberto.
- **Prioridade:** Must
- **Histórias relacionadas:** US-011, US-012

### RNF-02. Indicadores de avulsos sem nenhum toque

- **Característica:** Capacidade de interação
- **Requisito:** os indicadores de gastos avulsos devem aparecer assim que o app abre.
- **Justificativa:** é uma das métricas de sucesso do Documento de Visão: saber, a qualquer momento, quanto ainda dá para gastar.
- **Critério de aceitação:** ao abrir o app já autenticado, o painel do mês atual mostra o gasto avulso comparado ao recomendado e o disponível por dia, sem nenhum toque e sem rolar a tela, num celular de 6,1 polegadas com o tamanho de fonte padrão do sistema.
- **Prioridade:** Must
- **Histórias relacionadas:** US-024, US-025

### RNF-03. Abertura do painel do mês

- **Característica:** Eficiência de desempenho
- **Requisito:** o painel do mês deve aparecer rápido, mesmo depois de anos de uso.
- **Justificativa:** o painel é a tela inicial e a mais usada. Se ela demorar, o registro rápido (RNF-01) também fica lento.
- **Critério de aceitação:** com 24 meses de uso e 100 lançamentos por mês, o painel de um mês aparece completo em até 2 segundos em 95% das aberturas, num aparelho Android intermediário com conexão 4G, no ambiente de staging.
- **Prioridade:** Should
- **Histórias relacionadas:** US-019 a US-026

### RNF-04. Tempo de resposta da API

- **Característica:** Eficiência de desempenho
- **Requisito:** a API deve responder rápido para não atrasar o app.
- **Justificativa:** cada registro e cada abertura do painel depende da API, a não ser no uso sem internet (RNF-05).
- **Critério de aceitação:** 95% das requisições respondem em até 500 ms, no ambiente de staging, com o volume de dados do RNF-03.
- **Prioridade:** Should
- **Histórias relacionadas:** todas

### RNF-05. Uso sem internet

- **Característica:** Confiabilidade
- **Requisito:** o usuário deve conseguir registrar, editar e excluir lançamentos sem conexão, e as mudanças devem ser enviadas quando a conexão voltar.
- **Justificativa:** o gasto acontece em lugares sem sinal, como um subsolo ou uma loja. Na entrevista de 2026-12-20, o responsável pelo produto classificou o requisito como desejável: o MVP pode ser publicado exigindo internet.
- **Critério de aceitação:** com o aparelho em modo avião, o usuário registra, edita e exclui lançamentos e vê os indicadores atualizados. Ao voltar a conexão, as mudanças chegam ao servidor sem perda nem duplicação e aparecem em outro aparelho com a mesma conta.
- **Prioridade:** Should
- **Histórias relacionadas:** US-011 a US-018

### RNF-06. Dados guardados na conta

- **Característica:** Confiabilidade
- **Requisito:** os dados do usuário devem ficar guardados na conta, e não só no aparelho.
- **Justificativa:** trocar, perder ou formatar o celular não pode apagar o histórico do orçamento.
- **Critério de aceitação:** ao entrar na conta em outro aparelho, todos os lançamentos, inclusive as atualizações do montante da reserva, e os salários aparecem iguais aos do primeiro aparelho.
- **Prioridade:** Must
- **Histórias relacionadas:** US-005

### RNF-07. Backup e restauração

- **Característica:** Confiabilidade
- **Requisito:** os dados devem ter backup automático e poder ser restaurados.
- **Justificativa:** perder o histórico financeiro de um usuário destrói a confiança no app.
- **Critério de aceitação:** o banco tem backup automático diário, com perda máxima de 24 horas de dados (RPO) e restauração em até 4 horas (RTO). Um teste de restauração comprova os dois números antes do primeiro release.
- **Prioridade:** Must
- **Histórias relacionadas:** nenhuma

### RNF-08. Disponibilidade

- **Característica:** Confiabilidade
- **Requisito:** a API deve ficar disponível na maior parte do tempo.
- **Justificativa:** sem a API, o usuário não registra nem consulta, a não ser no uso sem internet (RNF-05). Uma meta mais alta exigiria uma infraestrutura que o projeto, sem orçamento definido, ainda não justifica.
- **Critério de aceitação:** disponibilidade mensal de pelo menos 99%, medida pelo health check da API (no máximo cerca de 7 horas fora do ar por mês).
- **Prioridade:** Should
- **Histórias relacionadas:** nenhuma

### RNF-09. Cada usuário acessa só os próprios dados

- **Característica:** Segurança
- **Requisito:** nenhum usuário pode ver ou alterar os dados de outro.
- **Justificativa:** são dados financeiros pessoais. O acesso a objetos de outro usuário é o primeiro risco do OWASP API Security Top 10 (API1, Broken Object Level Authorization).
- **Critério de aceitação:** para cada endpoint que lê ou altera dados de um usuário, há um teste automatizado que tenta acessar os dados de outra conta e recebe recusa.
- **Prioridade:** Must
- **Histórias relacionadas:** todas

### RNF-10. Comunicação criptografada

- **Característica:** Segurança
- **Requisito:** toda comunicação entre o app e a API deve ser criptografada.
- **Justificativa:** impede que alguém na mesma rede, como um Wi-Fi público, leia ou altere os dados.
- **Critério de aceitação:** a API só aceita HTTPS, com TLS 1.2 ou superior, e o app recusa conexões sem TLS.
- **Prioridade:** Must
- **Histórias relacionadas:** todas

### RNF-11. Senhas e tentativas de login

- **Característica:** Segurança
- **Requisito:** as senhas devem ter um tamanho mínimo, ser guardadas de forma que não possam ser recuperadas, e o login deve resistir a tentativas repetidas.
- **Justificativa:** o login é só com e-mail e senha (entrevista de 2026-12-20). Uma senha descoberta expõe todo o histórico financeiro do usuário.
- **Critério de aceitação:** a senha tem de 8 a 64 caracteres, sem regras obrigatórias de composição. O servidor guarda só um hash, feito com uma função própria para senhas, como recomenda o OWASP Password Storage Cheat Sheet. Depois de 5 tentativas erradas para a mesma conta em 15 minutos, as novas tentativas dessa conta são recusadas até o fim desse intervalo.
- **Prioridade:** Must
- **Histórias relacionadas:** US-003, US-005, US-006, US-008

### RNF-12. Sessão no aparelho

- **Característica:** Segurança
- **Requisito:** a sessão deve ficar guardada com segurança no aparelho e expirar quando não for usada.
- **Justificativa:** um celular perdido ou roubado não pode dar acesso indefinido à conta.
- **Critério de aceitação:** o token de sessão fica no armazenamento seguro do sistema operacional, nunca em texto aberto. A sessão expira depois de 30 dias sem uso. Sair da conta, trocar a senha ou recuperá-la invalida a sessão também no servidor.
- **Prioridade:** Must
- **Histórias relacionadas:** US-005, US-006, US-007, US-008

### RNF-13. Verificação de segurança do app e da API

- **Característica:** Segurança
- **Requisito:** o app e a API devem passar por uma verificação de segurança baseada em padrões de mercado.
- **Justificativa:** um app de dados financeiros pessoais é alvo provável de ataques, e a verificação precisa de um critério conhecido.
- **Critério de aceitação:** o Modelo de Ameaças da fase 4 cobre os dez riscos do OWASP API Security Top 10 e os controles do nível L1 do OWASP MASVS, e cada risco aplicável tem uma mitigação verificada antes do primeiro release.
- **Prioridade:** Must
- **Histórias relacionadas:** nenhuma

### RNF-14. Cálculos exatos

- **Característica:** Adequação funcional
- **Requisito:** os valores e indicadores devem ser exatos ao centavo.
- **Justificativa:** um centavo de diferença entre o app e a conta feita à mão tira a confiança nos números, e o app substitui uma planilha que dá resultados exatos.
- **Critério de aceitação:** os valores são guardados e calculados em centavos inteiros, nunca em ponto flutuante. Cada regra de cálculo tem testes automatizados, com o identificador da regra no nome, que reproduzem ao centavo os exemplos das [regras de negócio](regras-de-negocio.md) e das histórias.
- **Prioridade:** Must
- **Histórias relacionadas:** US-013, US-020 a US-026

### RNF-15. Acessibilidade

- **Característica:** Capacidade de interação
- **Requisito:** o app deve poder ser usado por pessoas com deficiência visual ou motora.
- **Justificativa:** o app é para o público em geral, e boa parte dele é feita de gráficos e indicadores, que excluem quem usa leitor de tela se não tiverem texto alternativo.
- **Critério de aceitação:** as telas atendem ao WCAG 2.2, nível AA: contraste de pelo menos 4,5:1 para texto e 3:1 para texto grande e elementos gráficos; áreas de toque de pelo menos 44 × 44 pt no iOS e 48 × 48 dp no Android; todos os indicadores e gráficos têm um texto com os valores, lido pelo VoiceOver e pelo TalkBack; e as telas continuam usáveis com a fonte do sistema em 200%.
- **Prioridade:** Must
- **Histórias relacionadas:** todas

### RNF-16. Idioma, moeda e datas

- **Característica:** Capacidade de interação
- **Requisito:** o app deve usar o português do Brasil e os formatos brasileiros.
- **Justificativa:** o público é brasileiro, e o método trabalha com salário em reais.
- **Critério de aceitação:** todos os textos estão em português do Brasil; os valores aparecem em reais, como R$ 1.234,56; as datas, como 20/12/2026; e os meses, pelo nome em português, como "janeiro de 2027".
- **Prioridade:** Must
- **Histórias relacionadas:** todas

### RNF-17. Plataformas e aparelhos

- **Característica:** Flexibilidade
- **Requisito:** o app deve funcionar em celulares iOS e Android.
- **Justificativa:** o Documento de Visão prevê iOS e Android desde o MVP, sem versão web.
- **Critério de aceitação:** o app funciona em celulares iOS e Android, na orientação retrato, em telas de 4,7 a 6,9 polegadas. As versões mínimas de cada sistema, definidas em ADR na fase 4, somam pelo menos 90% dos aparelhos ativos no Brasil na data do primeiro release.
- **Prioridade:** Must
- **Histórias relacionadas:** nenhuma

### RNF-18. Confirmação de ações destrutivas

- **Característica:** Proteção contra danos
- **Requisito:** as ações que apagam dados devem pedir confirmação e dizer o que será apagado.
- **Justificativa:** um toque errado não pode apagar o histórico do usuário, e o app não tem lixeira para desfazer a ação.
- **Critério de aceitação:** excluir um lançamento, replicar e excluir a conta pedem confirmação antes de agir, e a confirmação diz o que será apagado (por exemplo, quantos gastos do mês destino o replicar apaga). Nenhuma dessas ações acontece com um único toque.
- **Prioridade:** Must
- **Histórias relacionadas:** US-009, US-018, US-028

## Requisitos legais e de conformidade

### RNF-19. Política de privacidade e termos de uso aceitos no cadastro

- **Característica:** Legal
- **Requisito:** o usuário deve conhecer e aceitar a Política de Privacidade e os Termos de Uso ao criar a conta.
- **Justificativa:** a LGPD (art. 9º) garante ao titular acesso fácil às informações sobre o tratamento dos seus dados, e as lojas exigem uma política de privacidade publicada.
- **Critério de aceitação:** a criação da conta mostra os links da Política de Privacidade e dos Termos de Uso e só continua com o aceite, que fica registrado com a data e a versão dos documentos. Os dois documentos ficam acessíveis dentro do app e numa URL pública.
- **Prioridade:** Must
- **Histórias relacionadas:** US-003

### RNF-20. Direitos do titular dos dados

- **Característica:** Legal
- **Requisito:** o usuário deve conseguir exercer os direitos que a LGPD dá ao titular dos dados.
- **Justificativa:** a LGPD (art. 18) garante ao titular a confirmação da existência de tratamento, o acesso, a correção, a portabilidade e a eliminação dos seus dados.
- **Critério de aceitação:** a correção é feita no próprio app, editando lançamentos, inclusive as atualizações do montante da reserva, salários e o e-mail. A eliminação é feita no próprio app, com a exclusão da conta. A confirmação, o acesso e a portabilidade são pedidos por um canal de contato informado na Política de Privacidade e atendidos em até 15 dias, como prevê o art. 19.
- **Prioridade:** Must
- **Histórias relacionadas:** US-004, US-008, US-009, US-010, US-017

### RNF-21. Exclusão da conta pelo app e pela web

- **Característica:** Legal
- **Requisito:** o usuário deve conseguir excluir a conta e os dados dentro do app e também pedir a exclusão sem o app instalado.
- **Justificativa:** a App Store exige que um app que permite criar conta permita excluí-la dentro dele (App Store Review Guidelines, 5.1.1(v)). O Google Play exige, além disso, um link na web para pedir a exclusão.
- **Critério de aceitação:** a exclusão começa dentro do app e apaga os dados do banco principal na hora. Os dados somem dos backups em até 30 dias. A página do app no Google Play tem um link para uma página na web que explica como pedir a exclusão sem instalar o app.
- **Prioridade:** Must
- **Histórias relacionadas:** US-009

### RNF-22. Coleta mínima de dados pessoais

- **Característica:** Legal
- **Requisito:** o app deve coletar só os dados pessoais necessários para funcionar.
- **Justificativa:** a LGPD (art. 6º, III) limita o tratamento ao mínimo necessário para a finalidade. Cada dado a menos é um dado a menos para proteger.
- **Critério de aceitação:** o app coleta só o e-mail, a senha e os dados do orçamento (salários e lançamentos, inclusive o montante da reserva). Ele não pede nome, CPF, telefone, dados bancários, contatos nem localização.
- **Prioridade:** Must
- **Histórias relacionadas:** US-003, US-004

### RNF-23. Sem recomendação de investimentos

- **Característica:** Legal
- **Requisito:** o app não deve recomendar produtos financeiros específicos.
- **Justificativa:** recomendar investimentos específicos pode caracterizar consultoria ou análise de valores mobiliários, atividades reguladas pela CVM. O app ensina um método de orçamento, e não diz onde investir.
- **Critério de aceitação:** os textos do app, como as boas-vindas e a explicação do método, citam onde guardar a reserva só de forma genérica (por exemplo, "uma aplicação atrelada ao CDI") e não citam fundos, títulos, bancos ou corretoras.
- **Prioridade:** Should
- **Histórias relacionadas:** US-001, US-002

## Histórico de versões

| Data | Versão | Descrição |
| --- | --- | --- |
| 2026-12-20 | 0.1 | Criação do documento, para aprovação do responsável pelo produto |
| 2026-12-20 | 1.0 | Números dos critérios de aceitação validados e documento aprovado pelo responsável pelo produto |
