# INVENTORY SERVICE: A VAIDADE DO ESGOTAMENTO

No grande esquema das coisas, um console de videogame não importa. Mas para 1.000 pessoas lutando por uma única unidade de PS5, aquele bit de informação no banco de dados é a única coisa que separa o desejo da frustração. 

Este projeto não é sobre entretenimento; é um exercício sobre o caos controlado e a inevitabilidade da falha para a maioria em benefício de um único "vencedor".

##  O ABSURDO (O Problema)
Temos 1.000 requisições simultâneas. Temos 1 unidade física. 
O mundo é um lugar de escassez, e os sistemas mal projetados mentem para o usuário, permitindo que dois ou mais comprem o que não existe (Race Conditions). Este serviço de inventário existe para garantir que a decepção seja tecnicamente precisa para 99,9% dos usuários.

##  FERRAMENTAS (Tecnologias)
Escolhi estas ferramentas porque, se o mundo vai colapsar sob carga, que pelo menos seja de forma tipada e performática:

*   **TypeScript**: Porque a vida já é incerta o suficiente para não sabermos o tipo das nossas variáveis.
*   **Redis**: Uma memória efêmera e rápida, ideal para lidar com a natureza volátil do desejo humano por hardware.
*   **Docker**: Para que o caos seja reproduzível em qualquer máquina, em qualquer lugar.
*   **Node.js**: O motor que processa o desespero das 1.000 conexões por segundo.

##  ESTRUTURA DA EXISTÊNCIA
A organização dos arquivos reflete a tentativa humana de impor ordem ao vazio:

src/
 ├── core/
 │    └── inventoryService.ts   # A lógica fria da escassez.
 ├── infra/
 │    └── cache/
 │         └── redisClient.ts   # A memória de curto prazo que dita quem vence.
 └── server.ts                  # O portal para as requisições vãs.

##  COMO OBSERVAR O COLAPSO
Se você quiser ver o sistema negando pedidos com precisão matemática:

1. Clone este vazio:
   git clone https://github.com/Gravestone-Henry/Inventory-service.git

2. Levante a infraestrutura (Docker):
   docker-compose up -d

3. Instale as dependências:
   npm install

##  CONCLUSÃO TÉCNICA
A solução utiliza operações atômicas no Redis para garantir que o estoque nunca seja negativo. Em um universo onde tudo se perde, garantimos que pelo menos o inventário seja consistente. 1.000 tentam. 1 consegue. O sistema não se importa.

<p align="center">
  <i><font color="grey">
    "Quero ter motivos para não cortar o meu pulso, me de motivos para eu não foder tudo .<br>
    <b>𝔊𝔯𝔞𝔳𝔢𝔰𝔱𝔬𝔫𝔢 ℌ𝔢𝔫𝔯𝔶</b> — Entre logs, códigos e o abismo do servidor." 
  </font></i>
</p>
