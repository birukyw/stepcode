import { useState } from 'react';
import { Link } from 'react-router-dom';
import Puzzle from '../interactive/Puzzle';
import { Icon } from '../art/Illustrations';

// Home section: the hands-on moments that sit inside every lesson, playable right here.
const PICKS = [
  {
    id: '2.1.3',
    label: 'Be the algorithm',
    title: 'Make every move yourself',
    text: 'In the DSA lessons you run the algorithm by hand. Each move is checked, and a wrong one tells you why.',
    lesson: { to: '/lesson/m2-1/2', name: '2.1.3 Two pointers' },
  },
  {
    id: '1.3.1',
    label: 'Trace the code',
    title: 'Predict before you peek',
    text: 'Step through a program line by line and call each value before Python shows it.',
    lesson: { to: '/lesson/m1-3/0', name: '1.3.1 while loops' },
  },
  {
    id: '1.4.4',
    label: 'See the memory',
    title: 'Draw what Python is doing',
    text: 'Wire names to objects and watch why changing one list can change another.',
    lesson: { to: '/lesson/m1-4/3', name: '1.4.4 The aliasing trap' },
  },
];

export default function InsideLesson() {
  const [pick, setPick] = useState(PICKS[0].id);
  const cur = PICKS.find((p) => p.id === pick);
  return (
    <section className="cx-sec inside" id="inside" data-say="bit|These come straight from the lessons. Go on, try one.">
      <h2 className="cx-h2">You do the thinking</h2>
      <p className="cx-sub">Every lesson stops at the tricky idea and hands it to you. These three are real, straight out of the course. Try one.</p>
      <div className="inside__wrap">
        <div className="inside__list" role="tablist" aria-label="Examples from the lessons">
          {PICKS.map((p) => (
            <div key={p.id} className={`cx-tab inside__tab ${pick === p.id ? 'is-on' : ''}`}>
              <button type="button" role="tab" aria-selected={pick === p.id} className="inside__pick" onClick={() => setPick(p.id)}>
                <span className="cx-tab__label">{p.label}</span>
                <span className="cx-tab__title">{p.title}</span>
              </button>
              {pick === p.id && (
                <>
                  <span className="cx-tab__text">{p.text}</span>
                  <Link className="inside__link" to={p.lesson.to}>Open lesson {p.lesson.name} <Icon name="arrow" size={14} /></Link>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="inside__stage" role="tabpanel">
          <Puzzle key={cur.id} id={cur.id} />
        </div>
      </div>
    </section>
  );
}
