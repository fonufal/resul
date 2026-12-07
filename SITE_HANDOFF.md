# Manutenção operacional

A branch `main` publica `/docs` por GitHub Pages. O arquivo `.nojekyll` mantém a entrega puramente estática. A raiz redireciona para português; use as rotas de idioma/percurso para links canônicos. A manutenção pode continuar de qualquer computador ou ambiente autorizado. Não altere a configuração de outros sites fonUFAL.

1. Edite o catálogo trilíngue e, se pertinente, o perfil ou a referência cultural.
2. Rode `python -m pip install beautifulsoup4` num ambiente isolado e `python manutencao/gerar.py`.
3. Rode `npm install --no-save playwright` e `npx playwright install chromium` num ambiente de testes. Sirva `docs` em uma pasta de desenvolvimento montada como `/resul/`; execute `node manutencao/testar.cjs http://localhost:8377/resul/`. Depois de publicado, repita com a URL do Pages. Para WebKit, instale `webkit` e use `ENGINE=webkit`; WebKit não equivale ao Safari real.
4. Reveja o diff nas três línguas, mantenha os nomes/fontes/escopo aprovados e confira o deployment. Para reversão, use um commit de revert da implantação identificada no histórico. Preserve o histórico; não use push forçado.

Dados, Atlas, repositório, DOI, OAI-PMH, indicadores e produtos editoriais não são simulados. Ao incorporar resultados validados, use registros canônicos, proveniência, modalidades de licença, metadados interoperáveis e revisão da coordenação. A vitrine atual não é um depósito científico.
