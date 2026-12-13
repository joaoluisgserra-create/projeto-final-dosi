# Projeto Final 
Luís Serra 27103
Frederico Flores 27101
João Gonçalves 27109

## 1. Objetivo

O objetivo deste projeto é desenvolver e disponibilizar um portal web, utilizando ferramentas e práticas de DevOps para automatizar os processos de validação, construção, publicação e atualização da aplicação.

A solução utiliza GitHub Actions para executar a pipeline CI/CD, Docker para construir e executar a aplicação e GitHub Container Registry (GHCR) para armazenar as imagens.

A aplicação foi preparada para funcionar em máquinas virtuais com Alpine Linux, permitindo a atualização automática sempre que é publicada uma nova versão na branch `main`.

## 2. Funcionalidades

O projeto disponibiliza um portal web para apresentar os conteúdos da turma.

A aplicação inclui funcionalidades desenvolvidas no âmbito do projeto e testes automáticos para verificar o seu correto funcionamento.

A validação da aplicação é realizada automaticamente através da pipeline CI/CD.

## 3. Arquitetura e tecnologias

### 3.1. Tecnologias utilizadas

- Git e GitHub — controlo de versões e colaboração.
- GitHub Actions — automatização da pipeline CI/CD.
- Node.js — execução das verificações, dos testes e do processo de construção.
- Docker — construção e execução de contentores.
- Docker Compose — gestão dos serviços.
- GitHub Container Registry — armazenamento das imagens Docker.
- Alpine Linux — sistema operativo das máquinas virtuais.
- Nginx — disponibilização do portal através de HTTP.

### 3.2. Estrutura de pastas

```text
projeto-final-dosi/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── site/
├── scripts/
├── tests/
├── vm/
│   ├── atualizar.sh
│   └── configurar.sh
├── Dockerfile
├── compose.vm.yaml
├── nginx.conf
├── package.json
└── README.md
```

### 3.3. Requisitos

- Git.
- Node.js 24 ou superior.
- Docker.
- Docker Compose.
- Uma máquina Linux com suporte para Docker.
- Acesso ao GitHub e ao GitHub Container Registry.
- Ligação à Internet para obter as imagens publicadas.

## 4. Execução e testes

Na pasta do projeto, executar os seguintes comandos:

```bash
npm run check
npm test
npm run build
```

Estes comandos permitem, respetivamente:

- Verificar a sintaxe dos ficheiros JavaScript.
- Executar os testes automáticos.
- Construir a aplicação.

Para executar a aplicação em ambiente de desenvolvimento:

```bash
npm run dev
```

## 5. Pipeline CI/CD

A pipeline está definida no ficheiro:

```text
.github/workflows/ci-cd.yml
```

Está organizada em dois trabalhos.

### 5.1. Validação

O trabalho `validar` executa:

1. Verificação da sintaxe JavaScript.
2. Execução dos testes automáticos.
3. Construção da aplicação.

### 5.2. Publicação da imagem

O trabalho `publicar-imagem` constrói e publica a imagem Docker no GHCR após a integração de alterações na branch `main`.

A imagem é construída para as arquiteturas `linux/amd64` e `linux/arm64`.

Imagem utilizada:

```text
ghcr.io/joaoluisgserra-create/projeto-final-dosi
```

As imagens são identificadas através do SHA do commit, permitindo relacionar cada versão publicada com a respetiva versão do código-fonte.

## 6. Colaboração e proteção da branch main

O desenvolvimento é realizado através do Git e do GitHub, com colaboração entre os elementos do grupo e utilização de Pull Requests.

Foi criado um Ruleset para proteger a branch `main`, com as seguintes condições:

- Exigir Pull Requests antes da integração de alterações.
- Exigir pelo menos uma aprovação.
- Invalidar aprovações anteriores quando são enviados novos commits.
- Exigir que a verificação `validar` do GitHub Actions termine com sucesso.
- Bloquear alterações através de force push.
- Impedir a eliminação da branch protegida.

## 7. Implementação nas máquinas virtuais

A solução foi instalada em duas máquinas virtuais com Alpine Linux.

| Máquina | Responsável | IP |
|---|---|---|
| VM01 | Luís | `192.168.0.29` |
| VM02 | Frederico | `192.168.1.101` |
| VM03 | João Pedro Martins Gonçalves | `192.168.1.90` |

O portal está disponível nos seguintes endereços:

- VM01: http://192.168.0.29:8088
- VM02: http://192.168.1.101:8088
- VM03: http://192.168.1.90:8088

### 7.1. Ficheiros utilizados

Foram utilizados os seguintes ficheiros:

- `compose.vm.yaml`
- `vm/atualizar.sh`
- `vm/configurar.sh`

### 7.2. Configuração inicial

Nas máquinas virtuais foi instalado o `curl`:

```sh
apk add --no-cache curl
```

De seguida, foi executado o script de configuração, indicando o nome da imagem:

```sh
sh /root/vm/configurar.sh ghcr.io/joaoluisgserra-create/projeto-final-dosi
```

