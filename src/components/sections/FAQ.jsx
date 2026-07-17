import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './FAQ.css';

const FAQ_DATA = [
  {
    question: 'What is TeenSpace?',
    answer: 'TeenSpace is a premier youth empowerment platform designed by Wisdom Students. It focuses on developing essential life skills, providing leadership camp experiences, and creative training for teenagers across Thrissur District.',
  },
  {
    question: 'Who can join TeenSpace?',
    answer: 'Any student aged 14 to 22 residing or studying in schools or colleges within Thrissur District can join us.',
  },
  {
    question: 'Is there a registration fee?',
    answer: 'No, joining TeenSpace and participating in standard camps, meetups, and skills training bootcamps is completely free of cost.',
  },
  {
    question: 'What kind of events does TeenSpace organize?',
    answer: 'We host Youth Leadership Summits, public speaking bootcamps, digital creative media labs, ethical guidance classes, and volunteering projects.',
  },
  {
    question: 'Will I get participation certificates?',
    answer: 'Yes, all registered students who participate in our workshops or summits will receive official participation certificates from Wisdom Students.',
  },
  {
    question: 'How do I register?',
    answer: 'Click the "Register Now" button, fill in the registration form with your name, age, phone number, email, school, and place, and click submit.',
  },
];

export default function FAQ() {
  const { ref, isVisible } = useScrollAnimation();
  const [openIdx, setOpenIdx] = useState(null);

  const toggleFAQ = idx => {
    setOpenIdx(prev => (prev === idx ? null : idx));
  };

  return (
    <section className="section faq-section" ref={ref}>
      <div className="container">
        <h2 className="section-title">Frequently Asked <span className="gradient-text">Questions</span></h2>
        <p className="section-subtitle">
          Everything you need to know about joining TeenSpace.
        </p>

        <div className={`faq-list-container fade-in ${isVisible ? 'visible' : ''}`}>
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className={`faq-accordion-item glass ${isOpen ? 'open' : ''}`}>
                <button className="faq-question-btn" onClick={() => toggleFAQ(idx)}>
                  <span>{faq.question}</span>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                <div className={`faq-answer-panel ${isOpen ? 'show' : ''}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
