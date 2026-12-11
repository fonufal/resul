# Manutenção operacional

A branch `main` publica `/docs` por GitHub Pages. O arquivo `.nojekyll` mantém a entrega puramente estática. A raiz redireciona para português; use as rotas de idioma/percurso para links canônicos. A manutenção pode continuar de qualquer computador ou ambiente autorizado. Não altere a configuração de outros sites fonUFAL.

1. Edite o catálogo trilíngue e, se pertinente, o perfil ou a referência cultural.
2. Rode `python -m pip install beautifulsoup4` num ambiente isolado e `python manutencao/gerar.py`.
3. Rode `npm install --no-save playwright` e `npx playwright install chromium` num ambiente de testes. Sirva `docs` em uma pasta de desenvolvimento montada como `/resul/`; execute `node manutencao/testar.cjs http://localhost:8377/resul/`. Depois de publicado, repita com a URL do Pages. Para WebKit, instale `webkit` e use `ENGINE=webkit`; WebKit não equivale ao Safari real.
4. Reveja o diff nas três línguas, mantenha os nomes/fontes/escopo aprovados e confira o deployment. Para reversão, use um commit de revert da implantação identificada no histórico. Preserve o histórico; não use push forçado.

Dados, Atlas, repositório, DOI, OAI-PMH, indicadores e produtos editoriais não são simulados. Ao incorporar resultados validados, use registros canônicos, proveniência, modalidades de licença, metadados interoperáveis e revisão da coordenação. A vitrine atual não é um depósito científico.

## Padrão editorial e fotográfico dos perfis

- Cada biografia tem até 350 caracteres, e a descrição da participação no RESUL, até 160, por idioma, incluindo espaços. Nome, filiação, títulos de campos e links não entram nesses limites. O gerador rejeita excedentes; não trunca textos. Priorizar funções atuais, áreas de pesquisa e contribuição à rede.
- Manter uma única galeria, mesma escala e proporção 4:5 para todos os retratos. O modelo obrigatório é a composição escolhida pelo coordenador em 07.12.2026, em `docs/assets/portraits/miguel-fenda-paleta.svg` (composição final). Não substituí-la por nova interpretação.
- Enquadramento frontal ou equivalente, cabeça e ombros, cabeça com aproximadamente 7–8% de margem superior; preservar fisionomia, textura e expressão, sem deformação ou reconstrução facial nos novos retratos. Remover o fundo da fotografia autorizada, trabalhar o sujeito em preto e branco com contraste forte e gradações naturais, sem estourar altas luzes ou bloquear sombras. Ajustar o enquadramento individualmente.
- Composição final: campo creme à esquerda (aproximadamente 35% da largura), verde profundo à direita; sujeito sobre ambos os campos; faixa creme diagonal ascendente da esquerda para a direita na base e cunha ocre dentro dela. Diagonal inferior do sujeito aproximadamente de (0%, 99%) a (100%, 74%); cunha ocre de (15%, 96%) a (97%, 79%) e (97%, 96%). Usar exclusivamente os três valores oficiais da identidade: creme #F4F1E8, verde #205C56 e amarelo #E9B83D. Os campos gráficos devem ter esses valores exatos, sem tonalidades alternativas ou filtros posteriores. Preservar a textura e gradações naturais da fotografia monocromática; sem texto ou ornamentos adicionais.
- Preparar cada composição como arquivo final 4:5, preferencialmente WebP de 800 × 1000 px ou superior para novas fotografias, ou SVG autocontido com a fotografia incorporada e campos vetoriais nas cores oficiais; registrar dimensões, créditos, autorização e eventuais intervenções assistidas por IA. A versão web do modelo selecionado tem 480 × 600 px. Definir `photo_treatment: "fenda-approved"`, `photo_width` e `photo_height` no catálogo; o gerador rejeita outras proporções ou tratamento não aprovado. O CSS apenas exibe o arquivo integralmente, sem filtros, máscaras, recortes extras ou sobreposições. Usar o mesmo arquivo na galeria e no perfil. Perfis sem fotografia autorizada mantêm o espaço reservado.
- `links` é uma lista de URLs com rótulos trilíngues; identificadores acadêmicos permanecem separados.

- Nos perfis com `inline_links`, inserir os links institucionais nas respectivas menções biográficas. O nome permanece sem hiperlink; `personal_url` e ORCID aparecem juntos em uma única linha ao final do perfil, quando disponíveis. Não repetir os links institucionais nessa linha. Os limites de caracteres consideram apenas o texto visível.

- Vincular a sigla da instituição ao portal oficial na filiação (campo `institution_url`) e nas menções biográficas pertinentes, preservando o nome sem hiperlink.

- Denominação pública do diretório: Equipe / Equipo / Team. Manter o slug histórico `pesquisadores/` em todas as línguas e os endereços individuais; não confundir diretório público com equipe formal submetida ao CNPq.

- Fotografias de enquadramento fechado: por orientação da coordenação de 07.12.2026, ampliar automaticamente a área de composição e reduzir a escala do sujeito para manter cabeça, rosto, cabelos, acessórios e demais elementos relevantes. Completar somente as regiões periféricas indispensáveis; não regenerar nem substituir a fisionomia. Conservar o original e cotejar o resultado com ele; registrar expansão assistida por IA e aprovação quando houver. Não publicar resultado que altere a identidade. O retrato de Jo-Anne constitui composição individual expressamente aprovada; não usar como substituto da matriz gráfica canônica.

- Nomes próprios: na galeria, títulos individuais e links de pesquisadores no índice, nunca hifenizar automaticamente nem dividir palavras por falta de espaço; transferir a palavra inteira à linha seguinte. Validar a geometria em telas estreitas e preservar os demais tratamentos tipográficos.

- Proporcionalidade dos retratos (decisão de 11.12.2026): comparar cada novo retrato lado a lado, no tamanho efetivo da galeria, com Miguel Oliveira Jr. e Francisco Eduardo Vieira. Evitar rosto excessivamente próximo, reduzir a escala do sujeito e preservar margem e ombros; quando indispensável, ampliar apenas a periferia da composição, sem alterar a fisionomia. A versão mais afastada de Wagner, aprovada pela coordenação, é referência adicional de escala, não substitui a matriz cromática e gráfica. Registrar intervenções e comparar com a fotografia original antes de publicar.
