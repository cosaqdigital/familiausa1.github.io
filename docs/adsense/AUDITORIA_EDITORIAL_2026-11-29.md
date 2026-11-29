# Auditoria editorial AdSense — primeira etapa (29/11/2026)

## Contexto e escopo
O painel do AdSense mostrou nova recusa por **Conteúdo de baixo valor**. O aviso não identifica URLs específicas. Este documento é uma auditoria de **hipóteses verificáveis** para melhorar originalidade e confiança; não afirma que estes elementos são a causa exata da recusa ou que qualquer alteração garante aprovação.

Fontes internas: `src/pages/index.astro`, `src/components/home/HomeHero.astro`, `src/pages/eleicoes-2026.astro`, `src/components/ElectionReadingPaths.astro` e inventário histórico `docs/editorial/CONTENT_INVENTORY.csv`.

## Correções aplicadas nesta PR
1. Home: título e descrição agora apresentam o projeto como blog da família, em vez de "portal premium" genérico.
2. Home: eleições de outubro/novembro tratadas como eventos passados; nenhuma promessa de cobertura futura ao vivo.
3. Central das eleições: cabeçalho, descrição e chamadas ajustados para **arquivo/consulta**, preservando links existentes.
4. Home: destaque fixo com o rótulo "Notícia urgente/ALERTA" removido da vitrine porque a página não tinha validação atual de urgência; a URL do artigo não foi excluída.
5. Home: "Vídeo em destaque da semana" e "novo conteúdo" substituídos por rótulo atemporal; vídeo permanece acessível. `VideoObject` com data de publicação não verificada foi removido da Home.
6. Home: linguagem editorial menos sensacionalista e distinção explícita entre vivência da família e fontes oficiais.
7. Links, rotas e artigos que já recebem tráfego foram mantidos.

## Levantamento histórico do inventário
O arquivo `CONTENT_INVENTORY.csv` contém **201 entradas**, sendo **169 com `content_type=article`**. Dessas, **50 registravam entre 1 e 899 palavras** e **23 estavam sinalizadas como `orfao`**. Este é um **levantamento histórico**, não uma medição atual: o inventário também contém URLs que foram posteriormente consolidadas, e os contadores de links podem estar defasados.

**Interpretação adequada:** página curta não é automaticamente ruim; artigo longo não é automaticamente original; ausência de cliques não prova problema de qualidade. Não remover por limiar de palavras.

## Classificação de ação — próxima etapa

### A. Manter, corrigir e tornar mais visível
- `/sobre.html` e `/autores/wendel.html`: verificar se toda afirmação pública de autoria e revisão corresponde ao trabalho efetivamente realizado. Confirmar autorização antes de ampliar dados pessoais.
- Guias sobre família, escola, custos locais, primeiras semanas e rotina que demonstram experiências próprias: adicionar relatos e referências verdadeiros, nunca inventados.
- `/articles/iphone-dos-eua-ou-do-brasil-diferencas.html`, `/articles/pode-trazer-iphone-dos-eua-para-o-brasil.html`: manter URLs por possuírem intenções distintas e histórico orgânico apontado anteriormente; monitorar títulos no Search Console quando o acesso estiver disponível.

### B. Revisar profundamente — **prioridade alta**
- `/articles/seguro-saude-nos-eua-como-funciona-2026.html`: separar dados exemplificativos de preços reais; verificar fontes, abrangência e atualização anual. Comparar com os outros guias de saúde antes de considerar consolidação.
- `/articles/seguro-saude-nos-eua-para-brasileiros.html` e `/articles/seguro-saude-familias-brasileiras-eua.html`: confirmar diferenças de intenção, conteúdo repetido e fontes legais/saúde; priorizar experiência concreta documentável.
- `/articles/eua-classificam-cv-pcc-terroristas-entenda.html`: verificar alegações por fonte oficial antes de voltar a destacá-la. O destaque urgente foi removido da Home nesta PR.
- `/eleicoes-brasil-2026.html`, `/eleicoes-eua-2026.html`, `/brazil-election-2026.html`: inspecionar estado exibido pelos painéis pós-eleição e seus textos de fallback; atualizar contexto e datas **sem fabricar resultados**.
- Notícias políticas ou migratórias datadas: conferir texto, fontes primárias e existência de atualizações de novembro de 2026.

### C. Consolidar/retirar do índice — **somente após prova adicional**
- URLs com sobreposição real de intenção e conteúdo, mantendo a melhor URL, uma transição apropriada e links internos coerentes.
- Notícias temporais sem valor histórico independente, **desde que** não apresentem tráfego, backlinks ou razão editorial para permanecerem.
- Páginas meramente reescritas sem dados/fonte própria, caso sejam identificadas por uma avaliação de conteúdo individual.

**Não executar desindexação em massa por contagem de palavras ou lista histórica de órfãos.** Primeiro regenerar o inventário a partir do build atual.

## Lacunas para evidenciar valor original
1. Selecionar 8–12 artigos centrais e acrescentar experiência familiar **apenas quando existir registro autêntico**: fotos próprias, observações de campo, prints anonimizados, custos documentados, decisões tomadas e consequências reais.
2. Criar identificação clara de quais trechos são relatos pessoais e quais são resumos de fontes.
3. Evitar labels como "mais lido", "ao vivo", "urgente" e "desta semana" quando a data/medida não forem demonstradas.
4. Conferir imagens e vídeos reutilizados: alt, direitos e relação com o texto. Não afirmar que imagens de bancos ou geradas são fotos da família.
5. Verificar títulos, resumos, datas e blocos repetidos de artigos, especialmente YMYL (saúde, imigração, fiscal).

## Limitação de medição
A tentativa de consultar o Search Console via integração GSC Wizard em 29/11/2026 retornou **`payment_required`** (assinatura/trial não ativo). Não há métricas atuais verificadas nesta auditoria e não foram feitas exclusões com base em tráfego. Para retomar: reativar GSC Wizard ou fornecer exportação CSV do Search Console. A visão do AdSense fornecida pelo usuário comprova a recusa genérica, não fornece lista de URLs afetadas.

## Critérios antes de nova revisão AdSense
- Home e páginas institucionais sem promessas temporais enganosas.
- Pelo menos uma amostra de artigos prioritários avaliada manualmente quanto a originalidade, utilidade, autoria, fontes e atualidade.
- Sem páginas repetitivas ou conteúdo fraco destacado na Home.
- Build, testes de links, sitemap, robots e canonical aprovados.
- Ter explicação transparente da proposta do blog e evidências reais de conteúdo exclusivo.

**Resultado desta etapa:** correção da vitrine e plano documentado; **não** representa certificação de que todo o conteúdo do portal passou na auditoria.