Este processo prepara a pasta `/opt/dosi08`, instala os ficheiros necessários e configura a tarefa periódica de atualização.

### 7.3. Primeira publicação

A primeira atualização foi iniciada com:

```sh
sh /opt/dosi08/atualizar.sh
```

O serviço é executado através do Docker Compose e disponibilizado na porta `8088`.

## 8. Integração no servidor do docente

Esta secção descreve o procedimento necessário para preparar um servidor Linux e configurar o portal como destino automático da pipeline.

### 8.1. Preparação do servidor

O servidor deverá dispor de:

- Sistema operativo Linux.
- Docker instalado e em funcionamento.
- Docker Compose disponível através do comando `docker compose`.
- Ligação à Internet.
- Acesso ao GitHub Container Registry.

Deverá também ser criada a pasta de trabalho:

```sh
mkdir -p /root/vm
```

### 8.2. Obtenção do projeto

Obter o repositório:

```sh
git clone https://github.com/joaoluisgserra-create/projeto-final-dosi.git
```

Entrar na pasta:

```sh
cd projeto-final-dosi
```

### 8.3. Preparação dos ficheiros

Transferir para o servidor os seguintes ficheiros:

- `compose.vm.yaml`
- `vm/atualizar.sh`
- `vm/configurar.sh`

Os ficheiros devem ficar disponíveis nos caminhos esperados pelos comandos seguintes.

### 8.4. Configuração da imagem

A imagem utilizada pelo projeto é:

```text
ghcr.io/joaoluisgserra-create/projeto-final-dosi
```

A configuração inicial é realizada através do comando:

```sh
sh /root/vm/configurar.sh ghcr.io/joaoluisgserra-create/projeto-final-dosi
```

O script guarda a referência da imagem em:

```text
/opt/dosi08/imagem
```

O ficheiro `compose.vm.yaml` define a porta de publicação:

```text
8088
```

A pasta de instalação utilizada pelos scripts é:

```text
/opt/dosi08
```

### 8.5. Acesso ao registo de imagens

O servidor necessita de conseguir obter a imagem publicada no GHCR.

Se o repositório de imagens exigir autenticação, deverá ser configurado o acesso ao registo antes da primeira atualização.

### 8.6. Primeira publicação e agendamento

Executar a primeira atualização:

```sh
sh /opt/dosi08/atualizar.sh
```

O script obtém a imagem indicada, verifica a versão e cria ou atualiza o serviço através do Docker Compose.

O script de configuração prepara o agendamento periódico através do cron, com execução de minuto a minuto.

O comando configurado é:

```sh
/bin/sh /opt/dosi08/atualizar.sh >> /var/log/dosi08.log 2>&1
```

### 8.7. Verificação da versão

Para consultar a versão disponibilizada pelo portal:

```sh
curl -fsS http://127.0.0.1:8088/versao.json
```

Resultado esperado:

```json
{
  "commit": "SHA_COMPLETO_DO_COMMIT"
}
```

O valor apresentado corresponde ao commit utilizado para construir a versão instalada.

Para consultar o estado dos contentores:

```sh
docker ps
```

### 8.8. Atualização automática

Depois da configuração inicial, o servidor verifica periodicamente se existe uma imagem mais recente.

Quando é publicada uma nova versão na branch `main`, a pipeline constrói e publica a imagem no GHCR.

Na execução seguinte do agendamento, o script de atualização verifica a imagem publicada e atualiza o serviço caso exista uma versão diferente.

Não é necessário copiar manualmente os ficheiros nem executar manualmente o script após cada publicação.

### 8.9. Fixar uma versão

As imagens publicadas são identificadas pelo SHA do commit.

Para utilizar uma versão específica, deverá ser selecionada a imagem correspondente ao SHA pretendido e utilizada essa referência na configuração do serviço.

A versão escolhida deve ser mantida como referência de publicação, evitando que o processo automático substitua a versão pretendida.

### 8.10. Parar ou remover a instância

Para parar o serviço:

```sh
cd /opt/dosi08
IMAGEM_PORTAL="$(cat /opt/dosi08/imagem)" docker compose -f compose.vm.yaml down
```

Para remover a instância, depois de parar o serviço, podem também ser removidos os ficheiros de configuração e o agendamento correspondente.

### 8.11. Recuperação em caso de falha

O script `atualizar.sh` inclui mecanismos de verificação da imagem e da versão instalada.

Se a atualização falhar, o script tenta repor a imagem anterior.

A recuperação deve ser confirmada através da consulta da versão:

```sh
curl -fsS http://127.0.0.1:8088/versao.json
```

## 9. Testes e evidências

Foram realizadas três experiências para validar o comportamento da solução perante diferentes situações de falha e atualização.

### 9.1. Experiência A — Falha na validação CI

Foi introduzida intencionalmente uma alteração incorreta na função `contarProjetos`, provocando a falha do teste automático de contagem.

