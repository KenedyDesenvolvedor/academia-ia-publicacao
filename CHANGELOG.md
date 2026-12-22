# Changelog — Academia IA

## 2026-12-22

### Adicionado
- Nova página `public/pesquisas.html` com oito trilhas independentes baseadas em pesquisa externa.
- Trilhas paralelas aos oito cursos originais, sem substituir nem misturar o conteúdo dos arquivos-base.
- Quatro módulos por trilha, com tópicos, atividades práticas e referências externas identificadas.
- Busca de cursos, navegação entre módulos e progresso salvo localmente no navegador.
- Link de acesso às trilhas de pesquisa na página inicial.

### Fontes consultadas
- Microsoft AI for Beginners, Harvard CS50 AI, Microsoft Learn, scikit-learn, UCI, OASIS MQTT, Espressif, ThingsBoard, PyTorch, Stanford CS231n, fast.ai, TensorFlow, OpenCV, COCO, Hugging Face, spaCy, NLTK, OpenAI API, Google AI e IBM SkillsBuild.

### Observações
- Conteúdo novo elaborado como síntese didática; fontes externas são apresentadas como referências e não são copiadas integralmente.
- Progresso independente e local ao navegador; não há sincronização entre dispositivos.
- Não foram adicionadas APIs externas nem coleta automática de dados dos alunos.


## 2026-12-22 — Aprofundamento das trilhas de pesquisa

### Melhorias
- Conteúdo explicativo ampliado nos quatro módulos de cada um dos oito cursos de pesquisa.
- Inclusão de fundamentos conceituais, distinções técnicas e contexto de aplicação.
- Orientações de aplicação relacionadas às atividades práticas de cada módulo.
- Referências mantidas separadas do material original e apresentadas para aprofundamento.

### Base de pesquisa consultada
- Microsoft AI for Beginners e Microsoft Learn — fundamentos, redes neurais, visão computacional e aplicações.
- scikit-learn — prevenção de vazamento de dados, pré-processamento e avaliação.
- PyTorch — fluxo de treinamento, autograd e otimização.
- Hugging Face — PLN, tokenização e Transformers.
- OASIS/MQTT — comunicação e QoS em IoT.

### Observação
- Conteúdo didático sintetizado e redigido para a Academia IA; links externos são referências para estudo, não cópias integrais.


## 2026-12-22 — Recursos de estudo e acessibilidade nas trilhas de pesquisa

### Adicionado
- Leitura em voz alta da aula atual com controles de ouvir, pausar e parar, além de ajuste de velocidade e seleção automática de voz em português quando disponível no navegador.
- Teste rápido de conhecimento em cada módulo, com feedback explicativo e registro local da resposta.
- Projeto integrador ao final de cada trilha, com entregáveis sugeridos e orientação para documentação e testes.
- Controles de áudio e atividades adaptados ao layout responsivo da página.

### Observações
- A leitura utiliza a API de síntese de voz do próprio navegador e depende das vozes e permissões disponíveis no dispositivo; não envia o conteúdo para um serviço externo.
- Respostas e progresso permanecem no armazenamento local do navegador, sem sincronização entre dispositivos.

- Exercícios progressivos por módulo em três níveis (básico, intermediário e avançado), com campo de resposta e salvamento local no navegador.


## 2026-12-22 — Painel do aluno, laboratórios e avaliação prática

### Adicionado
- Painel do aluno na biblioteca dos cursos originais, com progresso geral, cursos iniciados, etapas visitadas, média das avaliações e retomada do último curso.
- Painel de progresso independente para as oito trilhas de pesquisa.
- Leitura em voz alta nos cursos originais com controles de iniciar, pausar, parar e velocidade ajustável, usando a síntese de voz do navegador em português quando disponível.
- Laboratórios de Python editáveis em cada etapa, com exemplos relacionados à disciplina, cópia e download de arquivo .py para execução no VS Code ou Colab.
- Desafios aplicados por curso, com planejamento salvo localmente.
- Declaração imprimível de conclusão liberada após visitar todas as etapas do curso; identificada como documento informativo, sem equivalência a certificação institucional.
- Registro local dos resultados de avaliações e média exibida no painel.
- Laboratórios de Python também nas trilhas de pesquisa independentes.

