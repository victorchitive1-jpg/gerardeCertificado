# 🏫 Sistema de Gestão Escolar e Emissão de Documentos Académicos

Aplicação web *front-end* concebida para simplificar a gestão de alunos, pautas de notas e a emissão automatizada de **Certidões de Habilitações** e **Declarações de Passagem** no sistema de ensino moçambicano.

O sistema funciona inteiramente no navegador, sem necessidade de instalação de servidores ou bases de dados externas.

---

## 🚀 Funcionalidades Principais

* **🔒 Controlo de Acesso e Configuração:**
  * Proteção de acesso inicial via PIN.
  * Personalização dos dados da escola (Nome da Instituição, Distrito e Província).

* **📋 Gestão Completa de Alunos (CRUD):**
  * Registo e edição de dados pessoais e de filiação.
  * Inserção de notas por disciplina (Português, Matemática, C. Naturais, C. Sociais, Chichangana, EVO, EF).
  * Atribuição de comportamento e resultado final (*Progride*, etc.).

* **📥 Importação e Exportação de Dados:**
  * Importação simplificada por **Drag & Drop** (arrastar e largar) de ficheiros **Excel (`.xlsx`)** ou **JSON**.
  * Exportação de cópias de segurança (backup) de todos os registos em formato JSON.

* **📜 Emissão Automatizada de Documentos:**
  * **Certidão de Habilitações:** Emissão individual com grelha de notas discriminada e campos de validação/assinatura.
  * **Declaração de Passagem:** Comprovativo de aproveitamento e comportamento.
  * **Impressão em Massa:** Pré-visualização e impressão em lote de múltiplos alunos selecionados de uma só vez.

* **🔍 Filtros e Operações em Lote:**
  * Pesquisa rápida por nome do estudante.
  * Filtros dinâmicos por **Ano Lectivo** e **Classe**.
  * Edição em massa para atualização simultânea de Ano e Classe de vários alunos.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5 & CSS3:** Interface responsiva e regras de estilização específicas para impressão (`@media print`).
* **JavaScript (ES6+):** Lógica da aplicação e manipulação dinâmica do DOM.
* **[SheetJS (XLSX)](https://sheetjs.com/):** Leitura e conversão de dados a partir de folhas de cálculo Excel.
* **Web Storage API (`localStorage`):** Persistência dos dados dos alunos e credenciais do professor localmente no navegador.

---

## 📂 Estrutura do Projecto

```text
├── index.html            # Interface principal, formulários e lógica JS
├── Emblema.svg           # Emblema da República para cabeçalho dos documentos
└── README.md             # Documentação do projecto