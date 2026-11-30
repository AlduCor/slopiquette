import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AlignLeft, ArrowUpRight, Bold, Check, CheckCheck, ChevronDown, FileText,  Image, Italic, List, Mail, MessageCircle, MoreHorizontal, MousePointer2, Paperclip, Pin, Plus, Redo2, Underline, Undo2, Users, X } from 'lucide-react';
import { Card, CardHeader, CardContent, CardFooter } from './components/ui/card';
import { Avatar, AvatarFallback } from './components/ui/avatar';
import { Badge } from './components/ui/badge';
import { Separator } from './components/ui/separator';
import { SwappingText } from '@animate-ui/react/primitives/texts/swapping';
import { TypingAnimation } from './components/magicui/typing-animation';
import { Pointer } from './components/magicui/pointer';

const icons = { essay: FileText, email: Mail, chat: MessageCircle, image: Image };
const ease = [0.22, 1, 0.36, 1];

function Toolbar() {
  return <div className="editor-tools"><Undo2/><Redo2/><Separator orientation="vertical"/><span className="font-sample">Aa <ChevronDown size={12}/></span><Separator orientation="vertical"/><Bold/><Italic/><Underline/><Separator orientation="vertical"/><AlignLeft className="tool-selected"/><List/></div>;
}
function Person({name='S', className=''}) {
  return <Avatar className={className}><AvatarFallback>{name}</AvatarFallback></Avatar>;
}
function Reply({children, shown, instant}) {
  return <AnimatePresence initial={false}>{shown && <motion.div className="screen-reply" initial={{opacity:instant?1:0,y:instant?0:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}><Person/><p>{children}</p></motion.div>}</AnimatePresence>;
}
function Essay({copy, time, fixed, instant}) {
  const page = useRef(null);
  const [anchor, setAnchor] = useState({start:0,end:0,centre:0,x:0,y:0});
  const step = Math.floor(Math.max(0,time-900)/2800);
  const phase = (time-900)%2800;
  const showing = !fixed && !instant && time>=900 && step<4;
  const selected = showing && phase>=400 && phase<2600;
  const menuOpen = showing && phase>=1000 && phase<2050;
  const onOption = showing && phase>=1350;
  const overOption = showing && phase>=1650;
  const pressing = showing && phase>=1800 && phase<2000;
  const swapping = phase>=2000;
  useLayoutEffect(()=>{
    const element=page.current;
    const measure=()=>{
      const word=element?.querySelector(`[data-word-index="${step}"]`);
      if(!word) return;
      const rect=word.getBoundingClientRect(), box=element.getBoundingClientRect();
      const rtl=document.documentElement.dir==='rtl';
      setAnchor({start:(rtl?rect.right:rect.left)-box.left,end:(rtl?rect.left:rect.right)-box.left,
        centre:rect.top-box.top+rect.height*.75,
        x:Math.max(10,Math.min(rect.left-box.left,box.width-198)),
        y:Math.min(rect.bottom-box.top+10,box.height-125)});
    };
    measure();
    const observer=new ResizeObserver(measure);
    if(element) observer.observe(element);
    return ()=>observer.disconnect();
  },[step]);
  const cursorX=onOption?anchor.x+145:phase>=400?anchor.end:anchor.start;
  const cursorY=onOption?anchor.y+88:anchor.centre;
  return <>
    <Toolbar/>
    <CardContent className="editor-document" ref={page}>
      <p className="document-sentence">{copy.pieces.map((piece,i)=> {
        if (!piece.word) return <span key={i}>{piece.text}</span>;
        const changed=!fixed && (piece.index<step || (piece.index===step && swapping));
        const highlighted=selected && piece.index===step;
        return <span className="document-word" key={i} data-word-index={piece.index}>
          <motion.span className="word-selection" initial={false} animate={{scaleX:highlighted?1:0,opacity:highlighted?1:0}} transition={{duration:instant?0:highlighted?.42:.12,ease:'easeInOut'}}/>
          {copy.rtl ? <span>{changed?piece.replacement:piece.text}</span> : <SwappingText text={changed?piece.replacement:piece.text} stagger={0} transition={{duration:instant?0:.18,ease}}/>}
        </span>;
      })}</p>
      <AnimatePresence>{menuOpen && <motion.div className="word-menu" key={step} style={{'--menu-x': `${anchor.x}px`, '--menu-y': `${anchor.y}px`}} initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.16,ease}}>
        <div className="word-menu-title">{copy.synonyms}</div><Separator/>
        <div className="word-option">{copy.words[step].text}</div>
        <div className={overOption ? 'word-option picked' : 'word-option'} data-pressed={pressing}>{copy.words[step].replacement}<Check size={15}/></div>
      </motion.div>}</AnimatePresence>
      <Pointer scripted active={showing} initial={{opacity:0,x:anchor.start+30,y:anchor.centre+40}} animate={{opacity:1,x:cursorX,y:cursorY,scale:pressing?.97:1}} exit={{opacity:0}} transition={{duration:phase>=400 && phase<1000?.42:.28,ease:'easeInOut'}}><MousePointer2 fill="currentColor" size={28}/></Pointer>
    </CardContent>

  </>;
}
function Message({copy, time, fixed, instant, playing, epoch}) {
  const chat=copy.kind==='chat';
  const complete=time>=6000;
  return <>
    {!chat && <Toolbar/>}
    <CardContent className={chat?'chat-thread':'email-body'}>
      {chat && <div className="incoming-message"><Person/><p>{copy.brief}</p></div>}
      <AnimatePresence initial={false} mode="wait">
        <motion.div key={fixed?'fixed':'original'} className={chat?'outgoing-message':'email-message'} initial={{opacity:instant?1:0,y:instant?0:5}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:instant?0:.16}}>
          <p className="message-copy">{fixed?copy.good:instant?copy.bad:<TypingAnimation key={epoch} className="message-typing" startOnView={false} paused={!playing} typeSpeed={5200/Array.from(copy.bad).length} blinkCursor={false} showCursor={!complete}>{copy.bad}</TypingAnimation>}</p>
          {chat && <span className="message-receipt">14:02 <CheckCheck size={15}/></span>}
          {!chat && fixed && <Badge variant="outline" className="attachment"><Paperclip size={15}/><FileText size={16}/>budget.pdf</Badge>}
        </motion.div>
      </AnimatePresence>
      {chat && <Reply shown={!fixed && time>=6200} instant={instant}>{copy.reply}</Reply>}
    </CardContent>
    {!chat && <Reply shown={!fixed && time>=6200} instant={instant}>{copy.reply}</Reply>}
    {chat ? <CardFooter className="chat-compose"><Plus size={18}/><div/><ArrowUpRight size={19}/></CardFooter> : <CardFooter className="email-footer"><Paperclip size={17}/><Separator orientation="vertical"/><span>Sam</span><Check size={16}/></CardFooter>}
  </>;
}
function Poster({copy,time,fixed,instant}) {
  return <CardContent className="design-canvas"><AnimatePresence initial={false} mode="wait"><motion.div key={fixed?'fixed':'original'} className={fixed?'poster useful-poster':'poster excess-poster'} initial={{opacity:instant?1:0,scale:instant?1:.98}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:instant?0:.2}}>
    {fixed ? <><ArrowUpRight size={32}/><strong>{copy.goodTitle}</strong><Separator/><span>{copy.day} · 14:00<br/>{copy.place}</span></> : <><motion.img src="/images/workshop-excess.jpg" alt="" width="1024" height="1024" initial={false} animate={{opacity:time>=1200?1:.15}}/><strong>{copy.badTitle}</strong></>}
  </motion.div></AnimatePresence><Reply shown={!fixed && time>=6200} instant={instant}>{copy.reply}</Reply></CardContent>;
}
function Scene({copy,time,fixed,instant,playing,epoch}) {
  const Icon=icons[copy.kind];
  return <MotionConfig reducedMotion="user" transition={{duration:instant?0:.2,ease}}><Card className="app-window" aria-hidden="true">
    <CardHeader className="window-bar"><span className="window-title"><Icon size={17}/>{copy.title}</span>{copy.kind==='chat'?<Users size={18}/>:<span className="window-chrome"><MoreHorizontal size={17}/><X size={15}/></span>}</CardHeader>
    {copy.brief && copy.kind!=='chat' && <div className="pinned-brief"><Pin size={15}/><span>{copy.brief}</span></div>}
    {copy.kind==='essay'?<Essay {...{copy,time,fixed,instant}}/>:copy.kind==='image'?<Poster {...{copy,time,fixed,instant}}/>:<Message {...{copy,time,fixed,instant,playing,epoch}}/>}
  </Card></MotionConfig>;
}
export function mountScene(slide) {
  const host=slide.querySelector('.mock-app');
  const kind=slide.dataset.kind;
  const message=host.querySelector('.typed-message');
  const sentence=host.querySelector('.essay-sentence');
  const pieces=sentence?[...sentence.childNodes].map(node=>node.nodeType===Node.TEXT_NODE?{text:node.textContent}:{word:true,index:Number(node.dataset.word),text:node.dataset.original,replacement:node.dataset.replacement}):[];
  const copy={kind,rtl:document.documentElement.dir==='rtl',title:host.querySelector('.mock-toolbar').firstChild.textContent,brief:host.querySelector('.example-brief')?.textContent,
    pieces,words:pieces.filter(p=>p.word),original:slide.querySelector('[data-readable]').dataset.after,note:host.querySelector('.example-caption')?.textContent,synonyms:host.querySelector('.synonym-menu span')?.textContent,
    bad:message?.dataset.bad,good:message?.dataset.good,reply:host.querySelector('.recipient-reply')?.textContent,
    badTitle:host.querySelector('.excess-poster strong')?.textContent,goodTitle:host.querySelector('.useful-poster strong')?.textContent,
    day:host.querySelector('.useful-poster span')?.textContent.split(' · ')[0],place:host.querySelector('.useful-poster span:last-child')?.textContent};
  host.className='scene-host';
  const renderer=createRoot(host);
  let lastKey;
  const section=slide.closest('#examples');
  return ({elapsed,instant,playing,epoch})=>{
    const time=Math.floor(elapsed/50)*50;
    const key=`${time}/${instant}/${playing}/${epoch}`;
    if (key===lastKey) return;
    const first=lastKey===undefined;lastKey=key;
    const render=()=>renderer.render(<div className="comparison">
      <div className="comparison-side before-side"><div className="comparison-label"><X size={18}/><span>{section.dataset.beforeLabel}</span></div><Scene copy={copy} time={time} fixed={false} instant={instant} playing={playing} epoch={epoch}/></div>
      <div className="comparison-side better-side"><div className="comparison-label"><Check size={18}/><span>{section.dataset.betterLabel}</span></div><Scene copy={copy} time={time} fixed={true} instant={true} playing={false} epoch={epoch}/></div>
    </div>);
    if(first) flushSync(render); else render();
  };
}
