// Edite os links e textos aqui. Capas: informe nomes de arquivos PNG quando estiverem prontas.
const capas = ["01_Historias_em_Quadrinhos.png", "02_Infograficos.png", "03_Mapas_Mentais.png", "04_Planos_de_Aula.png", "05_Avaliacoes.png", "06_Metodologias_Ativas.png", "07_Digitalizacao_Inteligente.png", "08_Adaptacao_de_Textos.png", "09_Apresentacoes.png", "10_Jogos_Educacionais.png", "11_Educacao_Inclusiva.png", "12_Portfolio_Reflexivo.png"];
const categorias=[
{nome:'Produção visual e criativa',cor:'#EFC77C',gems:[
['Histórias em quadrinhos','HQ Studio','▤','Transforme conteúdos em narrativas ilustradas.','Roteiros, personagens, diálogos e sequências de quadrinhos.','Exploração de conceitos, narrativas históricas e situações-problema.'],
['Infográficos','Infographic Studio','▥','Converta textos em sínteses visuais.','Infográficos, comparações, processos e linhas do tempo.','Sistematização de informações e leitura crítica de dados.'],
['Mapas mentais','Mind Map Studio','✳','Organize conceitos e conexões.','Mapas de ideias, hierarquias e relações conceituais.','Revisão, investigação e organização do conhecimento.']]},
{nome:'Planejamento pedagógico',cor:'#81A9FF',gems:[
['Planos de aula','Lesson Planner','▦','Estruture objetivos e metodologias.','Planos com objetivos, habilidades, etapas e recursos.','Planejamento de aulas contextualizadas.'],
['Avaliações','Assessment Studio','✓','Elabore questões e rubricas.','Questões, critérios e instrumentos de avaliação.','Avaliação diagnóstica, formativa e somativa.'],
['Metodologias ativas','Active Learning','◇','Promova experiências colaborativas.','Projetos, desafios, estudos de caso e sequências didáticas.','Protagonismo e aprendizagem colaborativa.']]},
{nome:'Transformação de conteúdos',cor:'#53D4E8',gems:[
['Digitalização inteligente','Smart Document','▧','Converta imagens em textos editáveis.','Extração e organização de conteúdo textual.','Preparação e reaproveitamento de materiais didáticos.'],
['Adaptação de textos','Text Transformer','Aa','Produza sínteses e adaptações.','Reescritas, sínteses e adequações de linguagem.','Mediação de conteúdos para diferentes necessidades.'],
['Apresentações','Slide Studio','▣','Crie sequências de slides.','Roteiros e estruturas de apresentações.','Exposição de conceitos e socialização de pesquisas.']]},
{nome:'Experiências de aprendizagem',cor:'#C4A0FF',gems:[
['Jogos educacionais','Game Creator','✦','Crie desafios e atividades interativas.','Propostas de jogos, missões e regras.','Gamificação e revisão de conhecimentos.'],
['Educação inclusiva','Inclusive Learning','◎','Amplie as possibilidades de aprender.','Adaptações de materiais e estratégias de acessibilidade.','Participação e aprendizagem com respeito à diversidade.'],
['Portfólio reflexivo','Portfolio Studio','▱','Organize evidências e reflexões.','Registros, sínteses reflexivas e estruturas de portfólio.','Acompanhamento do percurso de aprendizagem.']]}
].map((c,i)=>({...c,gems:c.gems.map((g,j)=>({id:`gem-${String(i*3+j+1).padStart(2,'0')}`,titulo:g[0],subtitulo:g[1],simbolo:g[2],descricao:g[3],producoes:g[4],aplicacao:g[5],autoria:'',link:'',capaDesktop:capas[i*3+j],capaMobile:''}))}));
