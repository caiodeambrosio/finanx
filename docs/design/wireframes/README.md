# Wireframes

Telas simples, em tons de cinza, para discutir a estrutura do app antes do protótipo. As decisões e o contexto estão na [especificação de UX/UI](../especificacao-de-ux.md#wireframes).

## Como ler

- Cada tela tem o tamanho de um celular de 6,1 polegadas: 390 × 844 pt.
- Os valores são fictícios e vêm dos exemplos das [regras de negócio](../../requirements/regras-de-negocio.md#exemplos). Os textos são provisórios.
- Nas barras, a parte cheia é o que já foi gasto ou guardado. A parte hachurada são os gastos avulsos planejados. Um traço vertical marca o recomendado, quando ele é ultrapassado.
- O triângulo com exclamação acompanha os avisos, para que eles não dependam só da forma ou da cor.
- O botão redondo com "+" é o Adicionar.

## Antes de entrar

Fluxos 1 e 2.

<table><tr>
<td width="33%" valign="top"><img src="boas-vindas-objetivos.svg" width="240" alt="Wireframe: Boas-vindas: objetivos"><br><b>Boas-vindas: objetivos</b><br>Primeiro passo, com os dois objetivos do app (US-001).</td>
<td width="33%" valign="top"><img src="boas-vindas-metodo.svg" width="240" alt="Wireframe: Boas-vindas: método"><br><b>Boas-vindas: método</b><br>Segundo passo, com as quatro categorias e os percentuais fixos (US-001).</td>
<td width="33%" valign="top"><img src="criar-conta.svg" width="240" alt="Wireframe: Criar conta"><br><b>Criar conta</b><br>E-mail, senha e o aceite dos dois documentos (US-003).</td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><img src="entrar.svg" width="240" alt="Wireframe: Entrar"><br><b>Entrar</b><br>E-mail e senha, com o caminho para recuperar a senha (US-005).</td>
<td width="33%" valign="top"><img src="recuperar-senha.svg" width="240" alt="Wireframe: Recuperar a senha"><br><b>Recuperar a senha</b><br>Pedido do link por e-mail (US-006).</td>
<td width="33%" valign="top"><img src="nova-senha.svg" width="240" alt="Wireframe: Nova senha"><br><b>Nova senha</b><br>Aberta pelo link do e-mail (US-006).</td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><img src="salario-e-reserva-atuais.svg" width="240" alt="Wireframe: Salário e reserva atuais"><br><b>Salário e reserva atuais</b><br>Última etapa do cadastro (US-004).</td>
</tr></table>

## Painel do mês

Fluxos 4 e 6. O painel aparece inteiro, como se a tela fosse rolada até o fim. A linha tracejada marca o limite da tela sem rolar: o que fica acima dela aparece ao abrir o app (RNF-02).

<table><tr>
<td width="33%" valign="top"><img src="painel-mes-atual.svg" width="240" alt="Wireframe: Mês atual"><br><b>Mês atual</b><br>Janeiro de 2027, com hoje em 10/01. Gastos Variáveis acima do recomendado (US-019 a US-026).</td>
<td width="33%" valign="top"><img src="painel-mes-futuro.svg" width="240" alt="Wireframe: Mês futuro"><br><b>Mês futuro</b><br>Março de 2027: avulsos só planejados e o montante não atualizado no mês (US-021, US-025 e US-026).</td>
<td width="33%" valign="top"><img src="painel-mes-encerrado.svg" width="240" alt="Wireframe: Mês que já terminou"><br><b>Mês que já terminou</b><br>Dezembro de 2026: média diária no lugar do disponível por dia, e o mês fechou fora (US-025 e US-026).</td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><img src="painel-mes-sem-lancamentos.svg" width="240" alt="Wireframe: Mês ainda sem contas"><br><b>Mês ainda sem contas</b><br>Fevereiro de 2027, no dia 1º: o atalho para replicar janeiro e o convite para registrar o aporte (US-023 e US-028).</td>
<td width="33%" valign="top"><img src="painel-lista-da-reserva.svg" width="240" alt="Wireframe: Lista da reserva"><br><b>Lista da reserva</b><br>O cartão da Reserva Financeira aberto, com os aportes e as atualizações do montante do mês (US-021).</td>
<td width="33%" valign="top"><img src="metodo.svg" width="240" alt="Wireframe: Método"><br><b>Método</b><br>Aberto pelo ícone de ajuda do painel (US-002).</td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><img src="editar-salario.svg" width="240" alt="Wireframe: Editar o salário"><br><b>Editar o salário</b><br>Folha sobre o painel, aberta por Alterar, na linha do salário (US-010).</td>
<td width="33%" valign="top"><img src="replicar-destino.svg" width="240" alt="Wireframe: Replicar: destino"><br><b>Replicar: destino</b><br>Escolha do mês destino (US-028).</td>
<td width="33%" valign="top"><img src="replicar-confirmacao.svg" width="240" alt="Wireframe: Replicar: confirmação"><br><b>Replicar: confirmação</b><br>O que será apagado e copiado, antes de agir (US-028 e RNF-18).</td>
</tr></table>

## Detalhe da categoria

Fluxos 4 e 5.

<table><tr>
<td width="33%" valign="top"><img src="detalhe-da-categoria.svg" width="240" alt="Wireframe: Com gastos"><br><b>Com gastos</b><br>Gastos Fixos de janeiro de 2027, com um gasto não pago (US-016 e US-027).</td>
<td width="33%" valign="top"><img src="detalhe-sem-gastos.svg" width="240" alt="Wireframe: Sem gastos"><br><b>Sem gastos</b><br>Gastos Variáveis num mês sem gastos dessa categoria (US-027).</td>
</tr></table>

## Lançamento

Fluxos 3 e 5. É um formulário só, e a categoria define os campos.

<table><tr>
<td width="33%" valign="top"><img src="lancamento-gasto.svg" width="240" alt="Wireframe: Gasto"><br><b>Gasto</b><br>Um gasto avulso de hoje, já marcado como pago (US-011 e US-012).</td>
<td width="33%" valign="top"><img src="lancamento-parcelado.svg" width="240" alt="Wireframe: Compra parcelada"><br><b>Compra parcelada</b><br>Valor da parcela, total de parcelas e parcela inicial (US-013).</td>
<td width="33%" valign="top"><img src="lancamento-aporte.svg" width="240" alt="Wireframe: Aporte"><br><b>Aporte</b><br>Reserva Financeira, com a escolha entre aporte e montante da reserva (US-014 e US-029).</td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><img src="lancamento-editar-parcela.svg" width="240" alt="Wireframe: Editar uma parcela"><br><b>Editar uma parcela</b><br>A escolha entre só esta parcela ou esta e as seguintes (US-017).</td>
<td width="33%" valign="top"><img src="lancamento-excluir.svg" width="240" alt="Wireframe: Excluir"><br><b>Excluir</b><br>A confirmação, que diz o que será apagado (US-018 e RNF-18).</td>
</tr></table>

## Conta

Aba Conta, da seção 3 da especificação.

<table><tr>
<td width="33%" valign="top"><img src="conta.svg" width="240" alt="Wireframe: Conta"><br><b>Conta</b><br>As opções da conta e os documentos (US-007 a US-009 e RNF-19).</td>
<td width="33%" valign="top"><img src="alterar-email.svg" width="240" alt="Wireframe: Alterar o e-mail"><br><b>Alterar o e-mail</b><br>Com a senha atual (US-008).</td>
<td width="33%" valign="top"><img src="alterar-senha.svg" width="240" alt="Wireframe: Alterar a senha"><br><b>Alterar a senha</b><br>Com a senha atual (US-008).</td>
</tr></table>

<table><tr>
<td width="33%" valign="top"><img src="excluir-conta.svg" width="240" alt="Wireframe: Excluir a conta"><br><b>Excluir a conta</b><br>A explicação e a confirmação com a senha (US-009).</td>
<td width="33%" valign="top"><img src="politica-de-privacidade.svg" width="240" alt="Wireframe: Política de Privacidade"><br><b>Política de Privacidade</b><br>Os Termos de Uso seguem o mesmo modelo (RNF-19).</td>
</tr></table>
