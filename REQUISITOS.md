# Meu Controle Financeiro

**Versão:** 1.0 — Planejamento inicial  
**Tipo:** Aplicação web responsiva e compartilhada

## 1. Objetivo

Desenvolver uma aplicação para organizar e acompanhar as finanças da família e do negócio Delícias da Lari.

O sistema deverá permitir que dois usuários, cada um com seu próprio acesso, registrem e consultem movimentações financeiras em um ambiente compartilhado.

O principal objetivo é proporcionar controle sobre entradas, despesas, compromissos financeiros, dinheiro disponível e resultados do negócio.

## 2. Problemas identificados

- Mistura entre dinheiro familiar e dinheiro do negócio.
- Falta de registro das entradas e despesas.
- Dificuldade para identificar o lucro real.
- Necessidade frequente de solicitar adiantamentos salariais.
- Falta de planejamento para compras e produção.
- Clientes com pagamentos pendentes ou parciais.
- Compras de ingredientes sem controle adequado.
- Dificuldade para identificar quanto dinheiro está disponível para cada finalidade.

## 3. Usuários

- Usuário 1: responsável pelo controle financeiro e registros.
- Usuário 2: responsável pela administração do negócio e registros.

Ambos terão contas individuais e acesso ao mesmo ambiente financeiro.

## 4. Módulos do sistema

### 4.1 Finanças familiares

- Registro de entradas.
- Registro de despesas.
- Categorias de movimentação.
- Controle de contas recorrentes.
- Controle de parcelamentos.
- Histórico financeiro.
- Registro de salários e vales.
- Planejamento de recebimentos.
- Reservas financeiras.
- Transferências entre áreas.

### 4.2 Delícias da Lari

- Cadastro de produtos e preços.
- Registro de vendas e pedidos.
- Cadastro de clientes.
- Histórico de compras.
- Contas a receber.
- Pagamentos parciais e totais.
- Descontos e abatimentos.
- Controle de despesas.
- Cadastro de ingredientes e receitas.
- Controle de estoque.
- Planejamento de compras.
- Apuração de custos e resultados.

### 4.3 Visão geral

- Resumo financeiro familiar.
- Resumo financeiro do negócio.
- Entradas e saídas.
- Valores pendentes.
- Dinheiro disponível.
- Resultado consolidado.

## 5. Regras já identificadas

### Renda familiar
- Pagamento calculado por diária.
- Valor diário informado: R$ 130,00.
- Recebimento normalmente a cada duas semanas.
- Pagamento de referência informado: R$ 1.300,00 antes dos vales.
- Aumento anunciado de R$ 20,00, ainda sem confirmação da forma de aplicação.

### Vales
- São adiantamentos de pagamentos futuros.
- Cada vale deverá possuir data, valor e pagamento ao qual será vinculado.
- O desconto poderá ser associado ao próximo pagamento ou a outro pagamento combinado.
- O valor recebido antecipadamente não poderá ser contado novamente no fechamento.

### Despesas familiares
- Existem despesas fixas e variáveis.
- Energia elétrica: aproximadamente R$ 300 a R$ 400.
- Internet: R$ 100.
- Existem parcelamentos de geladeira e batedeira.
- Mercado e outras despesas ainda precisam ser identificados.

### Delícias da Lari
- Os preços possuem uma tabela de referência, mas podem variar.
- Descontos podem ser decididos no momento da venda.
- Encomendas grandes podem receber pagamentos antecipados.
- Clientes podem pagar em datas diferentes.
- Existem pagamentos parciais e saldos pendentes.
- Compras individuais deverão manter seu histórico mesmo quando agrupadas para pagamento.
- Descontos e abatimentos posteriores deverão manter o registro da venda original.

## 6. Primeira entrega (MVP)

O primeiro módulo a ser desenvolvido será o financeiro familiar.

A primeira versão deverá permitir:

1. Registrar entradas e despesas.
2. Identificar a categoria de cada movimentação.
3. Consultar saldo e histórico.
4. Cadastrar contas recorrentes.
5. Controlar parcelamentos.
6. Registrar pagamentos e vales.
7. Visualizar compromissos futuros.

## 7. Tecnologias previstas

- React
- JavaScript
- Vite
- CSS
- Git e GitHub
- Supabase
- PWA

## 8. Evolução do projeto

O desenvolvimento será progressivo:

1. Fundação e organização do projeto.
2. Módulo financeiro familiar.
3. Banco de dados e autenticação.
4. Módulo financeiro da Delícias da Lari.
5. Produção, custos e estoque.
6. Integração dos módulos.
7. Testes, documentação e publicação.

## 9. Critérios de qualidade

- Interface responsiva.
- Dados compartilhados entre usuários autorizados.
- Histórico confiável.
- Movimentações sem duplicidade.
- Código organizado e reutilizável.
- Documentação atualizada.
- Repositório com histórico de desenvolvimento.
