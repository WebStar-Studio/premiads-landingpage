"use client";

import { motion } from "framer-motion";
import Image from 'next/image';
import { useState, useEffect } from 'react';

// --- Constants ---
const signupUrl = "https://app.premiads.com/signup";
const missionsUrl = "https://app.premiads.com/missions";

const navLinks = [
  { name: "Como Funciona", href: "#how-it-works" },
  { name: "Recompensas", href: "#rewards" },
  { name: "Níveis", href: "#levels" },
  { name: "Indique", href: "#refer-friend" },
  { name: "Diferenciais", href: "#differentiators" },
  { name: "FAQ", href: "#faq" },
];

const Header = () => {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 20) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${hasScrolled ? 'bg-black bg-opacity-50 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Image
          src="/image.png"
          alt="Premiads Logo"
          width={120}
          height={40}
          priority
        />
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-white hover:text-gray-300 transition-colors">
              {link.name}
            </a>
          ))}
        </nav>
        <a
          href={signupUrl}
          data-analytics-id="cta_header_signup"
          className="bg-[#ff6a05] hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
        >
          Criar Conta
        </a>
      </div>
    </header>
  );
};

const HeroSection = () => {
  return (
    <section id="hero" className="relative w-full h-screen flex items-center justify-center text-center bg-[#4400b9] overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      {/* Placeholder for cool background animation if desired */}
      <div className="relative z-10 container mx-auto px-6">
        <motion.h1 
          className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Sites incríveis,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white">sem complicações.</span>
        </motion.h1>
        <motion.p 
          className="text-xl lg:text-2xl text-gray-200 mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Uma página web para fazer crescer seu negócio.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <a
            href={signupUrl}
            data-analytics-id="cta_hero_signup"
            className="bg-[#ff6a05] hover:bg-orange-600 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
          >
            Comece agora mesmo
          </a>
        </motion.div>
      </div>
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1, ease: "easeInOut" }}
      >
        <a href="#how-it-works" aria-label="Scroll down">
          <svg className="w-8 h-8 text-white animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </a>
      </motion.div>
    </section>
  );
};

