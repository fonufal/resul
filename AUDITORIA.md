# Auditoria da implantação preliminar

## Escopo e segurança
O ZIP de origem foi conferido por CRC e SHA-256 `14840c02c950e84bca1f0ee45c63b34ea4f05e41f6550b1f5d6764b61fe49472`. Publicação somente dos arquivos revisados, mantendo fora do repositório o ZIP, imagens de prévia e rascunho Fenda 05. Nenhuma credencial, documento administrativo privado ou URL de aceite integra o site.

## Conteúdo
Proposta científica usada como fonte de equipe e eixos; confirmação da aprovação pela [lista oficial do CNPq](https://www.gov.br/cnpq/pt-br/chamadas/todas-as-chamadas/chamadas-2026/chamada-no-02-2026/copy_of_ResultadoFinalChamada02_2026PepeMujica.pdf). Produtos são apresentados como previstos, sem números operacionais não confirmados, e a convocatória não é tratada como desembolso. A colaboração externa permanece separada. Diretório com 14 perfis e fontes institucionais; ORCIDs não verificados/ambíguos e retratos sem licença não publicados. As 12 referências da identidade permanecem; não há reprodução de acervos sem autorização. A cartela descreve decisões do projeto, não amostras colorimétricas.

## Testes pré-publicação
- 76 páginas; 975 referências locais resolvidas, sem recurso ausente ou ID duplicado. Parse JavaScript sem erro.
- Chromium: 48 combinações da página principal (8 dimensões × 3 idiomas × 2 perspectivas); teste das rotas internas nas oito dimensões em português e fluxos de pesquisa, perfil e seletor de idioma nas três línguas. Abertura animada, foco inicial, preferências de movimento reduzido, conteúdo com JavaScript desativado e fontes locais testados por reprodução da navegação. A suíte também testa 75 rotas de idioma e seis URLs de raiz/recursos.
- A paleta de leitura avaliada tem razões de contraste de 5,18:1 a 8,99:1 nos pares principais de texto/fundo. Não é certificação completa WCAG. Brotli/WOFF2 validados; tipografia representativa PT/ES/EN, não IPA completo.
- MoMA/KADIST/Smithsonian com resposta restrita no caminho anterior; substituídos por fontes institucionais que responderam 200. Fundaj e Design Objective: referências indexadas, acesso irregular na coleta. Ausência de retratos não é falha de carregamento.
- As dimensões móveis desta etapa são emulação, não iPhone físico. Ver PENDENCIAS.md.

## Procedimento pós-publicação
Rode `manutencao/testar.cjs` sobre `https://fonufal.github.io/resul/`, confira a execução do Pages e registre qualquer limitação observada de plataforma ou navegador. Não considere HTTP 200, por si só, evidência de renderização.

## Publicação verificada em 07/12/2026
- [GitHub Pages](https://fonufal.github.io/resul/) está em HTTPS, usando `main:/docs`. [Build e deploy 47819387665](https://github.com/fonufal/resul/actions/runs/47819387665) concluíram com sucesso.
- Implantação inicial `abbd5c689d6b47b85ecd3b581d334e45a7fe1c45`, preservada em `baseline/fenda-06`. Revisão editorial servida `6d47a02ab3c22a0c8988bc908fe84ceb567cf27e`.
- Acesso anônimo por HTTPS: 83 páginas/recursos com HTTP 200 e SHA-256 idêntico aos arquivos revisados. Não se conta `.nojekyll` como recurso navegável.
- Safari real no macOS: abertura da raiz e redirecionamento a PT, navegação no diretório e abertura direta de perfil com nome, conteúdo, afiliação e rodapé. Não realizado em Safari/iPhone físico. A cobertura de tamanhos móveis pré-publicação é emulação Chromium.
- Chrome real no macOS: redirecionamento para PT, troca A Rede → Recursos (quatro acessos) e retorno, busca por Toscano, abertura direta do perfil, afiliação e vínculo ORCID. Os testes da versão pública foram complementados pela comparação de bytes e pela matriz local de dimensões, não por um teste em iPhone físico.

## 07/12/2026 — Revisão responsiva aprovada (issue #3)
- A coordenação aprovou a prévia com as geometrias uniformes 360×370 (retrato) e 720×315 (paisagem). Protótipo isolado em Chromium, com fonte substituta: 48 combinações (8 dimensões × 3 idiomas × 2 perspectivas) sem sobreposição de links ou rolagem horizontal. Não equivale a teste da versão integrada com Archivo nem a Safari físico.
- Integração conserva a matriz desktop e os links/controles existentes, replica as duas novas matrizes na fonte geradora e nas três entradas linguísticas; CSS restrito à entrada. A suíte completa e a validação física continuam pendentes neste ambiente.
