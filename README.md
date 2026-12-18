# Matheus.Films — Landing Page & Portfólio

Landing page oficial e portfólio interativo da **Matheus.Films** (Baixada Santista 013 — Praia Grande e Santos), focada em produção audiovisual 4K, captação aérea com drone e edição estratégica para **Imobiliárias**, **Campanhas Políticas** e **Restaurantes**.

## Como colocar no ar na Vercel (gratuito)
1. Acesse [vercel.com/new](https://vercel.com/new) e entre com sua conta do GitHub.
2. Clique em **Import** ao lado do repositório `matheus-films`.
3. Clique em **Deploy** (nenhuma configuração extra é necessária).
4. Em poucos segundos seu site estará no ar em um link `.vercel.app`!

## Como trocar fotos e vídeos reais
- **Fotos dos 4 equipamentos (verticais 9:16):** substitua os arquivos em `assets/` mantendo o mesmo nome:
  - `assets/equip-sony-zve10.jpg`
  - `assets/equip-dji-lito-x1.jpg`
  - `assets/equip-hollyland-lark-m2.jpg`
  - `assets/equip-scorp-mini-3-pro.jpg`
- **Capas dos vídeos:** substitua as imagens em `assets/`.
- **Vídeos reais (`.mp4`):** coloque seus arquivos em uma pasta `videos/` e informe o caminho no campo `videoUrl` dentro de `script.js` (`PORTFOLIO_VIDEOS`).