### Limitações transparentes
- Os exemplos de código são editáveis e exportáveis, mas não são executados no navegador; a execução deve ocorrer em ambiente Python apropriado.
- Áudio depende da API e das vozes disponíveis no navegador/dispositivo.
- Progresso, anotações, resultados e projetos são armazenados localmente no navegador e não sincronizam entre dispositivos.
- A declaração imprimível não é certificado reconhecido por instituição de ensino.


## 2026-12-22 — Expansão didática das trilhas de pesquisa

### Adicionado
- Aula expandida em cada um dos 32 módulos das oito trilhas independentes.
- Exemplos contextualizados para aplicação prática em cada assunto.
- Roteiros de estudo em etapas, erros comuns e vocabulário técnico essencial.
- Separação visual entre fundamentos, aprofundamento, atividade, laboratório, avaliação e projeto.

### Observação
- Conteúdo autoral elaborado para fins didáticos; as referências externas continuam disponíveis para aprofundamento e verificação.


## 2026-12-22 — Aprimoramento da narração por voz

### Melhorias
- Seleção manual entre as vozes em português disponíveis no dispositivo.
- Preferência automática por voz pt-BR quando disponível.
- Divisão do texto em trechos menores para reduzir interrupções em aulas longas.
- Exibição do trecho atual durante a leitura.
- Botão Pausar alterna entre pausar e retomar.
- Tratamento de ausência e falha de vozes, com orientação para instalar voz em português no sistema.
- Controles atualizados nas trilhas de pesquisa e nos cursos originais.

### Limitação técnica
- A narração continua usando a síntese de voz do navegador/sistema; a qualidade e naturalidade dependem das vozes instaladas no dispositivo. Não foi contratado nem integrado um serviço externo de voz neural.


## 2026-12-22 — Padronização da narração com o módulo do LingoPulse

### Melhorias
- Criado o módulo compartilhado `public/js/speech.js`, seguindo a arquitetura do LingoPulse: função `speak(text, language)`, Web Speech API, cancelamento da fala anterior, idioma explícito, velocidade padrão 0,85 e tom 1.
- Cursos originais e trilhas de pesquisa agora usam o mesmo mecanismo de narração.
- Leitura segmentada por frases em blocos maiores para reduzir cortes e pausas excessivas entre pequenos trechos.
- Voz pt-BR priorizada, com seleção manual entre vozes em português disponíveis.
- Controles unificados para pausar, retomar e interromper.
- Remoção de editores, blocos de código e controles interativos do texto enviado à narração, evitando que a aula leia código e botões em sequência.

### Limitação
- A implementação segue utilizando as vozes disponibilizadas pelo navegador e pelo sistema operacional. Não é uma voz neural externa e sua naturalidade depende da voz pt-BR instalada.


## 2026-12-22 — Aprofundamento pedagógico das trilhas

### Melhorias
- As 8 trilhas e seus 32 módulos agora apresentam objetivos de aprendizagem derivados dos tópicos de cada aula.
- Incluídos 32 estudos de caso específicos, conectando os conceitos a problemas de aplicação em IA, machine learning, IoT, redes neurais, deep learning, visão computacional, PLN e IA generativa.
- Cada estudo de caso apresenta uma entrega concreta e critérios de qualidade para orientar a prática e permitir autoavaliação.
- Mantidos os exemplos explicativos, roteiros de estudo, erros comuns, vocabulário essencial, atividades e fontes já existentes.
- O conteúdo adicional foi integrado ao mesmo leitor, sem alterar a estrutura de progresso dos módulos.

### Escopo
- 8 trilhas.
- 32 módulos aprofundados.
- 32 estudos de caso e 32 entregáveis orientados por critérios.


## 2026-12-22 — Expansão curricular e ampliação das referências

