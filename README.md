# RESUL · Fenda 06

Portal preliminar trilíngue da rede RESUL. Endereço: https://fonufal.github.io/resul/.

## Organização
- `docs/`: saída estática publicada a partir de `main:/docs`; contém rotas PT, ES e EN, CSS, JavaScript e fontes licenciadas. Nenhum serviço privado ou processo local é necessário em produção.
- `manutencao/gerar.py`: catálogo trilíngue de textos, eixos, atividades previstas, notícias e nomes/atribuições; gera as páginas e os índices de busca correspondentes.
- `manutencao/perfis.json`: fontes institucionais e ORCIDs verificados. `referencias.json`: nomes e URLs institucionais. `fenda-matriz.html`: fragmento visual original auditado, sem os demais materiais de trabalho.
- `docs/assets/site.css`, `site.js` e `fonts/`: camadas independentes. O gerador não sobrescreve esses arquivos.

## Atualização
Use Python 3.12 ou superior e beautifulsoup4. Edite a fonte correspondente, execute `python manutencao/gerar.py` na raiz e revise os arquivos gerados. Evite editar o HTML gerado à mão sem refletir a mudança na fonte. Para testes em um clone, use as instruções em SITE_HANDOFF.md. Publique via revisão Git; não suba dados administrativos, pastas de trabalho, contratos privados, chaves ou arquivos de aceite.
