# FocusTimer

FocusTimer é um aplicativo de cronômetro de foco desenvolvido em React Native com Expo. A ideia é simples: o usuário define por quantos minutos quer se concentrar, inicia o temporizador e o app conta o tempo de forma visual e sonora, avisando quando a sessão acabou. Não há cadastro, não há servidor, não há dependências externas — tudo roda localmente no dispositivo.

## Escopo

O aplicativo resolve um problema cotidiano de forma direta: manter o foco em uma tarefa por um período determinado sem precisar ficar olhando para o relógio. O usuário escolhe a duração da sessão (entre 5 e 60 minutos), dá um nome opcional para a tarefa em que vai trabalhar, e inicia o contador. Durante a contagem, um anel de progresso circular vai sendo preenchido visualmente conforme o tempo passa. Ao final, o app emite uma vibração para sinalizar o fim da sessão.

## Requisitos Funcionais

O app permite que o usuário ajuste a duração da sessão em incrementos de 5 minutos, com um mínimo de 5 e um máximo de 60. O usuário pode dar um nome para a sessão antes de iniciá-la, mas esse campo é opcional. Enquanto o cronômetro está ativo, os controles de ajuste de tempo ficam desabilitados. O usuário pode pausar e retomar a sessão a qualquer momento, ou cancelá-la para voltar à tela inicial. O progresso é exibido em um anel circular animado que reflete em tempo real quanto do tempo já passou. Quando o tempo se esgota, o dispositivo vibra e uma mensagem de conclusão é exibida. O histórico das últimas sessões concluídas é mantido localmente durante o uso do aplicativo, mostrando o nome da tarefa, a duração e o horário de conclusão.

## Tecnologias

React Native e Expo, sem nenhuma biblioteca externa. A vibração é feita com a API `Vibration` nativa do React Native. O timer usa `setInterval` gerenciado por um hook customizado. O armazenamento do histórico vive em estado local com `useState`.