### Adicionado
- Cada uma das oito trilhas independentes passou de 4 para 6 módulos, totalizando 48 módulos.
- Incluídos 16 módulos adicionais sobre agentes e governança, ensembles e MLOps, edge computing e ciclo de vida IoT, regularização e desenho experimental, Transformers e eficiência, detecção e avaliação visual, busca semântica e avaliação de PLN, RAG e segurança de aplicações generativas.
- Cada novo módulo recebeu explicação aprofundada, roteiro de estudo, erros comuns, vocabulário, estudo de caso, entrega com critérios e questão de verificação.
- Ampliadas as referências com materiais oficiais e acadêmicos de NIST, Google, Hugging Face, PyTorch, Stanford, OpenAI Cookbook, OWASP, spaCy, NLTK, COCO, Ultralytics, Eclipse e outras documentações.
- A duração estimada de cada trilha foi atualizada para refletir o novo conteúdo.

### Observação
- As fontes são materiais externos para aprofundamento; o conteúdo didático da Academia IA é uma síntese autoral. Links, idioma e disponibilidade podem mudar.


## 2026-12-22 — Revisão editorial conforme fontes oficiais

### Conteúdo atualizado
- Revisadas as oito trilhas e os 48 módulos com notas didáticas específicas associadas às fontes técnicas e acadêmicas consultadas.
- IA: currículo Microsoft atualizado, distinção entre IA simbólica, redes, PLN, visão, agentes e ética; gestão de riscos NIST com indicação explícita de minuta quando aplicável.
- Machine Learning: alinhamento ao Google ML Crash Course atualizado, incluindo métricas, embeddings, LLMs, sistemas em produção e fairness; práticas com scikit-learn.
- IoT: atualização para MQTT 5.0 e ESP-IDF 6.1, incluindo a mudança do componente ESP-MQTT para dependência separada a partir do ESP-IDF 6.0, além de TLS e operação offline.
- Redes neurais: atualização das ressalvas de reprodutibilidade do PyTorch e das práticas de inicialização, regularização e desenho experimental.
- Deep Learning: alinhamento ao curso e documentação atual da Hugging Face, incluindo tokenização, fine-tuning e avaliação de modelos pré-treinados.
- Visão computacional: referências atuais do Ultralytics/YOLO26, detecção, segmentação, tracking e métricas; inclusão de avaliação no hardware de destino.
- PLN: alinhamento às pipelines e modelos versionados do spaCy e ao curso atual da Hugging Face.
- IA generativa: substituição da referência OWASP antiga pela edição GenAI LLM Top 10 2026; inclusão do perfil NIST para IA generativa e distinção entre framework publicado e minuta.
- Cada aula agora exibe um complemento editorial com o que as fontes atuais acrescentam, além das referências da trilha.

### Critério de atualização
- O conteúdo da Academia IA é uma síntese autoral, não uma reprodução das fontes. Links oficiais são a referência para detalhes técnicos, versões, licenças e mudanças posteriores.


## 2026-12-22 — Expansão das trilhas para 80 módulos

### Adicionado
- Ampliação das oito trilhas independentes de 48 para 80 módulos: 10 módulos por trilha.
- Inclusão de 32 novas aulas, com explicações, roteiro de estudo, erros comuns, vocabulário, estudos de caso, entregáveis e critérios de qualidade.
- Novos testes rápidos por aula, com feedback explicativo e registro local das respostas.
- Referências técnicas adicionais sobre desenho de produtos de IA, integração por APIs, engenharia de atributos temporais, experimentação de ML, conectividade IoT, gêmeos digitais, regularização, redes recorrentes, PEFT/LoRA, inferência eficiente, tracking, IA na borda, busca semântica, avaliação de PLN, MCP e segurança de aplicações generativas.
- Atualização das durações estimadas das trilhas.

### Validação
- 1 blocos JavaScript embutidos validados sintaticamente.
- Navegação e recursos existentes preservados no código; validação manual de todas as aulas no navegador ainda necessária.
