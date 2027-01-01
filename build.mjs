import {build} from 'esbuild'
import {cp,rm,writeFile} from 'node:fs/promises'
await rm('dist',{recursive:true,force:true})
await cp('public','dist',{recursive:true})
await build({entryPoints:['src/main.tsx'],bundle:true,minify:true,outfile:'dist/site.js',jsx:'automatic'})
await writeFile('dist/index.html',`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#080808">
<title>Victor Canoas · Cibersegurança / Blue Team</title>
<meta name="description" content="Portfólio de Victor Canoas. Explore um painel SOC, seis projetos de defesa e relatórios de investigação em português e inglês.">
<link rel="icon" href="./icon.svg"><link rel="stylesheet" href="./site.css"></head>
<body id="top"><div id="root"></div><script src="./site.js"></script></body></html>`)
