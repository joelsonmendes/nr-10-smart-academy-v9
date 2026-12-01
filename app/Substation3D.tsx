'use client';
import {Canvas} from '@react-three/fiber';
import {OrbitControls,Text} from '@react-three/drei';
import {Suspense,useState} from 'react';

type Key='entrada'|'cubiculo'|'transformador'|'qgbt'|'aterramento';
const elements:Record<Key,{name:string;purpose:string;risk:string;question:string;options:string[];correct:number;feedback:string}>={
 entrada:{name:'Entrada de média tensão',purpose:'Representação da chegada de alimentação e seus elementos de conexão.',risk:'Aproximação indevida e arco elétrico. As zonas dependem da tensão e das condições previstas na NR-10.',question:'A entrada pode ser considerada segura apenas porque um indicador virtual está apagado?',options:['Sim','Não, requer verificações presenciais e procedimento aplicável'],correct:1,feedback:'Sinalização e estados de uma interface não comprovam ausência de tensão.'},
 cubiculo:{name:'Cubículo de média tensão',purpose:'Conjunto didático de manobra, proteção e seccionamento; não representa equipamento de fabricante.',risk:'Energia incidente de arco, intertravamentos e possibilidade de fontes alternativas.',question:'O que deve orientar a avaliação de riscos?',options:['Procedimento autorizado, documentação e características reais da instalação','Apenas a aparência do painel'],correct:0,feedback:'Intertravamentos, procedimentos e documentação devem ser verificados para o equipamento real.'},
 transformador:{name:'Transformador de distribuição',purpose:'Equipamento que adapta os níveis de tensão da instalação.',risk:'Possíveis tensões perigosas em terminais, aquecimento e realimentação.',question:'O lado de baixa tensão pode oferecer riscos mesmo após seccionar a alimentação principal?',options:['Não','Sim, dependendo de outras fontes e condições'],correct:1,feedback:'Fontes alternativas e realimentações precisam ser consideradas na análise de risco.'},
 qgbt:{name:'Quadro geral de baixa tensão',purpose:'Distribui a energia aos circuitos de baixa tensão.',risk:'Choque e arco elétrico em barramentos e alimentadores.',question:'Um disjuntor aberto comprova ausência de tensão?',options:['Sim','Não'],correct:1,feedback:'A posição de um dispositivo não substitui a constatação de ausência de tensão.'},
 aterramento:{name:'Aterramento e equipotencialização',purpose:'Representação do sistema de proteção e conexão equipotencial.',risk:'Não confundir aterramento de proteção com aterramento temporário para trabalho.',question:'Aterramento de proteção é sempre equivalente ao aterramento temporário de trabalho?',options:['Sim','Não'],correct:1,feedback:'São funções e procedimentos distintos, com critérios próprios.'}
};
const keys=Object.keys(elements) as Key[];
function Box({position,size,color,click,active=false}:{position:[number,number,number];size:[number,number,number];color:string;click?:()=>void;active?:boolean}){return <mesh position={position} onClick={click}><boxGeometry args={size}/><meshStandardMaterial color={color} metalness={.45} roughness={.43} emissive={active?'#ff8a24':'#000000'} emissiveIntensity={active?.35:0}/></mesh>}
function Scene({selected,setSelected}:{selected:Key|null;setSelected:(k:Key)=>void}){
const metal='#b8c1c4',dark='#27343d',copper='#b87942';
return <group>
<Box position={[0,-1.1,0]} size={[11,.18,5.5]} color="#626d73"/>
{[-4.5,4.5].map(x=><Box key={x} position={[x,-.98,1.9]} size={[.12,.025,1]} color="#e9b536"/>)}
<group onClick={e=>{e.stopPropagation();setSelected('entrada')}}>
<Box position={[-4.2,.55,-1.6]} size={[.14,3.3,.14]} color={metal}/><Box position={[-4.2,2,-1.6]} size={[1.2,.12,.2]} color={metal}/>
{[-4.65,-4.2,-3.75].map(x=><group key={x}>{Array.from({length:7},(_,i)=><mesh key={i} position={[x,2.12+i*.075,-1.6]}><cylinderGeometry args={[.14,.14,.045,16]}/><meshStandardMaterial color="#79513b"/></mesh>)}<Box position={[x,2.7,-1.6]} size={[.09,.15,.09]} color={copper}/></group>)}
</group>
{[-2.9,-1.95].map((x,i)=><group key={x} onClick={e=>{e.stopPropagation();setSelected('cubiculo')}}>
<Box position={[x,.35,-.4]} size={[.9,2.7,1.1]} color={metal} active={selected==='cubiculo'}/>
{[-.55,.25,1.05].map(y=><group key={y}><Box position={[x,y,.17]} size={[.82,.75,.045]} color="#d1d5d4"/><Box position={[x+.33,y,.21]} size={[.055,.22,.06]} color={dark}/>{[-.34,.34].map(dx=><Box key={dx} position={[x+dx,y+.28,.21]} size={[.035,.045,.025]} color="#535b61"/>)}</group>)}
<Box position={[x,1.16,.21]} size={[.32,.22,.04]} color={dark}/><Box position={[x,1.18,.24]} size={[.24,.12,.025]} color="#749b93"/>
{[-.24,0,.24].map((dx,j)=><mesh key={dx} position={[x+dx,.85,.23]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.045,.045,.035,16]}/><meshStandardMaterial color={['#c34336','#43845a','#e0ae3d'][j]}/></mesh>)}
<Box position={[x,.22,.21]} size={[.42,.27,.04]} color={dark}/><Box position={[x,-.55,.21]} size={[.18,.17,.03]} color="#e9b536"/>
</group>)}
<group onClick={e=>{e.stopPropagation();setSelected('transformador')}}>
<Box position={[.15,-.25,-.35]} size={[1.8,1.3,1.45]} color="#87918a" active={selected==='transformador'}/>
<Box position={[.15,.44,-.35]} size={[1.98,.12,1.58]} color="#a5ada6"/>
{Array.from({length:12},(_,i)=><Box key={i} position={[-.65+i*.145,-.25,.49]} size={[.065,1.05,.32]} color="#727e77"/>)}
{[-.45,.15,.75].map(x=><group key={x}>{Array.from({length:8},(_,i)=><mesh key={i} position={[x,.55+i*.075,-.45]}><cylinderGeometry args={[.13,.13,.045,20]}/><meshStandardMaterial color="#80523a"/></mesh>)}<Box position={[x,1.19,-.45]} size={[.09,.13,.09]} color={copper}/></group>)}
{[-.45,.15,.75].map(x=><group key={x}>{Array.from({length:4},(_,i)=><mesh key={i} position={[x,.55+i*.065,.15]}><cylinderGeometry args={[.1,.1,.04,16]}/><meshStandardMaterial color="#c6c2ad"/></mesh>)}</group>)}
<Box position={[.15,-.94,-.35]} size={[2,.15,1.6]} color={dark}/>
</group>
{[2.25,3.12,3.99].map(x=><group key={x} onClick={e=>{e.stopPropagation();setSelected('qgbt')}}>
<Box position={[x,.25,-.25]} size={[.82,2.5,1.25]} color="#9ca9ad" active={selected==='qgbt'}/>
<Box position={[x,.25,.4]} size={[.74,2.32,.045]} color="#c5ccce"/>
<Box position={[x,.95,.44]} size={[.38,.24,.045]} color={dark}/><Box position={[x,.97,.47]} size={[.29,.13,.02]} color="#709a8b"/>
<Box position={[x,.25,.44]} size={[.4,.46,.06]} color="#414b52"/><Box position={[x,.25,.49]} size={[.13,.22,.06]} color="#252b30"/>
<Box position={[x+.3,.1,.45]} size={[.045,.24,.05]} color={dark}/>
{Array.from({length:6},(_,i)=><Box key={i} position={[x,-.55-i*.055,.44]} size={[.5,.022,.025]} color="#65727a"/>)}
</group>)}
<group onClick={e=>{e.stopPropagation();setSelected('aterramento')}}><Box position={[.2,-.94,1.55]} size={[8,.06,.15]} color={copper} active={selected==='aterramento'}/>{[-3,-1,1,3].map(x=><group key={x}><Box position={[x,-.9,1.55]} size={[.12,.06,.12]} color="#c8cbd0"/><Box position={[x,-.93,.9]} size={[.065,.055,1.3]} color="#459c61"/></group>)}</group>
{([['entrada',-4.2,3,-1.6,'ENTRADA MT'],['cubiculo',-2.4,1.95,.3,'CUBÍCULOS MT'],['transformador',.15,1.55,.6,'TRANSFORMADOR'],['qgbt',3.12,1.8,.5,'QGBT'],['aterramento',.2,-.72,1.9,'BARRA PE']] as [Key,number,number,number,string][]).map(([k,x,y,z,label])=><Text key={k} position={[x,y,z]} fontSize={.2} color={selected===k?'#ffb45c':'#ffffff'} onClick={()=>setSelected(k)}>{label}</Text>)}
</group>}
export default function Substation3D(){const [selected,setSelected]=useState<Key|null>('cubiculo');const [answers,setAnswers]=useState<Partial<Record<Key,number>>>({});const [visited,setVisited]=useState<Key[]>([]);const item=selected?elements[selected]:null;const correct=keys.filter(k=>answers[k]===elements[k].correct).length;function choose(k:Key){setSelected(k);setVisited(v=>v.includes(k)?v:[...v,k])}return <section className="lab3d substation"><div className="lab3d-heading"><div><span className="eyebrow">V13 • LABORATÓRIO IMERSIVO</span><h2>Subestação industrial virtual</h2><p>Explore os componentes, identifique riscos e responda a desafios contextualizados.</p></div><span className="industrial-chip">CENÁRIO DIDÁTICO • SEM MANOBRAS REAIS</span></div><div className="lab3d-grid"><div className="lab3d-canvas" aria-label="Modelo tridimensional ilustrativo de subestação"><Suspense fallback={<p>Carregando cenário…</p>}><Canvas camera={{position:[7,5,10],fov:45}} dpr={[1,1.5]}><color attach="background" args={['#102437']}/><ambientLight intensity={1.8}/><directionalLight position={[4,9,5]} intensity={2.4}/><Scene selected={selected} setSelected={choose}/><OrbitControls makeDefault enablePan={false} minDistance={6} maxDistance={20} maxPolarAngle={Math.PI*.78}/></Canvas></Suspense></div><div className="lab3d-details"><h3>Inspeção guiada</h3><p>Toque nos equipamentos 3D ou escolha um item:</p><div className="lab3d-parts">{keys.map(k=><button key={k} className={selected===k?'active':''} onClick={()=>choose(k)}>{elements[k].name}</button>)}</div>{item&&selected&&<div className="lab3d-info"><h3>{item.name}</h3><p>{item.purpose}</p><strong>Risco essencial</strong><p>{item.risk}</p><strong>Desafio de aprendizagem</strong><p>{item.question}</p><div className="scenario-options">{item.options.map((o,i)=><button key={i} className={answers[selected]===i?(i===item.correct?'choice-good':'choice-bad'):''} onClick={()=>setAnswers(a=>({...a,[selected]:i}))}>{o}</button>)}</div>{answers[selected]!==undefined&&<p role="status"><b>{answers[selected]===item.correct?'Correto.':'Revise sua resposta.'}</b> {item.feedback}</p>}</div>}<p>Componentes explorados: {visited.length}/5 · Respostas corretas: {correct}/5</p><button className="secondary" onClick={()=>{setAnswers({});setVisited([]);setSelected('cubiculo')}}>Reiniciar atividade</button><p className="lab3d-disclaimer">Modelo 3D detalhado de referência, sem escala ou validação de fabricante. Não representa diagrama elétrico validado, distâncias de segurança, níveis de tensão ou sequência de operação. A simulação não habilita o aluno a executar manobras.</p></div></div></section>}
