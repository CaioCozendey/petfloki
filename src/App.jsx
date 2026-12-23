import { useState } from 'react'
import { loja, zap, servicos, mapaEmbed, mapaLink } from './dados.js'
import Carrossel from './Carrossel.jsx'

const titulo = 'font-script text-4xl md:text-5xl'

function Agendar() {
  const [f, setF] = useState({ servico: servicos[0].nome, porte: 'Pequeno', tutor: '', pet: '', data: '', periodo: 'Manhã' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  function enviar(e) {
    e.preventDefault()
    const dia = f.data ? f.data.split('-').reverse().join('/') : null
    const msg = `Olá, Pet Floki! Gostaria de agendar *${f.servico}* para ${f.pet} (porte ${f.porte.toLowerCase()}).` +
      (dia ? ` Prefiro o dia ${dia}, no período da ${f.periodo.toLowerCase()}.` : ` Prefiro o período da ${f.periodo.toLowerCase()}.`) + ` Meu nome é ${f.tutor}.`
    window.open(zap(msg), '_blank', 'noopener')
  }
  return (
    <form onSubmit={enviar} className="rounded-3xl bg-white p-6 shadow-lg">
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Serviço<select className="campo" value={f.servico} onChange={set('servico')}>{servicos.map((s) => <option key={s.nome}>{s.nome}</option>)}</select></label>
        <label>Porte do pet<select className="campo" value={f.porte} onChange={set('porte')}>{['Pequeno', 'Médio', 'Grande'].map((p) => <option key={p}>{p}</option>)}</select></label>
        <label>Seu nome<input className="campo" required maxLength="60" autoComplete="name" value={f.tutor} onChange={set('tutor')} /></label>
        <label>Nome do pet<input className="campo" required maxLength="40" value={f.pet} onChange={set('pet')} /></label>
        <label>Dia preferido<input className="campo" type="date" value={f.data} onChange={set('data')} /></label>
        <label>Período<select className="campo" value={f.periodo} onChange={set('periodo')}>{['Manhã', 'Tarde'].map((p) => <option key={p}>{p}</option>)}</select></label>
      </div>
      <button className="btn-sol mt-6 w-full sm:w-auto">Enviar pelo WhatsApp</button>
      <p className="mt-3 text-sm text-tinta/70">Isso abre o WhatsApp com a mensagem pronta. O horário é confirmado pela loja.</p>
    </form>
  )
}

export default function App() {
  return (
    <div>
      <header className="sticky top-0 z-10 border-b bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-2" aria-label="Principal">
          <a href="#inicio"><img src="./logo.png" alt="Pet Floki" className="h-14 w-14 object-contain" /></a>
          <div className="hidden gap-8 font-bold sm:flex"><a href="#servicos">Serviços</a><a href="#agendar">Agendar</a><a href="#onde">Onde estamos</a></div>
          <a className="btn-sol" href={zap()} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </header>

      <main>
        <section id="inicio" className="bg-sol">
          <div className="mx-auto grid max-w-5xl items-center gap-8 px-5 py-14 md:grid-cols-2 md:py-20">
            <div>
              <h1 className={`${titulo} !leading-tight md:!text-6xl`}>Carinho e cuidado para o seu pet</h1>
              <p className="my-6 max-w-md text-lg">Pet shop no Centro de Campos dos Goytacazes. Agende pelo WhatsApp em poucos toques.</p>
              <div className="flex flex-wrap gap-3"><a className="btn" href="#agendar">Agendar agora</a>
                <a className="btn bg-white !text-tinta" href={mapaLink} target="_blank" rel="noreferrer">Como chegar</a></div>
            </div>
            <img src="./logo.png" alt="Logo da Pet Floki, com um Shih Tzu" className="mx-auto w-full max-w-xs rounded-[3rem] bg-white p-4" />
          </div>
        </section>

        <section id="servicos" className="mx-auto max-w-5xl px-5 py-16">
          <h2 className={titulo}>Serviços</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {servicos.map((s) => (
              <article key={s.nome} className="rounded-3xl bg-creme p-6"><h3 className="text-2xl font-extrabold">{s.nome}</h3><p className="mt-2">{s.texto}</p>
                <a className="mt-4 inline-block font-bold underline" href={zap(`Olá, Pet Floki! Gostaria de saber mais sobre: ${s.nome}.`)} target="_blank" rel="noreferrer">Perguntar no WhatsApp</a></article>
            ))}
          </div>
        </section>

        <section id="agendar" className="bg-creme">
          <div className="mx-auto max-w-3xl px-5 py-16"><h2 className={`${titulo} mb-8`}>Agende em 1 minuto</h2><Agendar /></div>
        </section>

        <section className="py-16"><h2 className={`${titulo} mx-auto mb-8 max-w-5xl px-5`}>Nossos clientes</h2><Carrossel /></section>

        <section id="onde" className="mx-auto max-w-5xl px-5 pb-16">
          <h2 className={titulo}>Onde estamos</h2>
          <p className="mt-4 text-lg">{loja.endereco}<br />{loja.cidade} · CEP {loja.cep}<br />Telefone: <a className="font-bold underline" href={`tel:+${loja.whatsapp}`}>{loja.telefone}</a></p>
          <iframe title="Mapa da Pet Floki" src={mapaEmbed} loading="lazy" className="mt-6 h-72 w-full rounded-3xl border-0" referrerPolicy="no-referrer-when-downgrade" />
          <a className="btn mt-4" href={mapaLink} target="_blank" rel="noreferrer">Abrir no Google Maps</a>
        </section>
      </main>

      <footer className="bg-tinta px-5 py-8 text-center text-white">© {new Date().getFullYear()} {loja.nome} · {loja.cidade}</footer>
      <a href={zap()} target="_blank" rel="noreferrer" className="btn-sol fixed bottom-4 right-4 z-20 shadow-xl">WhatsApp</a>
    </div>
  )
}