A Pull Request foi submetida e a pipeline GitHub Actions detetou a falha no trabalho `validar`, impedindo a integração da alteração na branch `main`.

Após a identificação e correção do problema, os testes automáticos foram executados novamente, tendo os 22 testes passado com sucesso.

A Pull Request foi posteriormente aprovada por outro elemento do grupo e integrada na branch `main`.

**Resultado:** Foi comprovado que uma alteração que não passa nos testes não pode ser integrada na branch principal, mantendo-se a versão funcional em serviço.

### 9.2. Experiência B — Máquina virtual desligada durante uma publicação

Nesta experiência, uma das máquinas virtuais foi desligada durante a publicação de uma nova versão da aplicação.

A outra máquina virtual permaneceu ligada e conseguiu obter automaticamente a nova imagem Docker publicada no GitHub Container Registry (GHCR), atualizando a aplicação com sucesso.

Posteriormente, a máquina virtual que tinha permanecido desligada foi novamente iniciada.

Através do mecanismo de atualização periódica, esta máquina verificou a existência de uma versão mais recente no GHCR e atualizou automaticamente a aplicação, sem necessidade de intervenção manual.

**Resultado:** Foi comprovado que uma máquina virtual desligada durante uma publicação consegue recuperar o atraso e alcançar automaticamente a versão mais recente após voltar a estar disponível.

### 9.3. Experiência C — Falha do Healthcheck e recuperação automática (Rollback)

Nesta experiência, foi alterado intencionalmente o `HEALTHCHECK` do `Dockerfile`, substituindo a verificação HTTP original por `CMD exit 1`, provocando a falha da verificação de saúde do contentor.

Após a integração da alteração na branch `main`, a pipeline GitHub Actions validou e publicou a nova imagem Docker no GHCR.

A VM02 obteve automaticamente a nova imagem e tentou atualizar a aplicação. No entanto, o contentor ficou com o estado `unhealthy`, fazendo com que a atualização fosse considerada falhada.

O script `atualizar.sh` detetou a falha e iniciou automaticamente o mecanismo de recuperação, repondo a imagem Docker anteriormente funcional.

A recuperação foi confirmada através dos registos:

- `FALHA NO DEPLOY`: identificação da falha na nova versão.
- `RECUPERAÇÃO CONCLUÍDA`: reposição da imagem anterior.
- Estado do contentor: `Healthy`.

A versão recuperada foi confirmada através do endpoint `/versao.json`, que devolveu o commit:

`de77694782db7a41d543bd9e4e9bc065d37b91ad`

Posteriormente, o `HEALTHCHECK` original foi restaurado no `Dockerfile`. A correção foi integrada através de uma Pull Request aprovada e a pipeline voltou a concluir com sucesso.

A nova imagem foi publicada com o commit:

`2dcec2609432c7fdc66ffd46318d0dba62888190`

Finalmente, ambas as máquinas virtuais atualizaram automaticamente para essa versão, tendo sido confirmado o mesmo SHA através do endpoint `/versao.json` nas duas VMs.

**Resultado:** Foi comprovado que, perante uma falha de saúde durante uma atualização, o sistema consegue detetar o problema, recuperar automaticamente a imagem anterior funcional e voltar a atualizar corretamente após a correção.

## 10. Contributos

O projeto foi desenvolvido em colaboração por dois elementos:

- Luís — desenvolvimento, configuração e validação da solução na VM01.
- Frederico — colaboração no desenvolvimento e configuração da solução na VM02.
- João Pedro Martins Gonçalves (n.º 27109) — configuração da VM03 com Alpine Linux e Docker, validação da aplicação e atualização da documentação.

A colaboração foi realizada através do GitHub, com utilização de branches, Pull Requests e revisão entre os elementos do grupo.

## 11. Preparação da entrega final

A entrega final deverá incluir:

- Código-fonte.
- Testes automáticos.
- README.
- Dockerfile.
- Ficheiros Docker Compose.
- Workflow do GitHub Actions.
- Scripts de configuração e atualização.
- Evidências das experiências realizadas.
- SHA completo do commit entregue.
- Referência da imagem GHCR e respetivo digest.
- Tag `entrega-v1.0`.

Não deverão ser incluídos discos das máquinas virtuais, dependências desnecessárias ou credenciais.

## 12. Conclusão

O projeto implementa um processo automático de validação, construção, publicação e atualização de uma aplicação web.

A utilização do GitHub Actions, Docker, GHCR e máquinas virtuais Alpine permite automatizar a entrega de novas versões e identificar a versão instalada através do SHA do commit.

A proteção da branch `main` reforça o processo de colaboração, exigindo revisão por outro elemento e aprovação da pipeline antes da integração das alterações.

As três experiências realizadas permitiram validar o comportamento da solução perante falhas na validação CI, indisponibilidade temporária de uma máquina virtual e falhas no Healthcheck durante uma atualização.

Desta forma, foi possível demonstrar a capacidade de recuperação automática e de atualização das máquinas virtuais após a publicação de novas versões.
