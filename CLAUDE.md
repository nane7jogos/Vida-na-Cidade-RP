# Vida na Cidade RP — regras do repositório (Nane7jogos)

Jogo da filha de 13 anos. Site: https://nane7jogos.github.io/Vida-na-Cidade-RP/

Todos os jogos da conta Nane7jogos ficam no mesmo endereço (nane7jogos.github.io) e dividem o mesmo armazenamento do celular. Antes de mexer, siga:

1. Este jogo fica só neste repositório. O manifesto usa `start_url` e `scope` = `"./"`.
2. O service worker (`sw.js`) cuida só deste jogo: cache com prefixo `vidacidaderp-`; no `activate` apaga SÓ caches com esse prefixo. Nunca intercepta arquivos de outros jogos.
3. Saves no localStorage com prefixo deste jogo: `vidaCidadeRP` (progresso do modo sozinha), `vidaCidadeRPon` (progresso do modo com amigos), `vidaCidadeRPId` (id da jogadora no online), `vidaCidadeRPSala` (código da cidade online) e `vcrpCfg` (configurações). Nunca usar `localStorage.clear()` e nunca apagar dados de outro jogo.
4. Atualizar NUNCA pode exigir desinstalar: os arquivos do jogo são buscados na rede primeiro (`cache: 'no-cache'`, `updateViaCache: 'none'`). Save antigo sempre é convertido (o jogo faz `Object.assign(fresh(), salvo)`), nunca apagado.
5. Prefixos em uso nos outros jogos: Quick Duel = `qgd-` (perfis `qgd-prof-`; chave antiga `qgp-` só convertida) | SeteCraft = `setecraft`, `ilhaCfg`, `ilhaLenhador3d` (cache `setecraft-`) | Parkour STAR = `pulapula3d` (cache `parkourstar-`, banco `parkourstar-musica`; cópia antiga em /parkour: cache `pulapula-`) | Racha Nitro = `rachanitro-` (`rachanitro-save`, `rachanitro-bk`, `rachanitro-bkT`; save antigo `rachaNitro` só lido; cache `rachanitro-`) | Fábrica de Jogos (pasta /fabrica/ do site) = `fabrica-` (`fabrica-idioma`, `fabrica-musica`; IndexedDB `fabrica-jogos` e `fabrica-musica`; cache `fabrica-`). Este jogo: `vidaCidadeRP*` (`vidaCidadeRP`, `vidaCidadeRPon`, `vidaCidadeRPId`, `vidaCidadeRPSala`, `vidaCidadeRPBk`, `vidaCidadeRPBkT`), `vcrpCfg`, cache `vidacidaderp-`.
6. Ao desinstalar um app, nunca marcar "apagar dados" (apaga o progresso de todos os jogos).
6b. O `id` do manifesto é único por jogo e começa com `/`. Este jogo usa `"/Vida-na-Cidade-RP/"` (trocado em 01/12/2026 com a combinação da Marilane, para não se confundir com o Parkour STAR, que usa `"./"`). Quem já tinha o app instalado continua com o id antigo até desinstalar e instalar de novo (sem marcar "apagar dados"); nada quebra para quem não reinstalar. Não voltar a `"./"`.

7. Cópia na nuvem: código de recuperação de 8 letras em `vidaCidadeRPBk` (horário da última cópia em `vidaCidadeRPBkT`). O jogo envia sozinho o save para o Firebase `quick-duel-b29fe`, caminho `rooms/salvo-vc-<código>/b.json` (só fora do Claude). Recuperar = digitar o código em Config.

Arquivos: `index.html` (o jogo inteiro), `sw.js`, `manifest.webmanifest`, ícones `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`.
Para atualizar: substituir `index.html` (e os outros só se mudarem). Se mudar `sw.js`, trocar o número em `CACHE` (v1, v2...).

8. Jogo com amigos (até 6): presença em tempo real no Firebase `quick-duel-b29fe`, caminho `rooms/vcrp-<código da cidade>/p/<id>` (só fora do Claude). As casas de cada pessoa (qual casa da cidade é de quem, nome, tranca e móveis) ficam em `rooms/vcrp-<código>/h/<id>` e não somem quando a pessoa sai; com a dona fora do jogo a casa fica trancada. Táxi dividido: o convite e o aceite vão nos campos `tx` e `txa` da presença. A cópia na nuvem guarda os dois modos (`d` = sozinha, `d2` = com amigos).

8b. `orientation` do manifesto fica `"any"` (como já está). NUNCA `"landscape"`: com o deitado travado o Android mostra o ícone do Chrome nos recentes (Racha Nitro, 02/12/2026). Problema estranho de instalação: testar com uma cópia em pasta nova, com id e prefixos próprios, nunca no jogo de verdade.

9. **Para criar jogo novo ou resolver problema de instalação, ler o `NOVO-JOGO.md` do repositório do site: https://github.com/nane7jogos/nane7jogos.github.io/blob/main/NOVO-JOGO.md**

10. **Skills dos jogos:** ficam em `.claude/skills/` do repositório do site (https://github.com/nane7jogos/nane7jogos.github.io/tree/main/.claude/skills): `nane7jogos-jogos` (cuidar dos jogos) e `fabrica-de-jogos` (criar jogo novo). Ler antes de criar ou mudar um jogo.
