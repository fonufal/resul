# Manutenção operacional

A branch `main` publica `/docs` por GitHub Pages. O arquivo `.nojekyll` mantém a entrega puramente estática. A raiz redireciona para português; use as rotas de idioma/percurso para links canônicos. A manutenção pode continuar de qualquer computador ou ambiente autorizado. Não altere a configuração de outros sites fonUFAL.

1. Edite o catálogo trilíngue e, se pertinente, o perfil ou a referência cultural.
2. Rode `python -m pip install beautifulsoup4` num ambiente isolado e `python manutencao/gerar.py`.
3. Rode `npm install --no-save playwright` e `npx playwright install chromium` num ambiente de testes. Sirva `docs` em uma pasta de desenvolvimento montada como `/resul/`; execute `node manutencao/testar.cjs http://localhost:8377/resul/`. Depois de publicado, repita com a URL do Pages. Para WebKit, instale `webkit` e use `ENGINE=webkit`; WebKit não equivale ao Safari real.
4. Reveja o diff nas três línguas, mantenha os nomes/fontes/escopo aprovados e confira o deployment. Para reversão, use um commit de revert da implantação identificada no histórico. Preserve o histórico; não use push forçado.

Dados, Atlas, repositório, DOI, OAI-PMH, indicadores e produtos editoriais não são simulados. Ao incorporar resultados validados, use registros canônicos, proveniência, modalidades de licença, metadados interoperáveis e revisão da coordenação. A vitrine atual não é um depósito científico.

## Padrão editorial e fotográfico dos perfis

- Cada biografia tem até 350 caracteres, e a descrição da participação no RESUL, até 160, por idioma, incluindo espaços. Nome, filiação, títulos de campos e links não entram nesses limites. O gerador rejeita excedentes; não trunca textos. Priorizar funções atuais, áreas de pesquisa e contribuição à rede.
- Manter uma única galeria e a igualdade de escala dos retratos. Fotografia autorizada, monocromática e de contraste controlado; fundo removido sem reconstrução facial, campos de papel #F4F1E8 e verde #205C56, acento amarelo #E9B83D e incisão derivada da matriz Fenda. Sem textura artificial, logotipo na imagem ou decoração adicional. A composição pertence ao CSS, não aos pixels da foto.
- Preferir um retrato com fundo transparente, proporção quadrada e enquadramento da cabeça e dos ombros; para uma foto quadrada existente, `photo_mask` pode registrar um contorno individual em coordenadas percentuais. Conferir a máscara visualmente, sem aplicar a de Miguel a outra pessoa. Preservar a fotografia autorizada e os créditos. Campos cromáticos não distinguem nacionalidades ou funções. `links` é uma lista de URLs com rótulos trilíngues; identificadores acadêmicos permanecem separados.

- Nos perfis com `inline_links`, inserir os links nas respectivas menções biográficas; `personal_url` vincula o nome na página individual e ORCID fica junto da filiação. Não repetir links em uma lista adicional. Os limites de caracteres consideram apenas o texto visível.