const HowItWorksSection = () => {
  const steps = [
    { number: "01", title: "Cadastre-se", description: "Crie sua conta gratuita em segundos." },
    { number: "02", title: "Escolha uma Missão", description: "Explore missões de marcas que você curte." },
    { number: "03", title: "Complete a Tarefa", description: "Siga as instruções e valide sua participação." },
    { number: "04", title: "Receba suas Recompensas", description: "Ganhe Rifas e Cashback na hora." },
  ];

  return (
    <section id="how-it-works" className="w-full bg-white py-20 lg:py-32">
      <div className="container mx-auto px-6 text-center">
        <motion.h2 
          className="text-3xl font-bold text-gray-800 md:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          Como a Premiads Funciona
        </motion.h2>
        <motion.p 
          className="mt-4 max-w-2xl mx-auto text-lg text-gray-600"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          É simples, rápido e transparente. Veja como é fácil começar a ganhar.
        </motion.p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-left"
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <span className="text-4xl font-bold text-[#ff6a05]">{step.number}</span>
              <h3 className="mt-4 text-xl font-bold text-gray-800">{step.title}</h3>
              <p className="mt-2 text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const RewardsSection = () => {
  const rewards = [
    {
      title: "Rifas para Sorteios Oficiais",
      description: "Acumule Rifas e concorra a prêmios validados pela Loteria Federal. Mais missões, mais chances.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 002 2h3a2 2 0 002-2V7a2 2 0 00-2-2H5zM15 11a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2h-3a2 2 0 01-2-2v-3z" /></svg>
    },
    {
      title: "Cashback em Reais (R$)",
      description: "Receba parte do valor de volta diretamente na sua carteira PremiAds. Use como quiser.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
    }
  ];

  return (
    <section id="rewards" className="w-full bg-[#4400b9] text-white py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <motion.h2 
            className="text-3xl font-bold md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.5 }}
          >
            Suas Recompensas, do seu jeito
          </motion.h2>
          <motion.p 
            className="mt-4 max-w-2xl mx-auto text-lg text-gray-200"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.5 }}
          >
            Na PremiAds, cada missão te deixa mais perto de prêmios incríveis e dinheiro de volta.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-12">
          {rewards.map((reward, index) => (
            <motion.div 
              key={index}
              className="rounded-lg bg-white/10 p-8"
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ff6a05]">
                {reward.icon}
              </div>
              <h3 className="mt-6 text-2xl font-bold">{reward.title}</h3>
              <p className="mt-2 text-gray-300">{reward.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <a 
            href={missionsUrl} 
            data-analytics-id="cta_rewards_missions"
            className="bg-[#ff6a05] hover:bg-orange-600 transition-colors text-white font-bold py-3 px-8 rounded-full text-lg"
          >
            Ver missões e recompensas
          </a>
          <p className="mt-8 max-w-3xl mx-auto text-sm text-gray-400">
            A PremiAds é uma plataforma de marketing de recompensas. Não é um jogo de azar e não envolve apostas. Todos os sorteios são regulamentados e realizados com base na Loteria Federal.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const LevelsSection = () => {
  const levels = [
    { name: "Bronze", color: "#cd7f32" },
    { name: "Prata", color: "#c0c0c0" },
    { name: "Ouro", color: "#ffd700" },
    { name: "Diamante", color: "#b9f2ff" },
  ];

  return (
    <section id="levels" className="w-full bg-white py-20 lg:py-32">
      <div className="container mx-auto px-6 text-center">
        <motion.h2 
          className="text-3xl font-bold text-gray-800 md:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          Suba de nível e acelere seus ganhos
        </motion.h2>
        <motion.p 
          className="mt-4 max-w-2xl mx-auto text-lg text-gray-600"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          Sua fidelidade é recompensada. Quanto mais missões você completa, mais benefícios desbloqueia.
        </motion.p>

        <motion.div 
          className="mt-12 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <div className="relative w-full h-4 bg-gray-200 rounded-full">
            <div className="absolute top-0 left-0 h-4 bg-gradient-to-r from-orange-400 to-[#ff6a05] rounded-full" style={{ width: '75%' }}></div>
          </div>
          <div className="mt-4 flex justify-between">
            {levels.map((level, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: level.color }}></div>
                <span className="mt-2 text-sm font-bold text-gray-700">{level.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <p className="text-lg text-gray-800">Chegue ao nível Diamante e ative o <strong className="text-[#ff6a05]">Boost de Cashback</strong>, multiplicando seus ganhos.</p>
          <a 
            href="#" // Replace with actual link
            data-analytics-id="cta_levels_details"
            className="mt-6 inline-block bg-transparent hover:bg-gray-100 transition-colors text-[#ff6a05] font-bold py-3 px-8 rounded-full border-2 border-[#ff6a05]"
          >
            Conhecer os níveis de fidelidade
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const ReferAFriendSection = () => {
  return (
    <section id="refer-friend" className="w-full bg-[#4400b9] text-white py-20 lg:py-32">
      <div className="container mx-auto px-6 text-center">
        <motion.h2 
          className="text-3xl font-bold md:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          Indique um amigo e ganhe mais
        </motion.h2>
        <motion.p 
          className="mt-4 max-w-2xl mx-auto text-lg text-gray-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          Compartilhe seu link de convite. Quando seu amigo se cadastrar e completar a primeira missão, vocês dois ganham recompensas extras.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <a
            href={signupUrl} // This should ideally go to a referral page in the app
            data-analytics-id="cta_referral_signup"
            className="mt-8 inline-block bg-[#ff6a05] hover:bg-orange-600 transition-colors text-white font-bold py-3 px-8 rounded-full text-lg"
          >
            Pegar meu link de convite
          </a>
        </motion.div>
      </div>
    </section>
  );
};



const DifferentiatorsSection = () => {
  const differentiators = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#ff6a05]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      title: "Segurança em Primeiro Lugar",
      description: "Sorteios baseados na Loteria Federal e pagamentos via gateways confiáveis. Sua confiança é nossa prioridade."
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#ff6a05]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
      title: "Recompensas Instantâneas",
      description: "Completou a missão? Suas recompensas (Rifas e Cashback) caem na sua carteira na hora, sem espera."
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#ff6a05]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
      title: "Experiência Mobile-First",
      description: "Nossa plataforma é pensada para o seu celular. Leve, rápida e fácil de usar onde você estiver."
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#ff6a05]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
      title: "Totalmente Gratuito",
      description: "Você não paga nada para participar. Apenas se cadastre, complete missões e aproveite seus prêmios."
    }
  ];

  return (
    <section id="differentiators" className="w-full bg-white py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <motion.h2 
            className="text-3xl font-bold text-gray-800 md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.5 }}
          >
            Por que a PremiAds é diferente
          </motion.h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {differentiators.map((item, index) => (
            <motion.div 
              key={index}
              className="flex items-start gap-4"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="flex-shrink-0">{item.icon}</div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                <p className="mt-1 text-gray-600">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FaqSection = () => {
  const faqs = [
    {
      question: "A PremiAds é uma plataforma de apostas?",
      answer: "Não. A PremiAds é uma plataforma de marketing de recompensas. Você completa missões para ganhar prêmios e cashback, sem nenhum tipo de aposta ou jogo de azar."
    },
    {
      question: "Preciso pagar para participar?",
      answer: "Não, o cadastro e a participação são 100% gratuitos. Você nunca precisará pagar para completar missões ou receber suas recompensas."
    },
    {
      question: "Como os sorteios funcionam?",
      answer: "Nossos sorteios são baseados nos resultados da Loteria Federal, garantindo total transparência e isenção. Cada Rifa que você ganha é um número da sorte para concorrer."
    },
    {
      question: "O que posso fazer com o cashback?",
      answer: "O cashback em Reais (R$) é creditado na sua carteira PremiAds. Você pode transferir o saldo para sua conta bancária via PIX ou usá-lo para outras finalidades dentro da plataforma."
    },
    {
      question: "Meus dados estão seguros?",
      answer: "Sim. Levamos a segurança e a privacidade a sério e estamos em total conformidade com a LGPD (Lei Geral de Proteção de Dados)."
    },
    {
      question: "Como as marcas se beneficiam?",
      answer: "As marcas parceiras ganham visibilidade e engajamento qualificado ao conectar-se com um público genuinamente interessado em suas ofertas e produtos."
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  interface FaqItemProps {
    faq: { question: string; answer: string; };
    index: number;
  }

  // A simple accordion component - for a real project, this might be more complex
  const AccordionItem = ({ faq, index }: FaqItemProps) => {
    // In a real app, we'd use state to manage open/close
    return (
      <details className="group py-4 border-b border-gray-200">
        <summary className="flex cursor-pointer items-center justify-between text-lg font-medium text-gray-800 list-none">
          {faq.question}
          <span className="transition-transform transform group-open:rotate-180">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </span>
        </summary>
        <p className="mt-2 text-gray-600 animate-fadeIn">{faq.answer}</p>
      </details>
    );
  };

  return (
    <section id="faq" className="w-full bg-gray-50 py-20 lg:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center">
          <motion.h2 
            className="text-3xl font-bold text-gray-800 md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.5 }}
          >
            Perguntas Frequentes
          </motion.h2>
        </div>
        <div className="mt-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCtaSection = () => {
  return (
    <section className="w-full bg-[#4400b9] text-white py-20 lg:py-32">
      <div className="container mx-auto px-6 text-center">
        <motion.h2 
          className="text-3xl font-bold md:text-4xl lg:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          Pronto para transformar suas interações em prêmios?
        </motion.h2>
        <motion.p 
          className="mt-4 max-w-2xl mx-auto text-lg text-gray-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          Cadastre-se gratuitamente e comece a ganhar hoje mesmo.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <a
            href={signupUrl}
            data-analytics-id="cta_final_signup"
            className="mt-8 inline-block bg-[#ff6a05] hover:bg-orange-600 transition-colors text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Criar minha conta
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-200 py-12">
      <div className="container mx-auto px-6 text-center text-gray-600">
        <Image
          src="/image.png"
          alt="Premiads Logo"
          width={100}
          height={33}
          className="mx-auto mb-4"
        />
        <p className="text-sm">© 2024 PremiAds. Todos os direitos reservados.</p>
        <div className="mt-4 flex justify-center gap-6 text-sm">
          <a href="#" className="hover:text-[#ff6a05] transition-colors">Termos de Serviço</a>
          <a href="#" className="hover:text-[#ff6a05] transition-colors">Política de Privacidade</a>
        </div>
        <p className="mt-8 text-xs text-gray-400 max-w-2xl mx-auto">
          Disclaimer: Este é um projeto fictício desenvolvido para fins de portfólio. A marca, os serviços e os sorteios descritos são apenas para demonstração e não possuem valor real.
        </p>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-50 font-sans">
      <Header />
      <HeroSection />
      <HowItWorksSection />
      <RewardsSection />
      <LevelsSection />
      <ReferAFriendSection />
      <DifferentiatorsSection />
      <FaqSection />
      <FinalCtaSection />
      <Footer />
    </main>
  );
}
