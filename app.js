const FICHAS=[
{id:"m1",titulo:"Así se verá una ficha",autor:"Autor del libro",anio:"Año",tema:"Ensayo",nota:"Un párrafo corto: por qué merece volver a leerse, sin contar el final."},
{id:"m2",titulo:"Segunda ficha de muestra",autor:"Otro autor",anio:"Año",tema:"Montaña",nota:"La guía pública irá creciendo cuando vuelques los libros comentados."},
{id:"m3",titulo:"Tercera ficha de muestra",autor:"Otro autor",anio:"Año",tema:"Historia",nota:"Cada ficha tendrá título, autor, año, tema y un comentario."}
];
const TEMAS=["Todos","Ensayo","Montaña","Historia"];
let tema="Todos", abierta="m1";
const q=document.getElementById("q"), temas=document.getElementById("temas"), lista=document.getElementById("lista"), detalle=document.getElementById("detalle");
function pintar(){
  temas.replaceChildren();
  TEMAS.forEach(t=>{const b=document.createElement("button"); b.type="button"; b.className="chip"+(t===tema?" on":""); b.textContent=t; b.onclick=()=>{tema=t;pintar();}; temas.appendChild(b);});
  const n=q.value.trim().toLowerCase();
  const items=FICHAS.filter(f=>(tema==="Todos"||f.tema===tema)&&(!n||(f.titulo+" "+f.autor).toLowerCase().includes(n)));
  if(!items.some(f=>f.id===abierta)) abierta=items[0]&&items[0].id;
  lista.replaceChildren();
  if(!items.length){detalle.replaceChildren(); return;}
  items.forEach(f=>{const li=document.createElement("li"); const b=document.createElement("button"); b.type="button"; b.className="item"+(f.id===abierta?" on":""); const st=document.createElement("strong"); st.textContent=f.titulo; const sp=document.createElement("span"); sp.textContent=f.autor+" · "+f.tema; b.append(st,sp); b.onclick=()=>{abierta=f.id;pintar();}; li.appendChild(b); lista.appendChild(li);});
  const f=items.find(x=>x.id===abierta);
  detalle.replaceChildren();
  const et=document.createElement("p"); et.className="etiqueta"; et.textContent="Modelo de ficha";
  const h=document.createElement("h3"); h.textContent=f.titulo;
  const meta=document.createElement("p"); meta.className="meta"; meta.textContent=f.autor+" · "+f.anio+" · "+f.tema;
  const nota=document.createElement("p"); nota.className="nota"; nota.textContent=f.nota;
  const pie=document.createElement("p"); pie.className="pie"; pie.textContent="Los libros comentados sustituirán estas muestras.";
  detalle.append(et,h,meta,nota,pie);
}
q.oninput=pintar; pintar();